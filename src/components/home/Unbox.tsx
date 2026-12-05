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
  { src: "/img/products/shelf/medic5000.png", w: 554, h: 406, label: "First-aid kits", group: "Medical", href: C("first-aid-kits") },
  { src: "/img/products/trauma-bag-blue.png", w: 439, h: 545, label: "Trauma bags", group: "Medical", href: C("trauma-kits") },
  { src: "/img/products/trauma-kit-red.png", w: 648, h: 382, label: "Trauma kits", group: "Medical", href: C("trauma-kits") },
  { src: "/img/products/shelf/oxygen.png", w: 171, h: 468, label: "Medical oxygen", group: "Medical", href: C("oxygen-cylinders") },
  { src: "/img/products/shelf/evac-chair.png", w: 315, h: 441, label: "Evacuation chairs", group: "Evacuation", href: C("evacuation-safety") },
  { src: "/img/products/shelf/manikin.png", w: 496, h: 483, label: "CPR manikins", group: "Training", href: C("manikins") },
];
const brands = [
  { name: "PHILIPS", cls: s.bPh, src: "/img/products/aed-philips.png", w: 450, h: 408, href: C("philips-aeds") },
  { name: "ZOLL", cls: s.bZo, src: "/img/products/aed-zoll.png", w: 429, h: 345, href: C("zoll-aeds") },
  { name: "Cardiac Science", cls: s.bCs, src: "/img/products/aed-cardiac-science.png", w: 472, h: 621, href: C("cardiac-science-aeds") },
  { name: "Defibtech", cls: s.bDt, src: "/img/products/shelf/defib-view.png", w: 420, h: 512, href: C("defibtech-aeds") },
];
// The light each product throws, in its own colour.
const glow = ["#2AA6C9", "#F2873A", "#A8CC3C", "#F2C230", "#7FB2D9", "#F59E6B", "#F0584A", "#F0884A", "#F0A84A", "#F49A3A", "#4A6CF0", "#F0584A", "#8FB3C9", "#F2C230", "#E9B48C"];
const groups = Array.from(new Set(items.map((x) => x.group)));
const N = items.length;
const STEP = 3600;
const ARC = 0.62; // radians between neighbours on the orbit
const pad = (n: number) => String(n).padStart(2, "0");
const wrapD = (d: number) => ((((d + N / 2) % N) + N) % N) - N / 2; // shortest way round

const Ext = () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>);
const Chev = ({ d }: { d: "l" | "r" }) => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d === "l" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} /></svg>);

// A showroom at night: every product stands on one orbit around a lit, reflective floor.
// The one in front is in the spotlight; the rest wait their turn around the ring.
export default function Unbox() {
  const [cur, setCur] = useState(0);
  const [drag, setDrag] = useState(0); // live drag offset, in products
  const [dragging, setDragging] = useState(false);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const [on, setOn] = useState(false);
  const [settled, setSettled] = useState(false);
  const [rx, setRx] = useState(560);
  const [sold, setSold] = useState(10000);
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reduce = useRef(false);
  const ptr = useRef<{ x: number; moved: boolean } | null>(null);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => { setSeen(e.isIntersecting); if (e.isIntersecting) setOn(true); }, { threshold: 0.25 });
    if (root.current) io.observe(root.current);
    const size = () => setRx(Math.min(620, Math.max(150, (stage.current?.offsetWidth ?? 1200) * 0.4)));
    size();
    window.addEventListener("resize", size);
    return () => { io.disconnect(); window.removeEventListener("resize", size); };
  }, []);

  useEffect(() => {
    if (!on) return;
    const t = window.setTimeout(() => setSettled(true), 2400);
    if (reduce.current) { setSold(10000); return () => window.clearTimeout(t); }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / 1800);
      setSold(Math.round(10000 * (1 - Math.pow(1 - k, 4))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    const d = window.setTimeout(() => (raf = requestAnimationFrame(tick)), 900);
    return () => { window.clearTimeout(t); window.clearTimeout(d); cancelAnimationFrame(raf); };
  }, [on]);

  // Turn the ring while it's on screen and nobody is handling it.
  useEffect(() => {
    if (hold || dragging || !seen || !settled || reduce.current) return;
    const t = window.setTimeout(() => setCur((c) => (c + 1) % N), STEP);
    return () => window.clearTimeout(t);
  }, [cur, hold, dragging, seen, settled]);

  const go = (k: number) => setCur(((k % N) + N) % N);
  const it = items[cur];

  // Drag or swipe to spin the ring; it settles on the nearest product.
  const down = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    ptr.current = { x: e.clientX, moved: false };
  };
  const move = (e: React.PointerEvent) => {
    const p = ptr.current;
    if (!p) return;
    const dx = e.clientX - p.x;
    if (!p.moved && Math.abs(dx) > 6) { p.moved = true; setDragging(true); (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); }
    if (p.moved) setDrag(-dx / (rx * 0.62));
  };
  const up = () => {
    const p = ptr.current;
    ptr.current = null;
    if (!p?.moved) return;
    go(Math.round(cur + drag));
    setDrag(0);
    setDragging(false);
  };

  const pos = cur + drag;

  return (
    <section ref={root} className={`${s.root} ${on ? s.in : ""}`} aria-labelledby="eq-h" aria-roledescription="carousel">
      <div className="wrap">
        <div className={s.hd}>
          <div>
            <p className={s.kick}>Equipment</p>
            <h2 id="eq-h" className={s.h2}><span className={s.w}>Genuine</span> <span className={s.w}>equipment,</span> <span className={`${s.w} ${s.m}`}>ready on day one.</span></h2>
          </div>
          <div className={s.ctas}>
            <a className={s.shop} href={SHOP} target="_blank" rel="noopener">Shop on BuyAEDIndia <Ext /></a>
            <Link className={s.quote} href="/contact-us">Get a bulk quote</Link>
          </div>
        </div>
      </div>

      <div
        ref={stage}
        className={`${s.stage} ${dragging ? s.dragging : ""}`}
        style={{ ["--glow" as string]: glow[cur] }}
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => { setHold(false); up(); }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        tabIndex={-1}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(cur + 1); else if (e.key === "ArrowLeft") go(cur - 1); }}
      >
        <span className={s.aura} aria-hidden="true" />
        <span className={s.spot} aria-hidden="true" />
        <span className={s.floor} aria-hidden="true" />
        <svg className={s.ring} viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="eq-ring" x1="0" x2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.5" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse cx="500" cy="100" rx="497" ry="97" fill="none" stroke="url(#eq-ring)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className={s.orbit}>
          {items.map((x, k) => {
            const d = wrapD(k - pos);
            const a = d * ARC;
            const z = Math.cos(a);
            const ad = Math.abs(d);
            const visible = ad < 3.6;
            const sc = on ? 1 - Math.min(1, ad) * 0.4 - Math.max(0, ad - 1) * 0.1 : 0.2;
            const tx = on ? Math.sin(a) * rx : 0;
            const ty = on ? -(1 - z) * 46 : 60;
            const front = k === cur && !dragging;
            return (
              <a
                key={x.label}
                href={x.href}
                target="_blank"
                rel="noopener"
                draggable={false}
                tabIndex={k === cur ? 0 : -1}
                aria-hidden={k !== cur}
                aria-label={`Shop ${x.label} on BuyAEDIndia`}
                className={`${s.p} ${front ? s.front : ""}`}
                onClick={(e) => { if (k !== cur || dragging) { e.preventDefault(); if (!dragging) go(k); } }}
                style={{
                  transform: `translate(-50%, 0) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`,
                  zIndex: Math.round(z * 100) + 100,
                  opacity: on && visible ? Math.max(0.18, 1 - ad * 0.24) : 0,
                  filter: ad > 0.5 ? `blur(${Math.min(6, ad * 2).toFixed(1)}px) brightness(${Math.max(0.35, 1 - ad * 0.26).toFixed(2)}) saturate(0.8)` : "none",
                  transitionDelay: on && !settled ? `${(0.35 + ad * 0.14).toFixed(2)}s` : "0s",
                }}
              >
                <Image src={x.src} alt="" width={x.w} height={x.h} sizes="(max-width: 900px) 60vw, 420px" priority={k < 3} draggable={false} />
              </a>
            );
          })}
        </div>

        <div className={s.meta}>
          <div key={cur} className={s.name} aria-live="polite">
            <small>{it.group} <i>{pad(cur + 1)} / {pad(N)}</i></small>
            <h3>{it.label}</h3>
            <a className={s.see} href={it.href} target="_blank" rel="noopener">View on BuyAEDIndia <Ext /></a>
          </div>
          <div className={s.pager} onPointerDown={(e) => e.stopPropagation()}>
            <button type="button" className={s.step} aria-label="Previous product" onClick={() => go(cur - 1)}><Chev d="l" /></button>
            <div className={s.dots} role="tablist" aria-label="Products">
              {items.map((x, k) => (
                <button key={x.label} type="button" role="tab" aria-selected={k === cur} aria-label={x.label} className={k === cur ? s.dOn : ""} onClick={() => go(k)}>
                  {k === cur && <i key={cur} style={{ animationDuration: `${STEP}ms`, animationPlayState: hold || !seen || !settled ? "paused" : "running" }} />}
                </button>
              ))}
            </div>
            <button type="button" className={s.step} aria-label="Next product" onClick={() => go(cur + 1)}><Chev d="r" /></button>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className={s.tabs} role="tablist" aria-label="Categories">
          {groups.map((g) => (
            <button key={g} type="button" role="tab" aria-selected={it.group === g} className={it.group === g ? s.tOn : ""} onClick={() => go(items.findIndex((x) => x.group === g))}>
              {g}
            </button>
          ))}
        </div>

        <div className={s.proof}>
          <div className={s.big}>
            <p className={s.num}>{sold.toLocaleString("en-IN")}<em>+</em></p>
            <p className={s.cap}>AEDs supplied across India.<span>Four leading brands. {N} product categories. All genuine.</span></p>
          </div>
          <ul className={s.brands} aria-label="AED brands we supply">
            {brands.map((b) => (
              <li key={b.name}>
                <a href={b.href} target="_blank" rel="noopener noreferrer" className={s.brand} aria-label={`Shop ${b.name === "PHILIPS" ? "Philips" : b.name} AEDs on BuyAEDIndia`}>
                  <span className={s.bImg}><Image src={b.src} alt="" width={b.w} height={b.h} sizes="120px" /></span>
                  <span className={`${s.bName} ${b.cls}`}>{b.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
