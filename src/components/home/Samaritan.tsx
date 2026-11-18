import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import s from "./Samaritan.module.css";

const tiers = [
  { n: "I", t: "Good Samaritan", d: "Learned CPR & AED skills? Receive the Good Samaritan Certificate." },
  { n: "II", t: "Good Samaritan Warrior", d: "Organise CPR & AED camps or lead awareness drives. You're building an army of lifesavers." },
  { n: "III", t: "Good Samaritan Hero", d: "Saved a life with CPR? We honour you with the Hero Award and a token of appreciation." },
];

export default function Samaritan() {
  return (
    <section className={s.root} aria-labelledby="gs-h">
      <div className={`wrap ${s.grid}`}>
        <Reveal>
          <figure className={s.fig}>
            <Image src="/img/home/samaritan-certificate.png" alt="Sample Good Samaritan Warrior certificate" width={1200} height={850} style={{ width: "100%", height: "auto" }} />
            <figcaption>The Good Samaritan Warrior certificate, in partnership with the World Environmental Council.</figcaption>
          </figure>
        </Reveal>
        <div className={s.copy}>
          <p className={s.eb}>The Good Samaritan Movement</p>
          <h2 id="gs-h" className={`h-display ${s.h2}`}>Anyone can be <span className="accent">a hero.</span></h2>
          <p className={s.lead}>We believe every life is precious. Whether it&apos;s performing CPR, using an AED or making sure help arrives on time, we recognise everyone who steps forward.</p>
          <ol className={s.list}>
            {tiers.map((t) => (
              <li key={t.n}><span>{t.n}</span><div><h3>{t.t}</h3><p>{t.d}</p></div></li>
            ))}
          </ol>
          <Link className="btn" href="/contact-us">Become a Good Samaritan <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
        </div>
      </div>
    </section>
  );
}
