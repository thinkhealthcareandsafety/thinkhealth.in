"use client";
import Image from "next/image";
import { useState } from "react";
import s from "./BrandIndex.module.css";

const brands = [
  { when: "0:00", role: "Train", name: "Think Health", d: "AHA-certified CPR, AED, first aid, trauma and fire training, at your site.", href: "/trainings", link: "Trainings", img: "/img/gallery/cpr-456.jpg", alt: "Participants practising CPR on manikins at a Think Health session", shot: false },
  { when: "0:15", role: "Respond", name: "ActionReadyX", d: "A live board of your emergency response team, one-tap evacuation, every person accounted for.", href: "/solutions#actionreadyx", link: "see how it works", img: "/img/gallery/field-296.jpg", alt: "Responders gathering around a casualty during a field first-aid drill", shot: false },
  { when: "2:00", role: "Equip", name: "BuyAEDIndia", d: "Original Philips, ZOLL and Cardiac Science AEDs, trauma kits, cabinets, pads and batteries.", href: "https://www.buyaedindia.com", link: "buyaedindia.com", img: "/img/gallery/aed-184.jpg", alt: "An original AED in its carry case", shot: false },
  { when: "3:00", role: "Maintain", name: "AEDSmartx", d: "Every AED, inspection and expiry across all your sites, with alerts before anything lapses.", href: "https://aedsmartx.com", link: "aedsmartx.com", img: "/img/products/aedsmartx-dashboard.png", alt: "AEDSmartx dashboard of AEDs, inspections and expiring devices", shot: true },
  { when: "Monthly", role: "Free", name: "AEDSmartx Inspector", d: "Photograph your AED. AI checks it in about three minutes and emails you a report.", href: "https://inspector.aedsmartx.com", link: "inspector.aedsmartx.com", img: "/img/ai/inspector-shot.jpg", alt: "AEDSmartx Inspector AI check screen", shot: true },
  { when: "6:00", role: "Secure", name: "GateSmartX", d: "Visitors, vehicles and couriers approved on WhatsApp in one tap, visible at every gate.", href: "https://gatesmartx.com", link: "gatesmartx.com", img: "/img/ai/site-gatesmartx.jpg", alt: "GateSmartX website showing its gate management app", shot: true },
];

const Ext = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
);

export function BrandIndex() {
  const [on, setOn] = useState(0);
  return (
    <section className={s.root} aria-labelledby="br-h">
      <div className="wrap">
        <div className={s.hd}>
          <h2 id="br-h" className={s.h2}>Every part of the right ending. <span>One partner.</span></h2>
          <p>Think Health trains your people. Our own brands equip your sites and keep every AED, gate and responder ready, long after the class ends.</p>
        </div>

        <div className={s.grid}>
          <ol className={s.list}>
            {brands.map((b, i) => {
              const ext = b.href.startsWith("http");
              return (
                <li key={b.name}>
                  <a
                    className={`${s.row} ${i === on ? s.on : ""}`}
                    href={b.href}
                    {...(ext ? { target: "_blank", rel: "noopener" } : {})}
                    onMouseEnter={() => setOn(i)}
                    onFocus={() => setOn(i)}
                  >
                    <span className={s.when}>{b.when}</span>
                    <span className={s.nm}>
                      <b>{b.name}</b>
                      <small>{b.role}</small>
                    </span>
                    <span className={s.d}>{b.d}<em>{b.link}</em></span>
                    <span className={s.go}><Ext /></span>
                  </a>
                </li>
              );
            })}
          </ol>

          <div className={s.prev} aria-hidden="true">
            {brands.map((b, i) => (
              <div key={b.name} className={`${s.pv} ${b.shot ? s.pvShot : ""} ${i === on ? s.pvOn : ""}`}>
                <Image src={b.img} alt="" fill sizes="(max-width: 960px) 0px, 40vw" style={{ objectFit: b.shot ? "contain" : "cover" }} />
              </div>
            ))}
            <span className={s.pvCap}>{brands[on].name}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
