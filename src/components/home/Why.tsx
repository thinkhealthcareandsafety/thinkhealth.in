import Image from "next/image";
import Link from "next/link";
import s from "./Why.module.css";

const points = [
  { k: "AHA", u: "certified", t: "Certified courses, certified trainers", d: "Every program follows the latest American Heart Association guidelines, backed by DISH and ISO certification." },
  { k: "IIT", u: "Bombay R&D", t: "India's first mechanical CPR device", d: "An exclusive research partnership, bringing engineering into lifesaving." },
  { k: "3", u: "ways to learn", t: "Classroom, online and simulation", d: "Blended learning, so the skills stick long after the session ends." },
  { k: "1", u: "partner", t: "Training, AEDs, kits and software", d: "One team for everything your workplace needs to be ready." },
];

export default function Why() {
  return (
    <section className={s.root} aria-labelledby="why-h">
      <div className={s.band}>
        <Image src="/img/gallery/scale-393.jpg" alt="A full resort team practising CPR together at JW Marriott, Maldives" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "50% 50%" }} />
        <div className={s.shade} />
        <div className={`wrap ${s.bandIn}`}>
          <h2 id="why-h" className={s.h2}>Why 200+ organisations <span>choose us.</span></h2>
          <p className={s.cap}>JW Marriott, Maldives. A whole resort team, trained on one floor.</p>
        </div>
      </div>

      <div className="wrap">
        <div className={s.grid}>
          {points.map((p) => (
            <div key={p.k} className={s.col}>
              <div className={s.fig}><b>{p.k}</b><small>{p.u}</small></div>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </div>
          ))}
        </div>
        <div className={s.foot}>
          <p>Since 2011. 70,000+ people trained, from Fortune 500s to India&apos;s fastest-growing startups.</p>
          <Link href="/about-us" className={s.link}>Read our story →</Link>
        </div>
      </div>
    </section>
  );
}
