"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "./Industries.module.css";

const data = [
  { name: "IT & Tech Parks", kicker: "HIGH-DENSITY CAMPUSES", line: "Readiness for large workforces in high-density campuses.", b1: "Onsite AED & CPR training for employees", b2: "Structured evacuation drills for tech hubs", r1: "CPR & AED Training", r2: "Fire Safety & Evacuation", img: "/img/gallery/cpr-456.jpg", alt: "Hands-on CPR training at Paccar, Pune" },
  { name: "Manufacturing & Warehousing", kicker: "HIGH-RISK SITES", line: "Safety in high-risk industrial settings.", b1: "Emergency response for accidents, burns and trauma", b2: "Customised drills for factory floors and storage facilities", r1: "Emergency Response, Trauma & Triage", r2: "First Aid Training", img: "/img/gallery/field-296.jpg", alt: "First-aid training for workers in hard hats on site" },
  { name: "Hospitality & Retail", kicker: "HIGH-FOOTFALL SPACES", line: "Protecting guests, shoppers and staff in high-footfall spaces.", b1: "Tailored CPR & AED training for hotels, malls and stores", b2: "Evacuation and crowd-safety drills for busy environments", r1: "CPR & AED Training", r2: "Fire Safety & Evacuation", img: "/img/gallery/aed-198.jpg", alt: "CPR and AED rescue scenario with hotel staff at JW Marriott, New Delhi" },
  { name: "Schools & Colleges", kicker: "SAFER LEARNING", line: "Creating safer learning environments.", b1: "CPR & AED training tailored for educators and students", b2: "Emergency awareness programs designed for young audiences", r1: "CPR & AED Training", r2: "First Aid Training", img: "/img/home/ind2-schools.jpg", alt: "Teacher leading a first-aid awareness session for school staff" },
  { name: "Aviation & Transport", kicker: "SKIES & GROUND", line: "Preparedness in the skies and on the ground.", b1: "Train airport crew and staff for in-flight and airport emergencies", b2: "Build confidence to manage large-scale passenger situations", r1: "CPR & AED Training", r2: "Emergency Response, Trauma & Triage", img: "/img/home/ind2-aviation.jpg", alt: "Travellers in an Indian airport terminal with an AED on a column" },
  { name: "Public Safety & Security", kicker: "FRONTLINE DEFENDERS", line: "Equipping frontline defenders with life-saving skills.", b1: "Trauma and triage training for security forces", b2: "Evacuation planning and safe exit strategies", r1: "Emergency Response, Trauma & Triage", r2: "Women's Safety & Self-Defense", img: "/img/gallery/field-301.jpg", alt: "Security forces after trauma training in Balaghat" },
];
const DUR = 6000;

export default function Industries() {
  const [i, setI] = useState(0);
  const [w, setW] = useState(0);
  const hold = useRef(false);
  const acc = useRef(0);
  const cur = useRef(0);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      if (!hold.current) acc.current += dt;
      if (acc.current >= DUR) {
        acc.current = 0;
        cur.current = (cur.current + 1) % data.length;
        setI(cur.current);
      }
      setW(Math.floor((acc.current / DUR) * 1000) / 10);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const pick = (k: number) => {
    hold.current = true;
    if (k !== cur.current) {
      cur.current = k;
      acc.current = 0;
      setI(k);
    }
  };

  return (
    <section className={s.root} aria-labelledby="ind-h">
      <div className={`wrap ${s.hd}`}>
        <div>
          <p className={s.eb}>Corporate training packages</p>
          <h2 id="ind-h" className={`h-display ${s.h2}`}>Tailored to <span className="accent">your industry.</span></h2>
        </div>
        <p className={s.lead}>AED use, CPR and emergency response, tailored for workplaces of all sizes.</p>
      </div>
      <div className={s.rail} role="tablist" aria-label="Industries" onMouseLeave={() => (hold.current = false)}>
        {data.map((t, k) => {
          const on = k === i;
          return (
            <div key={t.name} className={`${s.p} ${on ? s.on : ""}`} role="tab" tabIndex={0} aria-selected={on} aria-label={t.name} onClick={() => pick(k)} onMouseEnter={() => pick(k)} onFocus={() => pick(k)} style={{ flexGrow: on ? 6 : 1 }}>
              <Image src={t.img} alt={t.alt} fill sizes="(max-width: 900px) 100vw, 60vw" className={s.img} />
              <div className={s.sh} />
              <span className={s.bar} style={{ width: on ? `${w}%` : 0 }} />
              <div className={s.mini}><b>0{k + 1}</b><span>{t.name}</span></div>
              <div className={s.full} aria-hidden={!on}>
                <span className={s.k}>0{k + 1} · {t.kicker}</span>
                <h3>{t.name}</h3>
                <p className={s.l}>{t.line}</p>
                <div className={s.cols}>
                  <div><div className={s.ch}>WHAT WE DELIVER</div><p>{t.b1}</p><p>{t.b2}</p></div>
                  <div><div className={s.ch}>RECOMMENDED PROGRAMS</div><p>{t.r1}</p><p>{t.r2}</p></div>
                </div>
                <Link className="btn" href="/contact-us" tabIndex={on ? 0 : -1}>Get this package <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
              </div>
            </div>
          );
        })}
      </div>
      <div className={`wrap ${s.foot}`}>
        <span>Don&apos;t see your industry? We build custom programs for workplaces of every kind.</span>
        <Link href="/contact-us">Talk to our team →</Link>
      </div>
    </section>
  );
}
