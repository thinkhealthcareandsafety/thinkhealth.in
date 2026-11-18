import Image from "next/image";
import s from "./Trust.module.css";

// h = optical height in px so every mark reads at the same visual weight
const logos = [
  { n: "Mercedes-Benz", f: "mercedes-benz", h: 54 },
  { n: "IndiGo", f: "indigo", h: 26 },
  { n: "Starbucks", f: "starbucks", h: 54 },
  { n: "Air India Express", f: "air-india-express", h: 32 },
  { n: "Honda", f: "honda-emblem", h: 46 },
  { n: "PayPal", f: "paypal", h: 27 },
  { n: "Netflix", f: "netflix", h: 50 },
  { n: "JW Marriott", f: "jw-marriott", h: 42 },
  { n: "AirAsia", f: "airasia", h: 50 },
  { n: "Tata", f: "tata", h: 40 },
  { n: "Salesforce", f: "salesforce", h: 44 },
];

const certs = [
  { f: "aha", h: 46, t: "American Heart Association", d: "Authorized Training Center" },
  { f: "iso-9001", h: 50, t: "ISO 9001:2015", d: "International quality standard" },
  { f: "msme", h: 40, t: "MSME registered", d: "Government of India" },
  { f: "make-in-india", h: 40, t: "Make in India", d: "Proudly homegrown" },
];

export default function Trust() {
  return (
    <section className={s.root} aria-labelledby="trust-h">
      <div className="wrap">
        <div className={s.hd}>
          <h2 id="trust-h" className={s.h2}>From Fortune 500s to India&apos;s <span>fastest-growing startups.</span></h2>
          <dl className={s.stats}>
            <div><dd>200+</dd><dt>Corporate &amp; government clients</dt></div>
            <div><dd>70K+</dd><dt>People trained</dt></div>
          </dl>
        </div>

        <ul className={s.wall} aria-label="Organisations we have trained">
          {logos.map((l) => (
            <li key={l.f}>
              <Image src={`/img/logos/${l.f}.png`} alt={l.n} width={240} height={120} style={{ height: l.h, width: "auto" }} />
            </li>
          ))}
          <li className={s.more}><b>+190</b><span>more organisations</span></li>
        </ul>

        <div className={s.crHd}><h3>Certified &amp; recognised</h3><span /></div>
        <ul className={s.certs}>
          {certs.map((c) => (
            <li key={c.f}>
              <Image src={`/img/certs/${c.f}.png`} alt={c.t} width={200} height={100} style={{ height: c.h, width: "auto" }} />
              <div><b>{c.t}</b><span>{c.d}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
