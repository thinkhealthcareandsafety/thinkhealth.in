import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import s from "./Why.module.css";

const points = [
  { k: "AHA", t: "Certified courses, certified trainers", d: "Every program follows the latest American Heart Association guidelines, backed by DISH and ISO certification." },
  { k: "IIT-B", t: "Research with IIT Bombay", d: "Exclusive R&D partnership building India's first mechanical CPR device." },
  { k: "3-way", t: "Blended learning", d: "Classroom, online and simulation, so skills stick long after the session." },
  { k: "1", t: "Partner for everything", d: "Training, original AEDs, kits and readiness software, from one team." },
];

export default function Why() {
  return (
    <section className={s.root} aria-labelledby="why-h">
      <div className="wrap">
        <Reveal className={s.hd}>
          <h2 id="why-h" className={`h-display ${s.h2}`}>
            Experience you can trust. <span className="accent">Impact you can measure.</span>
          </h2>
          <p>
            Since 2011 we have made workplaces emergency-ready, from Fortune 500s to India&apos;s fastest-growing startups. 70,000+ people trained, 50+ global brand partners.
          </p>
        </Reveal>
        <div className={s.body}>
          <Reveal className={s.photo}>
            <Image src="/img/gallery/scale-393.jpg" alt="A full resort team practising CPR together at JW Marriott, Maldives" fill sizes="(max-width: 900px) 100vw, 56vw" style={{ objectFit: "cover" }} />
            <div className={s.inset}>
              <Image src="/img/gallery/cpr-456.jpg" alt="Hands-on CPR practice on a manikin" fill sizes="240px" style={{ objectFit: "cover" }} />
            </div>
            <span className={s.cap}>JW Marriott, Maldives · a whole team, one floor</span>
          </Reveal>
          <ul className={s.list}>
            {points.map((p, i) => (
              <Reveal as="li" key={p.k} delay={i * 0.08} className={s.item}>
                <span className={s.k}>{p.k}</span>
                <div>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </div>
              </Reveal>
            ))}
            <li className={s.cta}>
              <Link href="/about-us" className="btn btn-ink">
                Our story
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
