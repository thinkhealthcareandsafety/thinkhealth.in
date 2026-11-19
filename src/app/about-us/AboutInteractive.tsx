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
  const track = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(0);
  const [p, setP] = useState(0);
  const [i, setI] = useState(0);
  const [h, setH] = useState<number | null>(null);
  const [desk, setDesk] = useState(true);

  useEffect(() => {
    const m = window.matchMedia("(min-width: 961px)");
    const f = () => setDesk(m.matches);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);

  // Vertical scroll slides the row of chapters sideways, one continuous motion.
  useEffect(() => {
    if (!desk) return;
    let raf = 0;
    let dist = 0;
    const measure = () => {
      const tr = track.current;
      if (!tr) return;
      dist = Math.max(0, tr.scrollWidth - window.innerWidth);
      setH(dist + window.innerHeight);
    };
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrap.current;
        const tr = track.current;
        if (!el || !tr) return;
        const prog = dist ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / dist)) : 0;
        setP(prog);
        setX(-prog * dist);
        // the chapter whose card is nearest the centre of the screen, from layout maths
        const mid = window.innerWidth / 2;
        const nx = -prog * dist;
        let best = 0, bd = Infinity;
        Array.from(tr.children).forEach((c, k) => {
          const el2 = c as HTMLElement;
          const d = Math.abs(el2.offsetLeft + el2.offsetWidth / 2 + nx - mid);
          if (d < bd) { bd = d; best = k; }
        });
        if (prog > 0.97) best = tr.children.length - 1;
        if (prog < 0.03) best = 0;
        setI(best);
      });
    };
    measure();
    on();
    const onResize = () => { measure(); on(); };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", onResize);
    };
  }, [desk]);

  const jump = (k: number) => {
    const el = wrap.current;
    const tr = track.current;
    if (!el || !tr) return;
    const card = tr.children[k] as HTMLElement;
    const dist = Math.max(0, tr.scrollWidth - window.innerWidth);
    const target = Math.min(dist, Math.max(0, card.offsetLeft + card.offsetWidth / 2 - window.innerWidth / 2));
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + target, behavior: "smooth" });
  };

  return (
    <section className={s.root} aria-labelledby="jr-h">
      <div className={`wrap ${s.intro}`}>
        <p className={s.k}>Our story</p>
        <h2 id="jr-h" className={s.h2}>From one man who froze <span>to 70,000 people who won&apos;t.</span></h2>
      </div>

      {desk ? (
        <div ref={wrap} className={s.scroller} style={{ height: h ?? undefined }}>
          <div className={s.pin}>
            <div ref={track} className={s.row} style={{ transform: `translate3d(${x}px,0,0)` }}>
              {C.map((c, k) => (
                <article key={c.y} className={`${s.card} ${k === i ? s.cardOn : ""} ${c.shot ? s.cardShot : ""}`}>
                  <div className={s.ph}>
                    {c.shot ? (
                      <div className={s.frame}><Image src={c.img} alt={c.alt} width={900} height={486} sizes="40vw" style={{ width: "100%", height: "auto" }} /></div>
                    ) : (
                      <Image src={c.img} alt={c.alt} fill sizes="(max-width: 1400px) 46vw, 640px" className={`${s.img} ${c.bw ? s.bw : ""}`} />
                    )}
                    <span className={s.where}>{c.where}</span>
                  </div>
                  <div className={s.body}>
                    <div className={s.meta}>
                      <span className={`${s.cy} ${c.y === "Today" ? s.today : ""}`}>{c.y}</span>
                      <span className={s.kick}>{c.k}</span>
                    </div>
                    <h3>{c.t}</h3>
                    <p className={s.para}>{c.p}</p>
                    {c.stats && (
                      <dl className={s.stats}>
                        {c.stats.map(([n, l]) => <div key={l}><dd>{n}</dd><dt>{l}</dt></div>)}
                      </dl>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className={`wrap ${s.railWrap}`}>
              <div className={s.rail} role="tablist" aria-label="Our story by year">
                <span className={s.track2}><i style={{ transform: `scaleX(${p})` }} /></span>
                {C.map((c, k) => (
                  <button key={c.y} type="button" role="tab" aria-selected={k === i} className={k === i ? s.cur : k < i ? s.past : ""} onClick={() => jump(k)} style={{ left: `${(k / (C.length - 1)) * 100}%` }}>
                    <i />{c.y}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <ol className={`wrap ${s.list}`}>
          {C.map((c) => (
            <li key={c.y} className={s.item}>
              <span className={`${s.year} ${s.yearSm} ${c.y === "Today" ? s.today : ""}`}>{c.y}</span>
              <div className={s.itemVis}><Visual c={c} on /></div>
              <p className={s.kick}>{c.k}</p>
              <h3>{c.t}</h3>
              <p className={s.para}>{c.p}</p>
              {c.stats && (
                <dl className={s.stats}>
                  {c.stats.map(([n, l]) => <div key={l}><dd>{n}</dd><dt>{l}</dt></div>)}
                </dl>
              )}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
