"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "./EvFire.module.css";

const SHOP = "https://www.buyaedindia.com/category/fire-safety";
const ROWS: [string, string, string][] = [
  ["How it spreads", "Through whatever is burning", "Cell to cell inside the battery, feeding itself"],
  ["The smoke", "Smoke and heat", "Toxic, flammable gases"],
  ["Once it's out", "Usually stays out", "Can reignite hours later"],
  ["What controls it", "An extinguisher, if it's small", "An EV fire blanket, until the fire brigade arrives"],
];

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
          <p className={s.kick}>EV and battery fire safety</p>
          <h2 id="ev-h" className={s.h2}>
            <span className={s.w}>EV</span> <span className={s.w}>fires</span> <span className={s.w}>are</span> <span className={`${s.w} ${s.hot}`}>different.</span>
          </h2>
          <p className={s.lede}>
            A battery fire doesn't behave like an ordinary fire, and a regular extinguisher won't hold it. An EV fire blanket contains it until the fire brigade arrives.
          </p>
          <div className={s.ctas}>
            <Link className={s.primary} href="/contact-us">Get an EV fire safety quote</Link>
            <a className={s.ghost} href={SHOP} target="_blank" rel="noopener">Shop EV fire blankets <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div className={s.cmp} role="table" aria-label="Ordinary fire compared with an EV battery fire">
          <div className={s.row} role="row">
            <span role="columnheader" className={s.k} />
            <span role="columnheader" className={s.colA}>Ordinary fire</span>
            <span role="columnheader" className={s.colB}>EV battery fire</span>
          </div>
          {ROWS.map(([k, a, b], i) => (
            <div key={k} className={s.row} role="row" style={{ ["--i" as string]: i }}>
              <span role="rowheader" className={s.k}>{k}</span>
              <span role="cell" className={s.a}>{a}</span>
              <span role="cell" className={s.b}>{b}</span>
            </div>
          ))}
        </div>

        <p className={s.where}>Needed wherever EVs park or charge: basement car parks, charging bays, showrooms, valet parking, fleet depots and e-scooter storage.</p>
      </div>
    </section>
  );
}
