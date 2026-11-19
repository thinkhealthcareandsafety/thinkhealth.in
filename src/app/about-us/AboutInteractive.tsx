"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./Journey.module.css";

type Chapter = { y: string; k: string; t: string; p: string; img: string; alt: string; where: string; bw?: boolean; shot?: boolean; stats?: [string, string][] };

const C: Chapter[] = [
  { y: "2006", k: "The moment", t: "Someone collapsed. Nobody knew what to do.", p: "Sumit Shah watched it happen, and froze like everyone else. Lives are lost in India every day this way: not because help is far, but because the people nearby have never learned CPR.", img: "/img/gallery/cpr-24.jpg", alt: "A man practising chest compressions on a manikin", where: "Where it began", bw: true },
  { y: "2008", k: "The spark", t: "One CPR class changed everything.", p: "A little knowledge and a little practice let ordinary people do the extraordinary. Then came the AED: used with CPR in the first minutes, it can turn a likely death into a survivor.", img: "/img/gallery/cpr-174.jpg", alt: "A participant practising chest compressions", where: "First CPR class" },
  { y: "2011", k: "Think Health is born", t: "Not a training company. A readiness company.", p: "Founded in Pune to do the whole job: train the people, put original equipment in place, and make sure it all still works the day it's needed.", img: "/img/gallery/teams-137.jpg", alt: "A certified team after training", where: "Pune" },
  { y: "2019", k: "The frontline", t: "From boardrooms to forest outposts.", p: "Trauma and first-aid training for security forces in Balaghat, and for teams on remote field sites across India. Wherever people work, we go.", img: "/img/gallery/field-301.jpg", alt: "Security forces after trauma training in Balaghat", where: "Balaghat, Madhya Pradesh" },
  { y: "2024", k: "Proof", t: "A life saved by someone we trained.", p: "We trained every staff member and 2,500 children at Sanskruti School. Months later, the school's founder used those skills to save a man's life. That is the whole point.", img: "/img/gallery/site-09.jpg", alt: "Students and staff learning CPR at Sanskruti School, Pune", where: "Sanskruti School, Pune" },
  { y: "2025", k: "AEDSmartx", t: "Software that keeps every AED ready.", p: "Pads and batteries expire quietly. AEDSmartx tracks every device, inspection and expiry across every site, so no AED fails when it matters.", img: "/img/products/aedsmartx-dashboard.png", alt: "AEDSmartx dashboard", where: "AEDSmartx", shot: true },
  { y: "Today", k: "India & South Asia", t: "70,000+ people who won't freeze.", p: "From hotel ballrooms to plant floors, 200+ organisations trust Think Health to make their people rescue-ready.", img: "/img/gallery/scale-432.jpg", alt: "Security leaders at the PSP-ASIS Connect Conclave", where: "PSP-ASIS Connect Conclave", stats: [["70,000+", "people trained"], ["200+", "organisations"], ["4", "countries"]] },
];

function Visual({ c, on }: { c: Chapter; on: boolean }) {
  return (
    <div className={`${s.vis} ${on ? s.on : ""} ${c.shot ? s.shot : ""}`} aria-hidden={!on}>
      {c.shot ? (
        <div className={s.frame}><Image src={c.img} alt={c.alt} width={900} height={486} sizes="(max-width: 960px) 92vw, 50vw" style={{ width: "100%", height: "auto" }} /></div>
      ) : (
        <Image src={c.img} alt={c.alt} fill sizes="(max-width: 960px) 92vw, 52vw" className={`${s.img} ${c.bw ? s.bw : ""}`} />
      )}
      <span className={s.where}>{c.where}</span>
    </div>
  );
}

export function Journey() {
  const wrap = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [p, setP] = useState(0);
  const [desk, setDesk] = useState(true);

  useEffect(() => {
    const m = window.matchMedia("(min-width: 961px)");
    const f = () => setDesk(m.matches);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);

  // Scroll drives the story on desktop: each chapter owns an equal slice of the pinned section.
  useEffect(() => {
    if (!desk) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrap.current;
        if (!el) return;
        const total = el.offsetHeight - window.innerHeight;
        const prog = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total));
        setP(prog);
        setI(Math.min(C.length - 1, Math.floor(prog * C.length)));
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [desk]);

  const jump = (k: number) => {
    const el = wrap.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (total * (k + 0.35)) / C.length, behavior: "smooth" });
  };

  const c = C[i];

  return (
    <section className={s.root} aria-labelledby="jr-h">
      <div className={`wrap ${s.intro}`}>
        <p className={s.k}>Our story</p>
        <h2 id="jr-h" className={s.h2}>From one man who froze <span>to 70,000 people who won&apos;t.</span></h2>
      </div>

      {desk ? (
        <div ref={wrap} className={s.scroller} style={{ height: `${C.length * 85 + 15}vh` }}>
          <div className={s.pin}>
            <div className={`wrap ${s.stage}`}>
              <div className={s.text}>
                <div className={s.yearBox} aria-hidden="true">
                  <span key={c.y} className={`${s.year} ${c.y === "Today" ? s.today : ""}`}>{c.y}</span>
                </div>
                <div key={`t${i}`} className={s.copy} aria-live="polite">
                  <p className={s.kick}>{c.k}</p>
                  <h3>{c.t}</h3>
                  <p className={s.para}>{c.p}</p>
                  {c.stats && (
                    <dl className={s.stats}>
                      {c.stats.map(([n, l]) => <div key={l}><dd>{n}</dd><dt>{l}</dt></div>)}
                    </dl>
                  )}
                </div>
              </div>
              <div className={s.visuals}>
                {C.map((x, k) => <Visual key={x.y} c={x} on={k === i} />)}
              </div>
            </div>

            <div className={`wrap ${s.railWrap}`}>
              <div className={s.rail} role="tablist" aria-label="Our story by year">
                <span className={s.track}><i style={{ transform: `scaleX(${p})` }} /></span>
                {C.map((x, k) => (
                  <button key={x.y} type="button" role="tab" aria-selected={k === i} className={k === i ? s.cur : k < i ? s.past : ""} onClick={() => jump(k)} style={{ left: `${(k / (C.length - 1)) * 100}%` }}>
                    <i />{x.y}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <ol className={`wrap ${s.list}`}>
          {C.map((x) => (
            <li key={x.y} className={s.item}>
              <span className={`${s.year} ${s.yearSm} ${x.y === "Today" ? s.today : ""}`}>{x.y}</span>
              <div className={s.itemVis}><Visual c={x} on /></div>
              <p className={s.kick}>{x.k}</p>
              <h3>{x.t}</h3>
              <p className={s.para}>{x.p}</p>
              {x.stats && (
                <dl className={s.stats}>
                  {x.stats.map(([n, l]) => <div key={l}><dd>{n}</dd><dt>{l}</dt></div>)}
                </dl>
              )}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
