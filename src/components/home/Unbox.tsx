"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "./Unbox.module.css";

const SHOP = "https://www.buyaedindia.com";
const C = (slug: string) => `${SHOP}/category/${slug}`;

// The showroom. Every product links to its category on BuyAEDIndia.
const items = [
  { src: "/img/products/aed-philips.png", w: 450, h: 408, label: "Philips AEDs", group: "AEDs", href: C("philips-aeds") },
  { src: "/img/products/aed-cardiac-science.png", w: 472, h: 621, label: "Cardiac Science AEDs", group: "AEDs", href: C("cardiac-science-aeds") },
  { src: "/img/products/aed-zoll.png", w: 429, h: 345, label: "ZOLL AEDs", group: "AEDs", href: C("zoll-aeds") },
  { src: "/img/products/shelf/defib-view.png", w: 420, h: 512, label: "Defibtech AEDs", group: "AEDs", href: C("defibtech-aeds") },
  { src: "/img/products/shelf/cabinet-alarm.png", w: 569, h: 700, label: "AED cabinets", group: "Accessories", href: C("aed-cabinet") },
  { src: "/img/products/shelf/sign3d.png", w: 700, h: 546, label: "AED signage", group: "Accessories", href: C("aed-signage") },
  { src: "/img/products/extinguisher.png", w: 305, h: 691, label: "Fire extinguishers", group: "Fire", href: C("fire-safety") },
  { src: "/img/products/shelf/fire-blanket.png", w: 280, h: 498, label: "Fire blankets", group: "Fire", href: C("fire-safety") },
  { src: "/img/products/shelf/fire-helmet.png", w: 653, h: 673, label: "Firefighting gear", group: "Fire", href: C("fire-safety") },
  { src: "/img/products/shelf/medic5000.png", w: 554, h: 406, label: "First aid kits", group: "Medical", href: C("first-aid-kits") },
  { src: "/img/products/trauma-bag-blue.png", w: 439, h: 545, label: "Trauma bags", group: "Medical", href: C("trauma-kits") },
  { src: "/img/products/trauma-kit-red.png", w: 648, h: 382, label: "Trauma kits", group: "Medical", href: C("trauma-kits") },
  { src: "/img/products/shelf/oxygen.png", w: 171, h: 468, label: "Oxygen", group: "Medical", href: C("oxygen-cylinders") },
  { src: "/img/products/shelf/evac-chair.png", w: 315, h: 441, label: "Evacuation chairs", group: "Evacuation", href: C("evacuation-safety") },
  { src: "/img/products/shelf/manikin.png", w: 496, h: 483, label: "CPR manikins", group: "Training", href: C("manikins") },
];
// Light that falls on each product, in its own colour.
const glow = ["#2AA6C9", "#F2873A", "#A8CC3C", "#F2C230", "#7FB2D9", "#F59E6B", "#F0884A", "#F0884A", "#F0884A", "#F49A3A", "#4A6CF0", "#F0884A", "#8FB3C9", "#F2C230", "#E9B48C"];
const groups = Array.from(new Set(items.map((x) => x.group)));
const N = items.length;
const STEP = 3800;
const pad = (n: number) => String(n).padStart(2, "0");

const Ext = () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>);
const Chev = ({ d }: { d: "l" | "r" }) => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d === "l" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} /></svg>);

export default function Unbox() {
  const [cur, setCur] = useState(0);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const reduce = useRef(false);
  const [on, setOn] = useState(false);
  const [sold, setSold] = useState(10000);
  const tilt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => { setSeen(e.isIntersecting); if (e.isIntersecting) setOn(true); }, { threshold: 0.2 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  // The headline number counts up the first time the section is seen.
  useEffect(() => {
    if (!on) return;
    if (reduce.current) { setSold(10000); return; }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / 1800);
      setSold(Math.round(10000 * (1 - Math.pow(1 - k, 4))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    const d = window.setTimeout(() => (raf = requestAnimationFrame(tick)), 900);
    return () => { window.clearTimeout(d); cancelAnimationFrame(raf); };
  }, [on]);

  // The product leans gently toward the cursor.
  const lean = (e: React.MouseEvent) => {
    const el = tilt.current;
    if (!el || reduce.current) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--rx", `${(((e.clientY - r.top) / r.height) - 0.5) * -8}deg`);
    el.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width) - 0.5) * 12}deg`);
  };
  const unlean = () => { tilt.current?.style.setProperty("--rx", "0deg"); tilt.current?.style.setProperty("--ry", "0deg"); };

  // Walk through the showroom while it's on screen and nobody is looking closely.
  useEffect(() => {
    if (hold || !seen || reduce.current) return;
    const t = window.setTimeout(() => setCur((c) => (c + 1) % N), STEP);
    return () => window.clearTimeout(t);
  }, [cur, hold, seen]);

  // Keep the current thumbnail in view when the shelf scrolls (phones).
  useEffect(() => {
    const r = rail.current, b = r?.children[cur] as HTMLElement | undefined;
    if (r && b && r.scrollWidth > r.clientWidth) r.scrollTo({ left: b.offsetLeft - r.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" });
  }, [cur]);

  const go = (k: number) => setCur(((k % N) + N) % N);
  const it = items[cur];

  // Swipe on phones.
  const sx = useRef<number | null>(null);
  const down = (e: React.PointerEvent) => { if (e.pointerType !== "mouse") sx.current = e.clientX; };
  const up = (e: React.PointerEvent) => {
    if (sx.current === null) return;
    const dx = e.clientX - sx.current;
    sx.current = null;
    if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
  };

  return (
    <section ref={root} className={`${s.root} ${on ? s.in : ""}`} aria-labelledby="eq-h" aria-roledescription="carousel">
      <div className="wrap">
        <div className={s.hd}>
          <h2 id="eq-h" className={s.h2}><span className={s.w}>Equipment,</span> <span className={s.w}>too.</span> <span className={s.sub}>Original, installed and kept ready.</span></h2>
          <div className={s.ctas}>
            <a className={s.shop} href={SHOP} target="_blank" rel="noopener">Shop on BuyAEDIndia <Ext /></a>
            <Link className={s.quote} href="/contact-us">Get a bulk quote</Link>
          </div>
        </div>

        <div className={s.stage} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onPointerDown={down} onPointerUp={up}>
          <span className={s.beam} aria-hidden="true" />
          <span className={s.tint} style={{ background: `radial-gradient(34% 40% at 66% 62%, ${glow[cur]}40, ${glow[cur]}00 70%)` }} aria-hidden="true" />

          <div className={s.tabs} role="tablist" aria-label="Categories">
              {groups.map((g) => (
                <button key={g} type="button" role="tab" aria-selected={it.group === g} className={it.group === g ? s.tOn : ""} onClick={() => go(items.findIndex((x) => x.group === g))}>{g}</button>
              ))}
            </div>
          <div className={s.info}>

            <div key={cur} className={s.meta} aria-live="polite">
              <small>{it.group}</small>
              <h3><span>{it.label}</span></h3>
              <a className={s.see} href={it.href} target="_blank" rel="noopener">View on BuyAEDIndia <Ext /></a>
            </div>
            <div className={s.ctrl}>
              <button type="button" aria-label="Previous product" onClick={() => go(cur - 1)}><Chev d="l" /></button>
              <span className={s.count}><b>{pad(cur + 1)}</b> / {pad(N)}</span>
              <button type="button" aria-label="Next product" onClick={() => go(cur + 1)}><Chev d="r" /></button>
              <span className={`${s.bar} ${hold || !seen ? s.paused : ""}`} aria-hidden="true"><i key={cur} style={{ animationDuration: `${STEP}ms` }} /></span>
            </div>
          </div>

          <div className={s.show} ref={tilt} onMouseMove={lean} onMouseLeave={unlean}>
            <span className={s.disc} aria-hidden="true" />
            {items.map((x, k) => (
              <a key={x.label} href={x.href} target="_blank" rel="noopener" tabIndex={k === cur ? 0 : -1} aria-hidden={k !== cur} aria-label={`Shop ${x.label} on BuyAEDIndia`} className={`${s.prod} ${k === cur ? s.on : ""} ${k === (cur + N - 1) % N ? s.prev : ""}`}>
                <Image src={x.src} alt="" width={x.w} height={x.h} sizes="(max-width: 900px) 70vw, 460px" priority={k < 2} />
              </a>
            ))}
            
          </div>

          <div ref={rail} className={s.rail} style={{ ["--n" as string]: N }} role="tablist" aria-label="Products">
            {items.map((x, k) => (
              <button key={x.label} type="button" role="tab" aria-selected={k === cur} aria-label={x.label} className={`${k === cur ? s.rOn : ""} ${k > 0 && items[k - 1].group !== x.group ? s.sep : ""}`} style={{ ["--i" as string]: k }} onClick={() => go(k)}>
                <Image src={x.src} alt="" width={x.w} height={x.h} sizes="56px" />
              </button>
            ))}
          </div>
        </div>

        <div className={s.proof}>
          <dl className={s.stats}>
            <div><dd>{sold.toLocaleString("en-IN")}<em>+</em></dd><dt>AEDs supplied across India</dt></div>
            <div><dd>4</dd><dt>AED brands</dt></div>
            <div><dd>{N}</dd><dt>Product categories</dt></div>
          </dl>
          <ul className={s.brands} aria-label="AED brands we supply">
            <li className={s.bPh}>PHILIPS</li>
            <li className={s.bZo}>ZOLL</li>
            <li className={s.bCs}>Cardiac Science</li>
            <li className={s.bDt}>Defibtech</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
