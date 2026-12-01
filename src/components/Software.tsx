import Image from "next/image";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";
import s from "./Software.module.css";

const products = [
  { name: "AEDSmartx", href: site.sister.aedsmartx, domain: "aedsmartx.com", img: "/img/products/aedsmartx-dashboard.png", d: "Track every AED, inspection and expiry across all your sites." },
  { name: "AEDSmartx Inspector", href: site.sister.inspector, domain: "inspector.aedsmartx.com", img: "/img/ai/site-inspector.jpg", tag: "FREE", d: "Photograph your AED. AI checks it in 3 minutes and emails a report." },
  { name: "GateSmartX", href: site.sister.gatesmartx, domain: "gatesmartx.com", img: "/img/ai/site-gatesmartx.jpg", d: "Visitor and gate management, approved on WhatsApp in one tap." },
  { name: "ActionReadyX", href: site.sister.actionreadyx, domain: "See how it works", tag: "NEW", d: "See if your emergency response team is ready, and who is available right now." },
];

export default function Software({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const H = heading;
  return (
    <section className={s.root} aria-labelledby="sw-h">
      <div className="wrap">
        <Reveal className={s.hd} off={heading === "h1"}>
          <H id="sw-h" className={`h-display ${s.h2}`}>We also build the software <span className="accent">that keeps you ready.</span></H>
          <p>Training prepares your people. Our AI-powered tools look after your AEDs, gates and emergency teams every day in between.</p>
        </Reveal>
        <div className={s.grid}>
          {products.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 0.08} off={heading === "h1"}>
              <a className={s.pd} href={p.href} {...(p.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
                <div className={s.im}>
                  {p.img ? (
                    <Image src={p.img} alt={`${p.name} website`} fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "top center" }} />
                  ) : (
                    <div className={s.soon}><b>ActionReady<span>X</span></b><small>by GateSmartX</small></div>
                  )}
                  {p.tag && <span className={s.tag}>{p.tag}</span>}
                </div>
                <h3>{p.name}</h3>
                <p>{p.d}</p>
                <span className={s.lk}>{p.domain} <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
