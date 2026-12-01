"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./Journey.module.css";

type Chapter = { y: string; t: string; p: string; img: string; alt: string; where: string; pos?: string; shot?: boolean };

const C: Chapter[] = [
  { y: "2011", t: "Not a training company. A readiness company.", p: "Founded in Pune to do the whole job: train the people, put original equipment in place, and make sure it all still works the day it's needed.", img: "/img/gallery/teams-137.jpg", alt: "A certified team after training", where: "Pune", pos: "50% 35%" },
  { y: "2013", t: "First responders for Nepal.", p: "With Prudent Meditech we ran medical first responder and collapsed-structure search and rescue programs, and began supplying first-responder kits.", img: "/img/gallery/field-402.jpg", alt: "A field team in hard hats during first-responder training at a remote site", where: "Nepal", pos: "50% 45%" },
  { y: "2015", t: "Preparedness, put to the test.", p: "When the Nepal earthquake struck, the first-responder kits and search-and-rescue equipment we had supplied were put to work.", img: "/img/gallery/aed-184.jpg", alt: "A response kit and AED laid out ready for use", where: "Nepal earthquake response", pos: "50% 50%" },
  { y: "2019", t: "From boardrooms to forest outposts.", p: "Trauma and first-aid training for security forces in Balaghat, and for teams on remote field sites across India. Wherever people work, we go.", img: "/img/gallery/field-301.jpg", alt: "Security forces after trauma training in Balaghat", where: "Balaghat, Madhya Pradesh", pos: "50% 40%" },
  { y: "2024", t: "A life saved by someone we trained.", p: "We trained every staff member and 2,500 children at Sanskruti School. Months later, the school's founder used those skills to save a man's life.", img: "/img/gallery/site-09.jpg", alt: "Students and staff learning CPR at Sanskruti School, Pune", where: "Sanskruti School, Pune", pos: "50% 45%" },
  { y: "2025", t: "Software that keeps every AED ready.", p: "AEDSmartx tracks every device, inspection and expiry across every site, so no AED fails when it matters.", img: "/img/products/aedsmartx-dashboard.png", alt: "AEDSmartx dashboard", where: "AEDSmartx", shot: true },
  { y: "Today", t: "75,000+ people who won't freeze.", p: "From hotel ballrooms to plant floors, 250+ organisations across India and South Asia trust us to make their people rescue-ready.", img: "/img/gallery/scale-432.jpg", alt: "Security leaders at the PSP-ASIS Connect Conclave", where: "PSP-ASIS Connect Conclave", pos: "50% 40%" },
];
const N = C.length;

const STEP = 6000;

// Our story, one year per screen. It plays by itself; tap a year to jump.
export function Journey() {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState(false);
  const c = C[i];

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const next = () => setI((x) => (x + 1) % N);

  return (
    <section ref={root} className={`${s.root} ${!seen ? s.paused : ""}`} aria-labelledby="jr-h">
      <div className={s.pin}>
        <div className={s.bg} aria-hidden="true">
          {C.map((x, k) => (
            <div key={x.y} className={`${s.slide} ${k === i ? s.on : ""} ${x.shot ? s.isShot : ""}`}>
              <Image src={x.img} alt="" fill sizes="100vw" className={s.img} style={{ objectPosition: x.pos }} />
            </div>
          ))}
        </div>

        {c.shot && (
          <div key="shot" className={s.shot}>
            <Image src={c.img} alt={c.alt} width={1200} height={648} sizes="(max-width: 960px) 92vw, 46vw" style={{ width: "100%", height: "auto" }} />
          </div>
        )}

        <div className={`wrap ${s.in}`}>
          <h2 id="jr-h" className={s.h2}>From one man who froze to 75,000 who won&apos;t.</h2>

          <div className={s.story} aria-live="polite">
            <span key={`y${i}`} className={`${s.year} ${c.y === "Today" ? s.today : ""}`}>{c.y}</span>
            <div key={`t${i}`} className={s.copy}>
              <span className={s.where}><i />{c.where}</span>
              <h3>{c.t}</h3>
              <p>{c.p}</p>
            </div>
          </div>

          <div className={s.rail} role="tablist" aria-label="Our story by year">
            {C.map((x, k) => (
              <button key={x.y} type="button" role="tab" aria-selected={k === i} className={k === i ? s.cur : k < i ? s.past : ""} onClick={() => setI(k)}>
                <span className={s.bar}><i key={k === i ? `a${i}` : "x"} style={{ animationDuration: `${STEP}ms` }} onAnimationEnd={k === i ? next : undefined} /></span>
                <b>{x.y}</b>
              </button>
            ))}
          </div>
        </div>

        <ol className="sr-only">
          {C.map((x) => <li key={x.y}>{x.y}: {x.t} {x.p}</li>)}
        </ol>
      </div>
    </section>
  );
}
