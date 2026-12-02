"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./PackHero.module.css";

// Everything in a package, orbiting one ring: the product at the front is large and sharp,
// the ones behind are smaller and soft. Hover holds the orbit.
// h = height relative to the others (1 = standard).
const kit = [
  { src: "/img/products/aed-philips.png", iw: 450, ih: 408, h: 1, label: "Philips AED" },
  { src: "/img/products/trauma-bag-blue.png", iw: 439, ih: 545, h: 1.05, label: "Trauma bag" },
  { src: "/img/products/shelf/cabinet-alarm.png", iw: 569, ih: 700, h: 1.05, label: "AED cabinet" },
  { src: "/img/products/aed-cardiac-science.png", iw: 472, ih: 621, h: 1.08, label: "Cardiac Science AED" },
  { src: "/img/products/extinguisher.png", iw: 305, ih: 691, h: 1.15, label: "Fire extinguisher" },
  { src: "/img/products/shelf/medic5000.png", iw: 554, ih: 406, h: 0.82, label: "First aid kit" },
  { src: "/img/products/aed-zoll.png", iw: 429, ih: 345, h: 0.8, label: "ZOLL AED" },
  { src: "/img/products/shelf/manikin.png", iw: 496, ih: 483, h: 0.9, label: "CPR manikin" },
  { src: "/img/products/shelf/fire-blanket.png", iw: 280, ih: 498, h: 0.95, label: "Fire blanket" },
  { src: "/img/products/shelf/defib-view.png", iw: 420, ih: 512, h: 0.95, label: "Defibtech AED" },
];
const N = kit.length;

const promises = ["100% genuine equipment", "AHA-certified training", "Professionally installed with safety signage", "Digitally monitored via AEDSmartx", "Audited annually"];

const Arrow = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
const Tick = () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>);

export default function PackHero() {
  const stage = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const hold = useRef(false);
  const [front, setFront] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = performance.now(), a = 0, v = 0, shown = -1;
    const place = () => {
      const st = stage.current;
      if (!st) return;
      const W = st.clientWidth, H = st.clientHeight;
      const rx = W * 0.44, ry = H * 0.19, base = Math.min(H * 0.52, 245, W * 0.3);
      let best = 0, bestZ = -2;
      for (let k = 0; k < N; k++) {
        const el = items.current[k];
        if (!el) continue;
        const t = a + (k / N) * Math.PI * 2;
        const z = Math.cos(t); // 1 = front, -1 = back
        const x = Math.sin(t) * rx;
        const y = z * ry;
        const sc = 0.42 + ((z + 1) / 2) * 0.58;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%) scale(${sc.toFixed(3)})`;
        el.style.zIndex = String(Math.round((z + 1) * 50));
        el.style.opacity = (0.35 + ((z + 1) / 2) * 0.65).toFixed(3);
        el.style.filter = z < 0.2 ? `blur(${((0.2 - z) * 2.2).toFixed(2)}px) saturate(${(0.75 + (z + 1) * 0.2).toFixed(2)})` : "none";
        const hh = base * kit[k].h;
        el.style.height = `${hh.toFixed(0)}px`;
        el.style.width = `${((hh * kit[k].iw) / kit[k].ih).toFixed(0)}px`;
        if (z > bestZ) { bestZ = z; best = k; }
      }
      if (best !== shown) { shown = best; setFront(best); }
    };
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const target = hold.current || reduce ? 0 : 0.00011;
      v += (target - v) * 0.05;
      a -= v * dt;
      place();
      raf = requestAnimationFrame(tick);
    };
    place();
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", place);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", place); };
  }, []);

  return (
    <section className={s.root} aria-labelledby="pk-h1">
      <div className={s.copy}>
        <h1 id="pk-h1" className={s.h1}><span className={s.l1}>Emergency&#8209;ready.</span> <span className={s.l2}>All in one package.</span></h1>
        <p className={s.lead}>AEDs, first-aid kits, fire safety equipment, training and software. Delivered, installed and maintained by our experts.</p>
        <div className={s.ctas}>
          <a className="btn" href="#packages">Compare packages <Arrow /></a>
          <a className={s.lnk} href="/contact-us">Speak to an expert</a>
        </div>
        <ul className={s.promise} aria-label="In every package">
          {promises.map((p, k) => <li key={p} style={{ ["--k" as string]: k }}><i><Tick /></i>{p}</li>)}
        </ul>
      </div>

      <div className={s.orbit} onMouseEnter={() => { hold.current = true; }} onMouseLeave={() => { hold.current = false; }}>
        <div ref={stage} className={s.stage}>
          <span className={s.floor} aria-hidden="true" />
          <span className={s.ring} aria-hidden="true" />
          <span className={`${s.ring} ${s.ring2}`} aria-hidden="true" />
          <span className={s.glow} aria-hidden="true" />
          <ul className={s.kit} aria-label="Equipment in our packages">
            {kit.map((x, k) => (
              <li key={x.src} ref={(el) => { items.current[k] = el; }}>
                <Image src={x.src} alt={x.label} width={x.iw} height={x.ih} sizes="260px" priority={k < 4} />
              </li>
            ))}
          </ul>
        </div>
        <p className={s.name} aria-live="polite"><span key={front}>{kit[front].label}</span></p>
      </div>
    </section>
  );
}
