import Image from "next/image";
import s from "./Trust.module.css";

// h = optical height in px so every mark carries the same visual weight
const logos = [
  { n: "Mercedes-Benz", f: "mercedes-benz", h: 40 },
  { n: "IndiGo", f: "indigo", h: 22 },
  { n: "Starbucks", f: "starbucks", h: 42 },
  { n: "Air India Express", f: "air-india-express", h: 26 },
  { n: "Honda", f: "honda-emblem", h: 34 },
  { n: "PayPal", f: "paypal", h: 23 },
  { n: "Netflix", f: "netflix", h: 38 },
  { n: "JW Marriott", f: "jw-marriott", h: 34 },
  { n: "AirAsia", f: "airasia", h: 38 },
  { n: "Tata", f: "tata", h: 30 },
  { n: "Salesforce", f: "salesforce", h: 34 },
];

const certs = [
  { f: "aha", h: 34, t: "American Heart Association", d: "Authorized Training Center" },
  { f: "iso-9001", h: 38, t: "ISO 9001:2015", d: "Certified quality systems" },
  { f: "msme", h: 28, t: "MSME", d: "Registered with the Govt. of India" },
  { f: "make-in-india", h: 30, t: "Make in India", d: "Proudly homegrown" },
];

export default function Trust() {
  return (
    <section className={s.root} aria-labelledby="trust-h">
      <div className="wrap">
        <h2 id="trust-h" className={s.h}>
          Trusted by <b>200+ organisations</b>, from Fortune 500s to India&apos;s fastest-growing startups.
        </h2>
      </div>

      <div className={s.marquee} aria-label="Organisations we have trained">
        <ul className={s.track}>
          {[...logos, ...logos].map((l, k) => (
            <li key={k} aria-hidden={k >= logos.length}>
              <Image src={`/img/logos/${l.f}.png`} alt={k < logos.length ? l.n : ""} width={240} height={120} style={{ height: l.h, width: "auto" }} />
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap">
        <ul className={s.certs} aria-label="Certifications">
          {certs.map((c) => (
            <li key={c.f}>
              <span className={s.mark}><Image src={`/img/certs/${c.f}.png`} alt="" width={200} height={100} style={{ height: c.h, width: "auto" }} /></span>
              <div><b>{c.t}</b><span>{c.d}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
