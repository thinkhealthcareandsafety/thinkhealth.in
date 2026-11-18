import Image from "next/image";
import Reveal from "@/components/Reveal";
import s from "./Trust.module.css";

const logos = [
  { n: "Mercedes-Benz", f: "mercedes-benz", h: 60 },
  { n: "IndiGo", f: "indigo", h: 29 },
  { n: "Starbucks", f: "starbucks", h: 56 },
  { n: "Air India Express", f: "air-india-express", h: 34 },
  { n: "Honda", f: "honda-emblem", h: 52 },
  { n: "PayPal", f: "paypal", h: 30 },
  { n: "Netflix", f: "netflix", h: 56 },
  { n: "JW Marriott", f: "jw-marriott", h: 45 },
  { n: "AirAsia", f: "airasia", h: 52 },
  { n: "Tata", f: "tata", h: 44 },
  { n: "Salesforce", f: "salesforce", h: 48 },
];

const certs = [
  { f: "aha", alt: "American Heart Association", cap: "AHA-certified CPR & AED courses" },
  { f: "iso-9001", alt: "ISO 9001:2015 certified", cap: "ISO 9001:2015 certified" },
  { f: "msme", alt: "MSME registered", cap: "Govt. of India MSME registered" },
  { f: "make-in-india", alt: "Make in India", cap: "Proudly made in India" },
];

export default function Trust() {
  return (
    <section className={s.root} aria-labelledby="trust-h">
      <div className="wrap">
        <Reveal className={s.hd}>
          <div>
            <p className={s.eb}>Trusted by global leaders</p>
            <h2 id="trust-h" className={`h-display ${s.h2}`}>
              From Fortune 500s to India&apos;s <span className="accent">fastest-growing startups.</span>
            </h2>
          </div>
          <dl className={s.stats}>
            <div><dt>Corporate &amp; government clients</dt><dd>200+</dd></div>
            <div><dt>People trained</dt><dd>70K+</dd></div>
          </dl>
        </Reveal>
        <ul className={s.wall} aria-label="Clients">
          {logos.map((l, k) => (
            <li key={l.f} style={{ transitionDelay: `${k * 40}ms` }}>
              <Image src={`/img/logos/${l.f}.png`} alt={l.n} title={l.n} width={240} height={120} style={{ height: l.h, width: "auto" }} />
            </li>
          ))}
          <li className={s.more}><b>+190</b>more organisations</li>
        </ul>
        <div className={s.cr}>
          <p className={s.eb}>Certified &amp; recognised</p>
          {certs.map((c) => (
            <div key={c.f} className={s.c}>
              <Image src={`/img/certs/${c.f}.png`} alt={c.alt} width={160} height={80} style={{ height: 56, width: "auto" }} />
              <span>{c.cap}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
