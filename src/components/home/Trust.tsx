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

    </section>
  );
}
