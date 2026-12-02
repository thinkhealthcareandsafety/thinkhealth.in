"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "./EvFire.module.css";

const SHOP = "https://www.buyaedindia.com/category/fire-safety";
const FACTS = [
  { t: "Burns intensely", d: "A lithium-ion battery fire burns fiercely and gives off toxic, flammable gases, so people must be moved away fast.", i: <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.2 1-3.6 2-4.6.3 1.6 1.2 2.6 2.2 2.6C10.6 8.5 11 5.5 12 3Z" /> },
  { t: "Spreads cell to cell", d: "In thermal runaway, each overheating cell ignites the next, so the fire keeps feeding itself.", i: <><rect x="3" y="7" width="18" height="10" rx="2" /><path d="M21 10v4M7 10v4M11 10v4M15 10v4" /></> },
  { t: "Can reignite", d: "A pack that looks out can flare up again hours later. Containment matters as much as putting it out.", i: <><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></> },
];
const WHERE = ["Basement car parks", "EV charging bays", "Showrooms and service centres", "Hotel valet parking", "Fleet depots", "E-scooter parking and storage"];

// EV and battery fire safety: why these fires are different, and what contains them.
export default function EvFire() {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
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

        <ul className={s.facts}>
          {FACTS.map((f, k) => (
            <li key={f.t} style={{ ["--i" as string]: k }}>
              <span className={s.ic} aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{f.i}</svg></span>
              <b>{f.t}</b>
              <p>{f.d}</p>
            </li>
          ))}
        </ul>

        <div className={s.how}>
          <span className={s.howK}>How an EV fire blanket works</span>
          <p>Two trained people pull it over the vehicle. It smothers the flames, holds in smoke and shields the cars and building around it, then stays in place until the fire brigade takes over.</p>
        </div>

        <div className={s.where}>
          <span>Where you need one</span>
          <ul>{WHERE.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
