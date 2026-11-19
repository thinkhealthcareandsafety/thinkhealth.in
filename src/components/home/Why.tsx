import Image from "next/image";
import Link from "next/link";
import s from "./Why.module.css";

const points = [
  { k: "AHA", u: "Certified", t: "Certified courses, certified trainers", d: "Every program follows the latest American Heart Association guidelines, backed by DISH and ISO certification." },
  { k: "IIT-B", u: "R&D partner", t: "Building India's first mechanical CPR device", d: "An exclusive research partnership with IIT Bombay, bringing engineering into lifesaving." },
  { k: "3", u: "Ways to learn", t: "Classroom, online and simulation", d: "Blended learning, so the skills stick long after the session ends." },
  { k: "1", u: "Partner", t: "Training, AEDs, kits and software", d: "One team for everything your workplace needs to be ready, from the first class to every AED check." },
];

export default function Why() {
  return (
    <section className={s.root} aria-labelledby="why-h">
      <div className={`wrap ${s.grid}`}>
        <div className={s.left}>
          <p className={s.k}>Why Think Health</p>
          <h2 id="why-h" className={s.h2}>Why 200+ organisations <span>choose us.</span></h2>
          <p className={s.lead}>Since 2011, from Fortune 500s to India&apos;s fastest-growing startups. 70,000+ people trained across India and South Asia.</p>
          <figure className={s.fig}>
            <div className={s.ph}>
              <Image src="/img/gallery/scale-393.jpg" alt="A full resort team practising CPR together at JW Marriott, Maldives" fill sizes="(max-width: 960px) 100vw, 40vw" style={{ objectFit: "cover", objectPosition: "45% 55%" }} />
            </div>
            <figcaption><b>JW Marriott, Maldives</b><span>A whole resort team, trained on one floor</span></figcaption>
          </figure>
        </div>

        <ol className={s.list}>
          {points.map((p) => (
            <li key={p.k} className={s.row}>
              <div className={s.fg}>
                <b>{p.k}</b>
                <span>{p.u}</span>
              </div>
              <div className={s.tx}>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            </li>
          ))}
          <li className={s.more}>
            <Link href="/about-us" className={s.link}>Read our story →</Link>
          </li>
        </ol>
      </div>
    </section>
  );
}
