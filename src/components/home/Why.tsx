import Image from "next/image";
import Link from "next/link";
import s from "./Why.module.css";

const reasons = [
  {
    t: "Their hands already know what to do.",
    d: "No slides and no theory-only sessions. Everyone practises compressions and AED use on feedback manikins until it feels natural, taught by AHA-certified instructors.",
    img: "/img/gallery/cpr-456.jpg", alt: "Employees practising CPR side by side on manikins", where: "Paccar, Pune", cls: "a",
  },
  {
    t: "The AED is there, and it works.",
    d: "We install original Philips, ZOLL and Cardiac Science AEDs, and AEDSmartx checks every pad and battery before it expires.",
    img: "/img/gallery/aed-198.jpg", alt: "Trainers running an AED rescue drill with hotel staff", where: "JW Marriott, New Delhi", cls: "b",
  },
  {
    t: "We train where your people are.",
    d: "Hotel ballrooms, plant floors, campuses and forest outposts. If your team is there, so are we.",
    img: "/img/gallery/field-301.jpg", alt: "Security forces after trauma training in Balaghat", where: "Balaghat, Madhya Pradesh", cls: "c",
  },
];

export default function Why() {
  return (
    <section className={s.root} aria-labelledby="why-h">
      <div className="wrap">
        <div className={s.hd}>
          <p className={s.k}>Why Think Health</p>
          <h2 id="why-h" className={s.h2}>
            <svg className={s.pulse} viewBox="0 0 120 40" aria-hidden="true"><path d="M0 22h34l7-14 9 26 8-20 5 8h57" /></svg>
            Every minute counts. <span>Our people don&apos;t freeze.</span>
          </h2>
        </div>

        <div className={s.grid}>
          {reasons.map((r) => (
            <article key={r.t} className={`${s.card} ${s[r.cls]}`}>
              <Image src={r.img} alt={r.alt} fill sizes="(max-width: 960px) 100vw, 60vw" className={s.img} />
              <div className={s.shade} />
              <div className={s.copy}>
                <span className={s.where}>{r.where}</span>
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </div>
            </article>
          ))}

          <article className={s.story}>
            <div className={s.storyImg}>
              <Image src="/img/gallery/site-09.jpg" alt="Students and staff learning CPR at Sanskruti School, Pune" fill sizes="(max-width: 960px) 100vw, 45vw" style={{ objectFit: "cover" }} />
            </div>
            <div className={s.storyTx}>
              <span className={s.where}>Sanskruti School, Pune</span>
              <h3>It has already saved a life.</h3>
              <p>We trained every staff member and 2,500 children. Months later, the school&apos;s founder used those same CPR skills to save a man&apos;s life.</p>
              <p className={s.so}>That is what training is for.</p>
            </div>
          </article>
        </div>

        <div className={s.creds}>
          <span>AHA Authorized Training Center</span>
          <span>ISO 9001:2015</span>
          <span>R&amp;D partner of IIT Bombay</span>
          <span>70,000+ trained since 2011</span>
          <Link href="/about-us" className={s.link}>Read our story →</Link>
        </div>
      </div>
    </section>
  );
}
