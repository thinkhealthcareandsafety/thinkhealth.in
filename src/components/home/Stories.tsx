"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./Stories.module.css";

type M = { year: string; kicker: string; title: string; text: string; img: string; alt: string; num?: number; unit?: string; accent?: boolean };

const data: M[] = [
  { year: "2008", kicker: "WHERE IT STARTED", title: "A mission begins", text: "Our founder attends his first CPR class and sets out to make India and South Asia emergency-ready.", img: "/img/about/about-hero-cpr.jpg", alt: "Instructor giving rescue breaths to a CPR manikin" },
  { year: "2011", kicker: "THINK HEALTH IS FOUNDED", title: "Training, then equipment", text: "From CPR training to AEDs, trauma kits and first-aid supplies for organisations across India.", img: "/img/home/slide2-aed.jpg", alt: "AED in a wall cabinet in a corporate lobby" },
  { year: "2013", kicker: "NEPAL · PARTNERSHIP", title: "Partnered with Prudent Meditech", text: "Medical first responder (MFR) and collapsed structure search & rescue (CSSR) programs in Nepal.", img: "/img/home/story-2013-nepal.jpg", alt: "Kathmandu valley at sunrise with the Himalayas" },
  { year: "2015", kicker: "NEPAL EARTHQUAKE", title: "Preparedness that mattered", text: "First-responder kits and collapse search-and-rescue equipment we had supplied since 2012 proved invaluable.", img: "/img/home/story-2015-rescue.jpg", alt: "Search-and-rescue equipment and a trauma bag at a collapse site" },
  { year: "2016", kicker: "HOSPITALITY", title: "BLS training to AHA standards for Marriott", text: "Basic Life Support delivered to American Heart Association standards.", img: "/img/home/story-2016-ballroom.jpg", alt: "Hotel ballroom set up for CPR training" },
  { year: "2018", kicker: "GERMANY · PARTNERSHIP", title: "Partnered with Medic Assist for SmartLink", text: "Connected readiness technology for our clients.", img: "/img/home/story-2018-germany.jpg", alt: "Connected defibrillator and tablet in a medical-technology lab" },
  { year: "2020", kicker: "COVID-19 · SINGAPORE", title: "Largest PPE supply to the Government of Singapore", text: "When the world shut down, we air-lifted hard-to-find sanitizer from Germany and delivered on time.", img: "/img/home/story-singapore.jpg", alt: "Marina Bay, Singapore at night (photo: Dietmar Rabich, CC BY-SA 4.0)", num: 17000, unit: "bottles air-lifted" },
  { year: "2021", kicker: "SECOND WAVE · 7 CITIES", title: "Answering India's oxygen emergency", text: "Kept running for over 12 months for one of the world's top entertainment companies.", img: "/img/home/story-2021-oxygen.jpg", alt: "Row of oxygen concentrators in a hospital corridor", num: 50, unit: "oxygen concentrators deployed" },
  { year: "2024", kicker: "SANSKRUTI SCHOOL, PUNE", title: "Training that saved a life", text: "We trained every staff member and 2,500 children. Months later, the school's founder used those CPR skills to save a man's life.", img: "/img/gallery/site-09.jpg", alt: "Students at Sanskruti School, Pune during CPR training", num: 2500, unit: "children & all staff trained", accent: true },
  { year: "2025", kicker: "SOFTWARE · AEDSMARTX", title: "Launched AEDSmartx", text: "Our AED program management platform: every AED, site, inspection and expiry tracked in one dashboard.", img: "/img/home/slide5-aedsmartx.jpg", alt: "AEDSmartx dashboard" },
  { year: "2026", kicker: "SECURITY · GATESMARTX", title: "Launched GateSmartX", text: "Every gate, one calm system: visitors, events, material and couriers, approved on WhatsApp in one tap.", img: "/img/home/story-gatesmartx.jpg", alt: "GateSmartX live gate dashboard" },
  { year: "Now", kicker: "AI · AEDSMARTX INSPECTOR", title: "Free AI inspection for every AED", text: "Photograph six things on any defibrillator. Our AI checks it and emails a PDF report in about 3 minutes.", img: "/img/home/story-inspector.jpg", alt: "AEDSmartx Inspector, the free AI AED inspection tool", num: 3, unit: "minutes to a full AI inspection report", accent: true },
];

const DUR = 6000;

export default function Stories() {
  const [i, setI] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const hover = useRef(false);
  const n = data.length;
  const xs = data.map((_, k) => 4 + k * (92 / (n - 1)));

  const cur = useRef(0);
  const acc = useRef(0);
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      if (!hover.current) acc.current += dt;
      if (acc.current >= DUR) {
        acc.current = 0;
        cur.current = (cur.current + 1) % n;
        setI(cur.current);
      }
      setElapsed(acc.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [n]);

  const go = (k: number) => {
    cur.current = ((k % n) + n) % n;
    acc.current = 0;
    setI(cur.current);
  };
  const p = Math.min(1, Math.max(0, (elapsed - 500) / 1500));
  const e = 1 - Math.pow(1 - p, 3);

  return (
    <section className={s.root} aria-labelledby="story-h">
      <div className="wrap">
        <div className={s.hd}>
          <div>
            <p className={s.eb}>Our story</p>
            <h2 id="story-h" className={`h-display ${s.h2}`}>From one idea to <span className="accent">lives saved.</span></h2>
          </div>
          <div className={s.ctl}>
            <button aria-label="Previous milestone" onClick={() => go(i - 1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg></button>
            <button aria-label="Next milestone" onClick={() => go(i + 1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg></button>
          </div>
        </div>
        <div className={s.path} onMouseEnter={() => (hover.current = true)} onMouseLeave={() => (hover.current = false)}>
          <div className={s.track} role="tablist" aria-label="Milestones">
            <div className={s.base} />
            <div className={s.fill} style={{ width: `${xs[i]}%` }} />
            <span className={s.run} style={{ left: `${xs[i]}%` }} />
            {data.map((d, k) => {
              const on = k === i;
              const past = k < i;
              return (
                <button key={d.year} className={`${s.node} ${on ? s.on : ""} ${past ? s.past : ""}`} role="tab" aria-selected={on} aria-label={`${d.year}: ${d.title}`} onClick={() => go(k)} style={{ left: `${xs[k]}%` }}>
                  <span className={s.th}><Image src={d.img} alt="" fill sizes="96px" style={{ objectFit: "cover" }} /></span>
                  <span className={s.pin} />
                  <span className={s.yr}>{d.year}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className={s.stage} onMouseEnter={() => (hover.current = true)} onMouseLeave={() => (hover.current = false)} aria-live="polite">
          <div className={s.imgs}>
            {data.map((d, k) => (
              <Image key={d.year} src={d.img} alt={d.alt} fill sizes="(max-width: 900px) 100vw, 55vw" className={k === i ? s.imgOn : s.imgOff} style={{ objectFit: "cover" }} aria-hidden={k !== i} />
            ))}
          </div>
          <div className={s.txts}>
            {data.map((d, k) => (
              <div key={d.year} className={`${s.txt} ${k === i ? s.txtOn : ""}`} aria-hidden={k !== i}>
                <span className={s.big} style={{ color: d.accent ? "var(--blue)" : undefined }}>{d.year}</span>
                <span className={s.k}>{d.kicker}</span>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
                {d.num && (
                  <div className={s.stat}><b>{(k === i ? Math.round(d.num * e) : d.num).toLocaleString("en-IN")}</b><span>{d.unit}</span></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
