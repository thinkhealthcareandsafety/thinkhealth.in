"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "./Ecosystem.module.css";

const Arrow = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>);

const cards = [
  { n: "01", k: "Training", a: "Train your", b: "people", desc: "Hands-on CPR, AED, first aid and fire training by AHA-certified instructors.", pts: ["Six workplace programs", "75,000+ people trained", "Certified on completion"], cta: "Explore trainings", href: "/trainings" },
  { n: "02", k: "Equipment", a: "Equip your", b: "sites", desc: "Original Philips, ZOLL and Cardiac Science AEDs, trauma kits and more.", pts: ["100% original", "Cabinets, pads and batteries", "Multi-site supply"], cta: "Shop on BuyAEDIndia", href: "https://www.buyaedindia.com" },
  { n: "03", k: "Software", a: "Manage every", b: "AED", desc: "One live dashboard for every device, inspection and expiry across your sites.", pts: ["Expiry alerts", "Free AI AED inspection", "Every site in one view"], cta: "See our software", href: "/solutions" },
];

function Visual({ k }: { k: number }) {
  if (k === 0) return <Image src="/img/gallery/cpr-631.jpg" alt="A Think Health instructor teaching a team hands-on CPR with manikins and AED trainers" fill sizes="(max-width: 1100px) 100vw, 760px" className={s.photo} />;
  if (k === 1) return (
    <div className={s.aeds}>
      <Image src="/img/products/aed-zoll.png" alt="ZOLL AED Plus" width={429} height={345} className={s.a0} />
      <Image src="/img/products/aed-cardiac-science.png" alt="Cardiac Science AED" width={472} height={621} className={s.a1} />
      <Image src="/img/products/aed-philips.png" alt="Philips HeartStart AED" width={450} height={408} className={s.a2} />
    </div>
  );
  return <div className={s.shot}><Image src="/img/products/aedsmartx-dashboard.png" alt="AEDSmartx dashboard" width={1919} height={946} sizes="640px" /></div>;
}

export default function Ecosystem() {
  // The section plays in once, when it comes into view: title word by word, then each card unveils its picture.
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.18 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} className={`${s.root} ${on ? s.in : ""}`} aria-labelledby="eco-h">
      <div className="wrap">
        <div className={s.hd}>
          <p className={s.kick}>One complete system</p>
          <h2 id="eco-h" className={s.h2}><span className={s.w}>Train.</span> <span className={s.w}>Equip.</span> <span className={`${s.w} ${s.m}`}>Manage.</span></h2>
          <p className={s.lede}>Training, equipment and software that keep every workplace ready.</p>
        </div>
        <div className={s.grid}>
          {cards.map((c, k) => {
            const ext = c.href.startsWith("http");
            const inner = <><i><Arrow /></i>{c.cta}</>;
            return (
              <article key={c.n} className={`${s.card} ${s[`c${k}`]}`}>
                <div className={s.vis}><Visual k={k} /></div>
                <div className={s.txt}>
                  <span className={s.eb}>{c.n}</span>
                  <h3>{c.a}<br />{c.b}</h3>
                  <p>{c.desc}</p>
                  {ext ? <a className={s.cta} href={c.href} target="_blank" rel="noopener">{inner}</a> : <Link className={s.cta} href={c.href}>{inner}</Link>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
