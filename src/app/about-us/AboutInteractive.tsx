"use client";
import { useEffect, useRef, useState } from "react";

const C = [
  { y: "2006", k: "The moment", t: "Sumit saw it happen. And no one knew what to do.", p: "Lives are lost in India every day to sudden cardiac arrest. Not because help is far away, but because the people nearby have never learned CPR.", img: "/img/gallery/cpr-24.jpg", alt: "A man practising CPR on a manikin", bw: true },
  { y: "2008", k: "The spark", t: "One CPR class changed everything.", p: "Simple knowledge and a little practice let ordinary people do the extraordinary. Then came the AED: with CPR, survival can rise to nearly 90%.", img: "/img/gallery/cpr-174.jpg", alt: "A participant practising chest compressions" },
  { y: "2011", k: "Pune", t: "Think Health is born.", p: "Not just to train people, but to build a complete ecosystem of readiness: education, equipment and innovation, from one partner.", img: "/img/gallery/teams-137.jpg", alt: "A certified team after training in Pune" },
  { y: "2019", k: "The frontline", t: "From boardrooms to the frontline.", p: "Trauma and first-aid training for security forces in Balaghat, and for teams on remote field sites across India.", img: "/img/gallery/field-301.jpg", alt: "Security forces after trauma training in Balaghat" },
  { y: "2025", k: "AEDSmartx", t: "Software that keeps every AED ready.", p: "AEDSmartx tracks every device, inspection and expiry, across every site, so no AED fails when it matters.", img: "/img/products/aedsmartx-dashboard.png", alt: "AEDSmartx dashboard", shot: true },
  { y: "Today", k: "India & South Asia", t: "70,000+ people. Ready.", p: "200+ organisations trust Think Health to make their people rescue-ready, from hotel ballrooms to plant floors.", img: "/img/gallery/scale-432.jpg", alt: "Security leaders at the PSP-ASIS Connect Conclave", now: true },
];
const DUR = 6500;

export function Journey() {
  const [j, setJ] = useState(0);
  const [jp, setJp] = useState(0);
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
        cur.current = (cur.current + 1) % C.length;
        setJ(cur.current);
      }
      const p = Math.floor((acc.current / DUR) * 50) / 50;
      setJp((x) => (x === p ? x : p));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const c = C[j];
  const fill = Math.min(100, ((j + jp) / (C.length - 1)) * 100);
  return (
    <section className="jr" aria-labelledby="jr-h" onMouseEnter={() => (hold.current = true)} onMouseLeave={() => (hold.current = false)}>
      <div className={`jr-bg${c.bw ? " bw" : ""}${c.shot ? " shot" : ""}`} key={`bg${j}`}>
        {c.shot ? (
          <div className="frame"><i><b /><b /><b /></i><img src={c.img} alt={c.alt} /></div>
        ) : (
          <img src={c.img} alt={c.alt} />
        )}
      </div>
      <h2 id="jr-h" className="jr-h">Twenty years. <span>One mission.</span></h2>
      <p className="quote">“Like most people, I had never even heard of CPR, let alone how to perform it.” Sumit Shah, Founder &amp; CEO</p>
      <div className="jr-c" key={`t${j}`}>
        <div className={`yr${c.now ? " now" : ""}`}>{c.y}</div>
        <div className="jr-t"><small>{c.k}</small><h3>{c.t}</h3><p>{c.p}</p></div>
      </div>
      <div className="tl" role="tablist" aria-label="Journey">
        <span className="tl-line" />
        <span className="tl-fill" style={{ width: `${fill}%` }} />
        <div className="tl-nodes">
          {C.map((x, k) => (
            <button key={x.y} className={`node${k === j ? " on" : k < j ? " done" : ""}`} role="tab" aria-selected={k === j} onClick={() => { cur.current = k; acc.current = 0; setJ(k); }}>
              <i />{x.y}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
