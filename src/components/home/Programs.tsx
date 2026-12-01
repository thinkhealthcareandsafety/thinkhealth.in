"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { programs } from "@/lib/programs";
import s from "./Programs.module.css";

const STEP = 5200; // ms each program stays open when left alone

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
          <Link className={`${s.all} ${s.aside}`} href="/trainings">All trainings <span aria-hidden="true">→</span></Link>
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

          <div ref={stage} className={s.stage} aria-hidden="true">
            <span className={s.glow} />
            <canvas ref={canvas} className={s.dots} />
            {programs.map((p, k) => (
              <Image key={p.slug} src={p.img} alt="" width={600} height={700} sizes="(min-width: 961px) 46vw, 1px" className={`${s.pic} ${k === cur ? s.cur : ""}`} />
            ))}
            <span key={cur} className={s.cap}><b>0{cur + 1}</b><i>/ 0{programs.length}</i>{programs[cur].short}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
