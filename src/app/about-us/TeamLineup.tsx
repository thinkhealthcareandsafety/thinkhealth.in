"use client";
import { useEffect, useRef, useState } from "react";
import s from "./TeamLineup.module.css";

const people = [
  { id: "arti", name: "Arti Sirohi", role: "Customer Relationships" },
  { id: "shikha", name: "Shikha Dixit", role: "Business Development" },
  { id: "ashish", name: "Ashish Dalal", role: "Head of Sales · Lead Trainer" },
  { id: "sumit", name: "Sumit Shah", role: "Founder & CEO" },
  { id: "nikita", name: "Nikita Shah", role: "Admin & Accounts" },
  { id: "priyanka", name: "Priyanka", role: "Think Health team" },
  { id: "shreya", name: "Shreya Gajarmal", role: "Digital Marketing" },
];
const MID = 3;
const STEP = 3200;

// Counts up once on load; the server renders the final number.
export function Count({ to }: { to: number }) {
  const [n, setN] = useState(to);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now() + 250;
    const tick = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / 1800));
      setN(Math.round(to * (1 - Math.pow(1 - k, 4))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <span className={s.num}>{n.toLocaleString("en-IN")}</span>;
}

// The team as one group photo. A spotlight walks across the team on its own;
// hover or tap anyone to stop it on them. The group shifts with the cursor for depth.
export function TeamLineup() {
  const [on, setOn] = useState(MID);
  const [hover, setHover] = useState<number | null>(null);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const [gx, setGx] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = hover ?? on;

  // walk only while the group is on screen
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !seen || hover !== null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setOn((x) => (x + 1) % people.length), on === MID ? STEP + 1600 : STEP);
    return () => window.clearTimeout(id);
  }, [on, auto, seen, hover]);

  // spotlight position; keep the active person in view on phones
  useEffect(() => {
    const place = () => {
      const b = btns.current[cur];
      if (!b) return;
      setGx(b.offsetLeft + b.offsetWidth / 2);
      const sc = scroller.current;
      if (sc && sc.scrollWidth > sc.clientWidth && auto) sc.scrollTo({ left: b.offsetLeft + b.offsetWidth / 2 - sc.clientWidth / 2, behavior: "smooth" });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [cur, auto]);

  const move = (e: React.MouseEvent) => {
    const st = stage.current;
    if (!st) return;
    const r = st.getBoundingClientRect();
    st.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
  };

  return (
    <div className={s.wrap} ref={root}>
      <div className={s.scroll} ref={scroller}>
        <div
          ref={stage}
          className={s.stage}
          onMouseMove={move}
          onMouseLeave={() => { setHover(null); stage.current?.style.setProperty("--mx", "0"); }}
          onTouchStart={() => setAuto(false)}
        >
          <span className={s.glow} style={gx === null ? undefined : { transform: `translate3d(${gx}px,0,0)`, opacity: 1 }} aria-hidden="true" />
          {people.map((p, i) => {
            const d = Math.abs(i - MID);
            return (
              <button
                key={p.id}
                ref={(el) => { btns.current[i] = el; }}
                type="button"
                className={s.p}
                style={{ "--d": d, "--k": (4 - d) * 5, zIndex: 10 - d } as React.CSSProperties}
                data-on={cur === i || undefined}
                aria-pressed={on === i}
                aria-label={`${p.name}, ${p.role}`}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                onClick={() => { setOn(i); setAuto(false); }}
              >
                <img src={p.id === "sumit" ? "/img/about/team/cut-sumit-suit.webp" : `/img/about/team/cut-${p.id}.webp`} alt="" width="720" height="960" loading="eager" fetchPriority={i === MID ? "high" : "auto"} decoding="async" draggable={false} />
              </button>
            );
          })}
        </div>
      </div>
      <div className={s.cap} aria-live="polite">
        <b key={people[cur].id}>{people[cur].name}</b>
        <span key={`${people[cur].id}-r`}>{people[cur].role}</span>
        <i className={s.dots} aria-hidden="true">
          {people.map((p, i) => <em key={p.id} data-on={cur === i || undefined} />)}
        </i>
      </div>
    </div>
  );
}
