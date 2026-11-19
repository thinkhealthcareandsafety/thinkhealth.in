"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "./Ecosystem.module.css";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

const pillars = [
  {
    word: "TRAIN", size: "clamp(150px, 25vw, 372px)", tab: "Train your people", tag: "Your people",
    title: "AHA-certified training", desc: "Hands-on CPR, AED, first aid, fire and trauma training at your site, taught by certified instructors.",
    points: ["Six programs, one partner", "70,000+ people trained", "Certified on completion"],
    cta: "Explore trainings", href: "/trainings",
  },
  {
    word: "EQUIP", size: "clamp(150px, 25vw, 372px)", tab: "Equip your sites", tag: "Your sites",
    title: "Original AEDs and kits", desc: "Philips, ZOLL and Cardiac Science AEDs, trauma and fire kits, installed with cabinets and signage.",
    points: ["100% original, fully compliant", "Cabinets, pads and batteries", "Bulk and multi-site supply"],
    cta: "Shop on BuyAEDIndia", href: "https://www.buyaedindia.com",
  },
  {
    word: "MANAGE", size: "clamp(120px, 20vw, 300px)", tab: "Manage every AED", tag: "Every AED, always ready",
    title: "AEDSmartx readiness software", desc: "Every device, inspection and expiry across all your sites, with alerts before anything lapses.",
    points: ["Expiry and inspection alerts", "Free AI AED inspection", "One dashboard for every site"],
    cta: "See our software", href: "/solutions",
  },
];
const DUR = 6000;

function Figure({ k }: { k: number }) {
  if (k === 0)
    return <Image className={s.fig} src="/img/home/trainer-cpr-cutout.png" alt="Think Health trainer performing CPR on a manikin beside an AED" width={900} height={1000} />;
  if (k === 1)
    return (
      <div className={s.aeds}>
        <Image src="/img/products/aed-philips.png" alt="Philips HeartStart AED" width={400} height={400} style={{ left: "0%", width: "38%" }} />
        <Image src="/img/products/aed-zoll.png" alt="ZOLL AED Plus" width={400} height={400} style={{ right: "0%", width: "36%" }} />
        <Image src="/img/products/aed-cardiac-science.png" alt="Cardiac Science Powerheart G5 AED" width={400} height={400} style={{ left: "27%", width: "46%", zIndex: 2 }} />
      </div>
    );
  return (
    <div className={s.shot}>
      <Image src="/img/products/aedsmartx-dashboard.png" alt="AEDSmartx dashboard showing AEDs, inspections and expiring devices" width={1280} height={760} sizes="(max-width: 960px) 100vw, 46vw" style={{ width: "100%", height: "auto" }} />
    </div>
  );
}

export default function Ecosystem() {
  const [i, setI] = useState(0);
  const [w, setW] = useState(0);
  const hold = useRef(false);
  const seen = useRef(false);
  const acc = useRef(0);
  const cur = useRef(0);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (seen.current = e.isIntersecting), { threshold: 0.3 });
    if (root.current) io.observe(root.current);
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      if (!hold.current && seen.current) acc.current += dt;
      if (acc.current >= DUR) {
        acc.current = 0;
        cur.current = (cur.current + 1) % pillars.length;
        setI(cur.current);
      }
      const nw = Math.floor((acc.current / DUR) * 100);
      setW((x) => (x === nw ? x : nw));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  const go = (k: number) => { cur.current = k; acc.current = 0; setI(k); };
  const p = pillars[i];
  const ext = p.href.startsWith("http");

  return (
    <section ref={root} className={s.root} aria-labelledby="eco-h">
      <div className="wrap">
        <div className={s.hd}>
          <h2 id="eco-h" className={s.h2}>Everything it takes to be ready. <span>One partner.</span></h2>
          <p>We train your people, equip your sites and keep every AED ready, so nothing is left to chance.</p>
        </div>

        <div className={s.tabs} role="tablist" aria-label="Train, equip, manage" onMouseEnter={() => (hold.current = true)} onMouseLeave={() => (hold.current = false)}>
          {pillars.map((x, k) => (
            <button key={x.word} type="button" role="tab" aria-selected={k === i} className={k === i ? s.on : ""} onClick={() => go(k)}>
              {x.tab}
            </button>
          ))}
          <span className={s.ind} style={{ transform: `translateX(${i * 100}%)` }} aria-hidden="true">
            <i style={{ transform: `scaleX(${w / 100})` }} />
          </span>
        </div>

        <div className={s.poster} role="tabpanel" key={p.word} onMouseEnter={() => (hold.current = true)} onMouseLeave={() => (hold.current = false)}>
          <p className={s.word} aria-hidden="true" style={{ fontSize: p.size }}>{p.word}</p>
          <span className={s.shadow} />
          <div className={s.figWrap}><Figure k={i} /></div>
          <div className={s.sideL}>
            <span className={s.tag}>{p.tag}</span>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
          <div className={s.sideR}>
            <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            {ext ? (
              <a className="btn" href={p.href} target="_blank" rel="noopener">{p.cta} <Arrow /></a>
            ) : (
              <Link className="btn" href={p.href}>{p.cta} <Arrow /></Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
