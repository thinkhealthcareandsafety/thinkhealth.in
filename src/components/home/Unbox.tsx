"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import s from "./Unbox.module.css";

const SHOP = "https://www.buyaedindia.com";
const C = (slug: string) => `${SHOP}/category/${slug}`;

// The showroom line-up. Links go to BuyAEDIndia.
const items = [
  { src: "/img/products/aed-philips.png", w: 450, h: 408, label: "Philips AEDs", group: "Defibrillators", href: C("philips-aeds") },
  { src: "/img/products/aed-cardiac-science.png", w: 472, h: 621, label: "Cardiac Science", group: "Defibrillators", href: C("cardiac-science-aeds") },
  { src: "/img/products/aed-zoll.png", w: 429, h: 345, label: "ZOLL AEDs", group: "Defibrillators", href: C("zoll-aeds") },
  { src: "/img/products/shelf/defib-view.png", w: 420, h: 512, label: "Defibtech AEDs", group: "Defibrillators", href: C("defibtech-aeds") },
  { src: "/img/products/shelf/cabinet-alarm.png", w: 569, h: 700, label: "AED cabinets", group: "AED accessories", href: C("aed-cabinet") },
  { src: "/img/products/shelf/sign3d.png", w: 700, h: 546, label: "AED signage", group: "AED accessories", href: C("aed-signage") },
  { src: "/img/products/extinguisher.png", w: 305, h: 691, label: "Fire extinguishers", group: "Fire safety", href: C("fire-safety") },
  { src: "/img/products/shelf/fire-blanket.png", w: 280, h: 498, label: "Fire blankets", group: "Fire safety", href: C("fire-safety") },
  { src: "/img/products/shelf/fire-helmet.png", w: 653, h: 673, label: "Firefighting gear", group: "Fire safety", href: C("fire-safety") },
  { src: "/img/products/shelf/oxygen.png", w: 171, h: 468, label: "Oxygen", group: "Medical", href: C("oxygen-cylinders") },
  { src: "/img/products/shelf/medic5000.png", w: 554, h: 406, label: "First aid kits", group: "Medical", href: C("first-aid-kits") },
  { src: "/img/products/trauma-bag-blue.png", w: 439, h: 545, label: "Trauma bags", group: "Medical", href: C("trauma-kits") },
  { src: "/img/products/trauma-kit-red.png", w: 648, h: 382, label: "Trauma kits", group: "Medical", href: C("trauma-kits") },
  { src: "/img/products/shelf/evac-chair.png", w: 315, h: 441, label: "Evacuation chairs", group: "Evacuation", href: C("evacuation-safety") },
  { src: "/img/products/shelf/manikin.png", w: 496, h: 483, label: "CPR manikins", group: "Training equipment", href: C("manikins") },
];
// Glow colour behind each product when it takes the light.
const accents = ["#2AA6C9", "#F2873A", "#A8CC3C", "#F2C230", "#7FB2D9", "#F59E6B", "#F0884A", "#F0884A", "#F0884A", "#8FB3C9", "#F49A3A", "#4A6CF0", "#F0884A", "#F2C230", "#E9B48C"];
const N = items.length;
const BASE = 200;
const STEP = 3600; // time on each product, glide included
const GLIDE = 1150;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - 8 * (1 - t) ** 4);
const mod = (v: number) => ((v % N) + N) % N;
const wrapD = (v: number) => mod(v + N / 2) - N / 2; // shortest way round the ring
const fit = (k: number, b: number) => Math.min(b / BASE, b / ((BASE * items[k].h) / items[k].w));

const DUST = Array.from({ length: 18 }, (_, k) => {
  const r = (n: number) => ((Math.sin(k * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  const f = (v: number) => Math.round(v * 10) / 10;
  return { x: f(30 + r(1) * 40), y: f(8 + r(2) * 60), s: f(2 + r(3) * 2.5), t: f(8 + r(4) * 8), o: f(r(5) * 12) };
});

const Ext = () => (<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>);

const SHORT: Record<string, string> = { Defibrillators: "AEDs", "AED accessories": "Accessories", "Fire safety": "Fire", "Training equipment": "Training", Evacuation: "Evac" };

export default function Unbox() {
  const root = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLAnchorElement | null)[]>([]);
  const st = useRef({ pos: 0, from: 0, to: 0, t0: 0, raf: 0, mobile: false, reduce: false });
  const [cur, setCur] = useState(0);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const [view, setView] = useState({ mobile: false, W: 1400, x0: 620, x1: 1360, y0: 96, y1: 690 });

  // Place every product on the ring for the current position (no React re-render per frame).
  const paint = useCallback(() => {
    const { pos, mobile } = st.current;
    els.current.forEach((el, k) => {
      if (!el) return;
      const d = wrapD(k - pos);
      const a = Math.abs(d);
      const sc = fit(k, mobile ? 250 : 400) * (1 - Math.min(a, 3) * 0.22);
      const x = Math.sign(d) * (Math.min(a, 1) * (mobile ? 225 : 360) + Math.max(0, a - 1) * (mobile ? 125 : 220));
      const y = -((BASE * items[k].h) / items[k].w) * sc / 2;
      const z = -Math.min(a, 4) * 160;
      const ry = Math.max(-52, Math.min(52, -d * 38));
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
      el.style.opacity = String(clamp(1 - (a - 1.9) / 0.7));
      el.style.zIndex = String(100 - Math.round(a * 10));
      el.style.setProperty("--dim", String(1 - Math.min(a, 2) * 0.33));
      el.style.visibility = a > 3.5 ? "hidden" : "visible";
      el.tabIndex = a < 0.5 ? 0 : -1;
    });
  }, []);

  const go = useCallback((target: number) => {
    const S = st.current;
    S.from = S.pos;
    S.to = target;
    S.t0 = performance.now();
    setCur(mod(Math.round(target)));
    cancelAnimationFrame(S.raf);
    const tick = (now: number) => {
      const e = S.reduce ? 1 : clamp((now - S.t0) / GLIDE);
      S.pos = S.from + (S.to - S.from) * ease(e);
      paint();
      if (e < 1) S.raf = requestAnimationFrame(tick);
    };
    S.raf = requestAnimationFrame(tick);
  }, [paint]);

  // Measure the free space to the right of (desktop) or below (phone) the copy.
  useEffect(() => {
    st.current.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const measure = () => {
      const sc = scene.current, cp = copy.current;
      if (!sc || !cp) return;
      const mobile = window.innerWidth <= 960;
      const a = sc.getBoundingClientRect(), b = cp.getBoundingClientRect();
      const W = sc.clientWidth, H = sc.clientHeight;
      st.current.mobile = mobile;
      setView(mobile
        ? { mobile, W, x0: 12, x1: W - 12, y0: b.bottom - a.top + 8, y1: H - 112 }
        : { mobile, W, x0: b.right - a.left + 48, x1: W - 48, y0: 96, y1: H - 250 });
      paint();
    };
    measure();
    window.addEventListener("resize", measure);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    if (root.current) io.observe(root.current);
    const S = st.current;
    return () => { window.removeEventListener("resize", measure); io.disconnect(); cancelAnimationFrame(S.raf); };
  }, [paint]);

  // Auto-advance while on screen, unless someone is looking at a product.
  useEffect(() => {
    if (hold || !seen || st.current.reduce) return;
    const id = window.setTimeout(() => go(Math.round(st.current.to) + 1), STEP);
    return () => window.clearTimeout(id);
  }, [cur, hold, seen, go]);

  // Keep the active thumbnail in view on narrow screens.
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const r = rail.current;
    const b = r?.children[cur] as HTMLElement | undefined;
    if (r && b && r.scrollWidth > r.clientWidth) r.scrollTo({ left: b.offsetLeft - r.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" });
  }, [cur]);

  // Dock: tiles swell as the cursor nears them, like a magnifier gliding along the rail.
  const dockRaf = useRef(0);
  const dock = (e: React.MouseEvent) => {
    const x = e.clientX;
    cancelAnimationFrame(dockRaf.current);
    dockRaf.current = requestAnimationFrame(() => {
      const r = rail.current;
      if (!r) return;
      Array.from(r.children).forEach((c) => {
        const b = (c as HTMLElement).getBoundingClientRect();
        const d = Math.abs(x - (b.left + b.width / 2));
        (c as HTMLElement).style.setProperty("--m", Math.max(0, 1 - d / 130).toFixed(3));
      });
    });
  };
  const undock = () => {
    cancelAnimationFrame(dockRaf.current);
    Array.from(rail.current?.children ?? []).forEach((c) => (c as HTMLElement).style.setProperty("--m", "0"));
  };

  const step = (n: number) => go(Math.round(st.current.to) + n);
  const pick = (k: number, e: React.MouseEvent) => {
    const d = Math.round(wrapD(k - st.current.to));
    if (d === 0) return; // the product in the light opens the shop
    e.preventDefault();
    go(Math.round(st.current.to) + d);
  };

  // Swipe on phones.
  const sx = useRef<number | null>(null);
  const onDown = (e: React.PointerEvent) => { if (e.pointerType !== "mouse") sx.current = e.clientX; };
  const onUp = (e: React.PointerEvent) => {
    if (sx.current === null) return;
    const dx = e.clientX - sx.current;
    sx.current = null;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  };

  const { mobile, W, x0, x1, y0, y1 } = view;
  const RW = x1 - x0, RH = y1 - y0, cx = (x0 + x1) / 2, floor = y0 + RH * 0.72;
  const scale = Math.min(1, RW / (mobile ? 600 : 1000), RH / (mobile ? 400 : 600));
  const it = items[cur];

  return (
    <section ref={root} className={s.root} aria-labelledby="eq-h" aria-roledescription="carousel">
      <div className={s.copy} ref={copy}>
        <div className={s.lead}>
          <h2 id="eq-h" className={s.h2}>Equipment, too. <span>Original, installed and kept&nbsp;ready.</span></h2>
          <ul className={s.brands} aria-label="AED brands we supply"><li>Philips</li><li>ZOLL</li><li>Cardiac Science</li><li>Defibtech</li></ul>
          <div className={s.ctas}>
            <a className={s.shop} href={SHOP} target="_blank" rel="noopener">Shop on BuyAEDIndia <Ext /></a>
            <Link className={s.quote} href="/contact-us">Get a bulk quote</Link>
          </div>
        </div>
        <dl className={s.stats}>
          <div><dt>AEDs sold across India</dt><dd>10,000<em>+</em></dd></div>
          <div><dt>AED brands</dt><dd>4</dd></div>
          <div><dt>Categories</dt><dd>{N}</dd></div>
        </dl>
      </div>

      <div ref={scene} className={s.scene} style={{ ["--cx" as string]: `${cx}px` }} onPointerDown={onDown} onPointerUp={onUp}>
        <div className={s.dust} style={{ transform: `translateX(${cx - W / 2}px)` }} aria-hidden="true">
          {DUST.map((d, k) => <i key={k} style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s, animationDuration: `${d.t}s`, animationDelay: `${-d.o}s` }} />)}
        </div>
        <div className={s.floor} style={{ top: floor, left: mobile ? 0 : x0 - 60 }} aria-hidden="true" />
        <div className={s.glow} style={{ left: cx, top: floor - 170 * scale, background: `radial-gradient(50% 50% at 50% 50%, ${accents[cur]}80, ${accents[cur]}00 70%)` }} aria-hidden="true" />

        <div className={s.world} style={{ left: cx, top: floor, transform: `scale(${scale})` }}>
          {items.map((x, k) => (
            <a
              key={x.label}
              ref={(el) => { els.current[k] = el; }}
              href={x.href}
              target="_blank"
              rel="noopener"
              tabIndex={k === 0 ? 0 : -1}
              aria-label={`Shop ${x.label} on BuyAEDIndia`}
              className={s.item}
              style={{ width: BASE }}
              onClick={(e) => pick(k, e)}
              onMouseEnter={() => setHold(true)}
              onMouseLeave={() => setHold(false)}
            >
              <span className={s.media}>
                <span className={s.bob} style={{ animationDelay: `${-k * 0.7}s` }}>
                  <Image src={x.src} alt="" width={x.w} height={x.h} sizes="320px" priority={k < 3} />
                </span>
              </span>
            </a>
          ))}
        </div>

        <div className={s.caption} style={{ left: mobile ? undefined : x0 }}>
          <a key={cur} className={s.name} href={it.href} target="_blank" rel="noopener" aria-live="polite">
            <small>{it.group}</small>
            <b>{it.label}<span className={s.go}><Ext /></span></b>
          </a>
          <div ref={rail} className={`${s.rail} ${hold || !seen ? s.paused : ""}`} role="tablist" aria-label="Products" onMouseEnter={() => setHold(true)} onMouseMove={dock} onMouseLeave={() => { setHold(false); undock(); }}>
            {items.map((x, k) => (
              <button key={x.label} type="button" role="tab" aria-selected={k === cur} aria-label={x.label} data-tip={x.label} className={`${k === cur ? s.on : ""} ${k > 0 && items[k - 1].group !== x.group ? s.sep : ""}`} onClick={() => go(Math.round(st.current.to) + Math.round(wrapD(k - st.current.to)))}>
                {(k === 0 || items[k - 1].group !== x.group) && <span className={`${s.gl} ${items[cur].group === x.group ? s.glOn : ""}`} aria-hidden="true">{SHORT[x.group] ?? x.group}</span>}
                <Image src={x.src} alt="" width={x.w} height={x.h} sizes="64px" />
                {k === cur && <i key={cur} style={{ animationDuration: `${STEP}ms` }} />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
