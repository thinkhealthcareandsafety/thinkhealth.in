"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { programs } from "@/lib/programs";
import s from "./Programs.module.css";

const STEP = 5200; // ms each program stays open when left alone
const TILT = [-5, 4, -3, 6, -6, 3]; // how the cards behind lie on the pile
// each program's own light: [tint, accent]
const HUE: [string, string][] = [["#d3ecfa", "#0086c4"], ["#d6f1e4", "#14946b"], ["#dde3fb", "#4a5fd9"], ["#fde6d2", "#e0782a"], ["#ebe1fb", "#7c4fd6"], ["#d4f1ee", "#11968b"]];
const wrap = (i: number, n: number) => ((i % n) + n) % n;
type Over = { i: number; x: number; y: number; r: number; mode: "drag" | "fly" | "snap" };

// An accordion of the six programs that walks through itself, beside a studio stage.
// The stage floor is a field of dots that ripples out each time the program changes
// and lights up under the cursor.
export default function Programs() {
  const [cur, setCur] = useState(0);
  const [seen, setSeen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hold, setHold] = useState(false);
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pulse = useRef(-1e6);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (e.isIntersecting) setSeen(true);
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // a ripple each time the stage changes (and once as the section arrives)
  useEffect(() => { pulse.current = performance.now(); }, [cur, seen]);

  // the dot field
  useEffect(() => {
    const cv = canvas.current;
    const st = stage.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !st || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const GAP = 18;
    let w = 0, h = 0, raf = 0, on = false;
    let dots: { x: number; y: number; k: number; dx: number; dy: number }[] = [];
    const mouse = { x: -999, y: -999 };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#0086c4";
      const cx = w * 0.5, cy = h * 0.62, R = Math.max(w, h) * 0.6;
      const since = reduce ? 9 : (t - pulse.current) / 1000;
      const scatter = since < 1.1 ? Math.sin((since / 1.1) * Math.PI) : 0;
      const ring = since * R * 1.05;
      for (const d of dots) {
        const dist = Math.hypot(d.x - cx, d.y - cy);
        let a = 0.08 + 0.34 * Math.max(0, 1 - dist / R) ** 1.8;
        if (since < 1.5) a += 0.5 * Math.exp(-((dist - ring) ** 2) / 1800) * (1 - since / 1.5);
        const md = Math.hypot(d.x - mouse.x, d.y - mouse.y);
        if (md < 150) a += 0.45 * (1 - md / 150);
        const off = scatter * 9 * (0.4 + d.k);
        ctx.globalAlpha = Math.min(0.9, a);
        ctx.beginPath();
        ctx.arc(d.x + d.dx * off, d.y + d.dy * off, 1 + Math.min(1, a) * 1.2, 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    const loop = (t: number) => { draw(t); raf = requestAnimationFrame(loop); };
    const size = () => {
      const r = st.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = GAP / 2; y < h; y += GAP)
        for (let x = GAP / 2; x < w; x += GAP) {
          const g = Math.random() * 6.2832;
          dots.push({ x, y, k: Math.random(), dx: Math.cos(g), dy: Math.sin(g) });
        }
      draw(performance.now());
    };
    const ro = new ResizeObserver(size);
    ro.observe(st);
    const io = new IntersectionObserver(([e]) => {
      if (reduce) return;
      if (e.isIntersecting && !on) { on = true; raf = requestAnimationFrame(loop); }
      if (!e.isIntersecting && on) { on = false; cancelAnimationFrame(raf); }
    });
    io.observe(st);
    const move = (e: PointerEvent) => {
      const r = st.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      st.style.setProperty("--mx", String(mouse.x / r.width - 0.5));
      st.style.setProperty("--my", String(mouse.y / r.height - 0.5));
    };
    const out = () => { mouse.x = mouse.y = -999; st.style.setProperty("--mx", "0"); st.style.setProperty("--my", "0"); };
    st.addEventListener("pointermove", move);
    st.addEventListener("pointerleave", out);
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); st.removeEventListener("pointermove", move); st.removeEventListener("pointerleave", out); };
  }, []);

  const next = () => setCur((c) => (c + 1) % programs.length);

  // ---- the card deck: follows `cur`; the top card is thrown off and tucked under the pile ----
  const N = programs.length;
  const [top, setTop] = useState(0);
  const [over, setOver] = useState<Over | null>(null);
  const busy = useRef(false);
  const from = useRef<{ x: number; y: number } | null>(null);
  const deck = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; lx: number; lt: number; vx: number } | null>(null);

  useEffect(() => {
    if (busy.current || cur === top) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w = deck.current?.offsetWidth || 400;
    busy.current = true;
    if (cur === wrap(top - 1, N)) {
      // pull the bottom card back on top from the left
      setOver({ i: cur, x: -w * 1.3, y: -40, r: -16, mode: "snap" });
      requestAnimationFrame(() => requestAnimationFrame(() => setOver({ i: cur, x: 0, y: 0, r: 0, mode: "fly" })));
      window.setTimeout(() => { setOver(null); setTop(cur); busy.current = false; }, reduce ? 200 : 520);
    } else {
      const f = from.current ?? { x: 0, y: 0 };
      from.current = null;
      const sx = f.x < 0 ? -1 : 1;
      setOver({ i: top, x: f.x + sx * w * 1.3, y: f.y * 0.4 - 50, r: sx * 18, mode: "fly" });
      window.setTimeout(() => { setOver(null); setTop(cur); busy.current = false; }, reduce ? 200 : 460);
    }
  }, [cur, top, N]);

  const onDown = (e: React.PointerEvent) => {
    if (busy.current || (e.pointerType === "mouse" && e.button !== 0)) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, lx: e.clientX, lt: e.timeStamp, vx: 0 };
    setHold(true);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dt = Math.max(1, e.timeStamp - d.lt);
    d.vx = 0.8 * ((e.clientX - d.lx) / dt) + 0.2 * d.vx;
    d.lx = e.clientX; d.lt = e.timeStamp;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    setOver({ i: top, x: dx, y: dy, r: dx * 0.05, mode: "drag" });
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    setHold(false);
    if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    const w = deck.current?.offsetWidth || 400;
    if (Math.abs(dx) > w * 0.28 || (Math.abs(d.vx) > 0.55 && Math.abs(dx) > 24)) {
      from.current = { x: dx, y: dy };
      setCur(wrap(top + 1, N));
    } else setOver(null);
  };
  const mouseHold = (v: boolean) => (e: React.PointerEvent) => { if (e.pointerType === "mouse") setHold(v); };

  return (
    <section ref={root} className={`${s.root} ${seen ? s.in : ""} ${visible && !hold ? s.run : ""}`} aria-labelledby="prog-h">
      <div className="wrap">
        <header className={s.hd}>
          <div>
            <h2 id="prog-h" className={s.h2}>
              <span className={s.w}>Trained</span> <span className={s.w}>for</span> <span className={s.w}>every</span>{" "}
              <span className={`${s.w} ${s.m}`}>emergency.</span>
            </h2>
            <p className={`${s.sub} ${s.aside}`}>Six hands-on programs, run at your site.</p>
          </div>
          <Link className={`${s.all} ${s.aside}`} href="/trainings">All programs <span aria-hidden="true">→</span></Link>
        </header>

        <div className={s.body}>
          <ol
            className={s.list}
            onPointerEnter={mouseHold(true)}
            onPointerLeave={mouseHold(false)}
            onFocus={() => setHold(true)}
            onBlur={() => setHold(false)}
          >
            {programs.map((p, k) => {
              const on = k === cur;
              return (
                <li key={p.slug} className={`${s.item} ${on ? s.on : ""}`} style={{ "--i": k } as React.CSSProperties}>
                  <h3 className={s.h3}>
                    <button type="button" id={`pgh-${p.slug}`} className={s.head} aria-expanded={on} aria-controls={`pg-${p.slug}`} onClick={() => setCur(k)}>
                      <span className={s.n}>0{k + 1}</span>
                      <span className={s.name}>{p.name}</span>
                      {p.badge ? <em className={s.badge}>Most booked</em> : <span />}
                      <span className={s.ic} aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                      </span>
                    </button>
                  </h3>
                  <div id={`pg-${p.slug}`} role="region" aria-labelledby={`pgh-${p.slug}`} className={s.panel} inert={!on}>
                    <div className={s.inner}>
                      <span className={s.mimg} aria-hidden="true">
                        <Image src={p.img} alt="" width={600} height={700} sizes="(max-width: 960px) 80vw, 1px" />
                      </span>
                      <p className={s.tease}>{p.teaser}</p>
                      <Link href={`/trainings#${p.slug}`} className={s.more}>
                        See the program
                        <span aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg></span>
                      </Link>
                    </div>
                  </div>
                  <span className={s.bar} aria-hidden="true">
                    {on && <i key={cur} style={{ animationDuration: `${STEP}ms` }} onAnimationEnd={next} />}
                  </span>
                </li>
              );
            })}
          </ol>

          <div ref={stage} className={s.stage}>
            <span className={s.glow} aria-hidden="true" />
            <canvas ref={canvas} className={s.dots} aria-hidden="true" />
            <div ref={deck} className={s.deck} aria-hidden="true">
              {programs.map((p, k) => {
                const depth = wrap(k - top, N);
                const d = Math.min(depth, 3);
                const o = over && over.i === k ? over : null;
                const isTop = depth === 0;
                const tilt = isTop ? 0 : TILT[k % TILT.length];
                const transform = o
                  ? `translate(${o.x}px, ${o.y}px) rotate(${o.r}deg)`
                  : `translate(${d * 22}px, ${-d * 16}px) scale(${1 - d * 0.06}) rotate(${tilt}deg)`;
                return (
                  <div
                    key={p.slug}
                    className={`${s.card} ${isTop ? s.top : ""}`}
                    data-mode={o?.mode ?? ""}
                    style={{ transform, zIndex: o ? N + 1 : N - depth, opacity: !o && depth > 3 ? 0 : 1, filter: o || isTop ? "none" : `brightness(${1 - d * 0.06})` }}
                    onPointerDown={isTop ? onDown : undefined}
                    onPointerMove={isTop ? onMove : undefined}
                    onPointerUp={isTop ? onUp : undefined}
                    onPointerCancel={isTop ? onUp : undefined}
                  >
                    <span className={s.cardArt} style={{ ["--tint" as string]: HUE[k % 6][0], ["--acc" as string]: HUE[k % 6][1] }}>
                      <Image src={p.img} alt="" width={600} height={700} sizes="(min-width: 961px) 440px, 1px" draggable={false} />
                    </span>
                    <span className={s.cardTag} style={{ ["--acc" as string]: HUE[k % 6][1] }}><b>0{k + 1}</b>{p.short}</span>
                    <span className={s.cardFoot}>
                      <b>{p.tag}</b>
                      <span>{p.learn.slice(0, 2).map((l) => <i key={l}>{l}</i>)}</span>
                    </span>
                  </div>
                );
              })}
            </div>
            <div className={s.ctrl}>
              <button type="button" aria-label="Previous program" onClick={() => setCur(wrap(cur - 1, N))}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.8" /></svg>
              </button>
              <span aria-hidden="true"><b>0{cur + 1}</b> / 0{N}</span>
              <button type="button" aria-label="Next program" onClick={() => setCur(wrap(cur + 1, N))}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.8" /></svg>
              </button>
            </div>
            <span className={s.hint} aria-hidden="true">Drag the card</span>
          </div>
        </div>
      </div>
    </section>
  );
}
