"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "./MapSection.module.css";

const routes = [
  "M245.8 662.7 Q212 521 285.3 395.3",
  "M245.8 662.7 Q204 586.5 226.5 502.6",
  "M245.8 662.7 Q283.7 550.9 388.2 496.1",
  "M245.8 662.7 Q379.9 569.7 541.2 594.7",
  "M245.8 662.7 Q355.6 448 583.1 368.2",
  "M245.8 662.7 Q404.1 802.5 422.4 1012.8",
  "M245.8 662.7 Q154.4 876.4 235.6 1094.1",
];
const nodes = [
  { x: 28.53, y: 31.27 },
  { x: 22.65, y: 39.76 },
  { x: 38.82, y: 39.25 },
  { x: 54.12, y: 47.05 },
  { x: 58.31, y: 29.13 },
  { x: 42.24, y: 80.13 },
  { x: 23.56, y: 86.56 },
];

export default function MapSection() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - t0) / 2000);
          setP(1 - Math.pow(1 - k, 3));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} className={s.root} aria-labelledby="map-h">
      <div className={s.in}>
        <div className={s.mapCol}>
          <div className={s.map} role="img" aria-label="Map of India, Nepal, Sri Lanka and the Maldives with routes from the Pune headquarters to Think Health locations">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/map/backdrop.svg" alt="" className={s.backdrop} />
            <div className={`${s.fp} ${s.shadow}`} />
            <div className={`${s.fp} ${s.fill}`} />
            <div className={`${s.fp} ${s.dots}`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/map/lines.svg" alt="" className={s.lines} />
            <svg viewBox="0 0 1000 1264" aria-hidden="true" className={s.svg}>
              <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.35">
                {routes.map((d) => <path key={d} d={d} />)}
              </g>
              <g className={s.flow} fill="none" stroke="#6CCBFF" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="10 150">
                {routes.map((d) => <path key={d} d={d} />)}
              </g>
            </svg>
            {nodes.map((n, k) => <span key={k} className={s.node} style={{ left: `${n.x}%`, top: `${n.y}%` }} />)}
            <span className={s.hq} style={{ left: "24.58%", top: "52.43%" }}>
              <span className={s.ring} />
              <span className={s.ring} style={{ animationDelay: "1.2s" }} />
              <span className={s.hqDot} />
            </span>
            <div className={s.hqLabel}><small>Headquarters</small>Pune</div>
            <span className={s.country} style={{ left: "61.5%", top: "26.6%" }}>NEPAL</span>
            <span className={s.country} style={{ left: "46%", top: "80.5%" }}>SRI LANKA</span>
            <span className={s.country} style={{ left: "27%", top: "87.6%" }}>MALDIVES</span>
          </div>
        </div>
        <div className={s.copy}>
          <p className={s.eb}>Our footprint</p>
          <h2 id="map-h" className={`h-display ${s.h2}`}>Making South Asia <span className="accent">AED-ready.</span></h2>
          <p className={s.lead}>
            We are transforming emergency preparedness across India and South Asia by installing AEDs in key public and private locations. From corporate campuses to transport hubs, Think Health makes sure communities are ready when every second counts.
          </p>
          <dl className={s.stats}>
            <div><dd>{Math.round(4 * p)}+</dd><dt>Countries</dt></div>
            <div><dd>{Math.round(70000 * p).toLocaleString("en-IN")}+</dd><dt>People trained</dt></div>
            <div><dd>{Math.round(200 * p)}+</dd><dt>Corporate &amp; govt clients</dt></div>
          </dl>
          <p className={s.countries}>India · Nepal · Sri Lanka · Maldives</p>
          <div className={s.ctas}>
            <Link className="btn" href="/contact-us">Make your site AED-ready
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </Link>
            <Link className="link-u" href="/safety-packages">See safety packages</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
