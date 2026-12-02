"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "./EvFire.module.css";

const SHOP = "https://www.buyaedindia.com/category/fire-safety";
const COLS = 9, ROWS = 4;
const START = 11; // the cell that fails first
const CELLS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = i % COLS, y = Math.floor(i / COLS);
  const sx = START % COLS, sy = Math.floor(START / COLS);
  return Math.hypot(x - sx, (y - sy) * 1.1);
});
const STEPS = [
  { t: "One cell fails", d: "Damage, a fault or overcharging overheats a single cell." },
  { t: "Heat jumps cell to cell", d: "Thermal runaway: each cell ignites the next, and the fire feeds itself." },
  { t: "The blanket contains it", d: "Pulled over the vehicle, it smothers flames, holds in smoke and protects everything around it." },
];
const WHERE = ["Basement car parks", "EV charging bays", "Showrooms and service centres", "Hotel valet parking", "Fleet depots", "E-scooter parking and storage"];

// EV and battery fire safety: why these fires are different, shown as a live battery pack.
export default function EvFire() {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  const [phase, setPhase] = useState(-1); // -1 calm, 0 fail, 1 spread, 2 contained

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timers: number[] = [];
    let live = false;
    const cycle = () => {
      setPhase(-1);
      timers = [
        window.setTimeout(() => setPhase(0), 700),
        window.setTimeout(() => setPhase(1), 1900),
        window.setTimeout(() => setPhase(2), 5200),
        window.setTimeout(() => live && cycle(), 9200),
      ];
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setOn(true);
      if (reduce) { setPhase(2); return; }
      if (e.isIntersecting && !live) { live = true; cycle(); }
      if (!e.isIntersecting && live) { live = false; timers.forEach(clearTimeout); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, []);

  return (
    <section ref={root} id="ev-fire-safety" className={`${s.root} ${on ? s.in : ""}`} aria-labelledby="ev-h">
      <div className={s.photo} aria-hidden="true">
        <Image src="/img/home/ev-blanket.jpg" alt="" width={1020} height={1078} sizes="(max-width: 900px) 100vw, 55vw" />
      </div>

      <div className="wrap">
        <div className={s.top}>
          <p className={s.kick}><span className={s.dot} />EV and battery fire safety</p>
          <h2 id="ev-h" className={s.h2}>
            <span className={s.w}>EV</span> <span className={s.w}>fires</span> <span className={s.w}>are</span> <span className={`${s.w} ${s.hot}`}>different.</span>
          </h2>
          <p className={s.lede}>
            A lithium-ion battery fire burns hotter, spreads faster and can reignite hours after it looks out. Ordinary extinguishers struggle to control it. An EV fire blanket contains it until the fire brigade arrives.
          </p>
          <div className={s.ctas}>
            <Link className={s.primary} href="/contact-us">Get an EV fire safety quote</Link>
            <a className={s.ghost} href={SHOP} target="_blank" rel="noopener">Shop EV fire blankets <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div className={s.lab}>
          <div className={`${s.pack} ${phase === 2 ? s.covered : ""}`} role="img" aria-label="Animation: one battery cell overheats, the fire spreads to neighbouring cells, then a fire blanket covers and contains it.">
            <div className={s.grid} style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
              {CELLS.map((d, i) => (
                <span
                  key={i}
                  className={`${s.cell} ${(phase === 0 && i === START) || phase >= 1 ? s.burn : ""}`}
                  style={{ transitionDelay: phase === 1 ? `${(d * 0.32).toFixed(2)}s` : phase === 2 ? `${(0.5 + d * 0.05).toFixed(2)}s` : "0s" }}
                />
              ))}
            </div>
            <span className={s.blanket} aria-hidden="true"><b>Contained</b></span>
          </div>

          <ol className={s.steps}>
            {STEPS.map((x, k) => (
              <li key={x.t} className={phase === k ? s.now : phase > k ? s.done : ""}>
                <span className={s.n}>0{k + 1}</span>
                <div><b>{x.t}</b><p>{x.d}</p></div>
              </li>
            ))}
          </ol>
        </div>

        <div className={s.where}>
          <span>Where you need one</span>
          <ul>{WHERE.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
