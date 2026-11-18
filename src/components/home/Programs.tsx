import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { programs } from "@/lib/programs";
import s from "./Programs.module.css";

export default function Programs() {
  return (
    <section className={s.root} aria-labelledby="prog-h">
      <div className="wrap">
        <Reveal className={s.hd}>
          <div>
            <p className={s.eb}>Our programs</p>
            <h2 id="prog-h" className={`h-display ${s.h2}`}>Learn from certified experts. <span className="accent">Be ready to save lives.</span></h2>
          </div>
          <Link className={s.out} href="/safety-packages">Get a custom package</Link>
        </Reveal>
        <div className={s.grid}>
          {programs.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.08}>
              <Link className={s.item} href={`/trainings#${p.slug}`}>
                <div className={s.img}>
                  {p.cover ? (
                    <Image src={p.img} alt={p.name} fill sizes="(max-width: 960px) 100vw, 33vw" style={{ objectFit: "cover" }} />
                  ) : (
                    <Image src={p.img} alt={`${p.name} instructor demonstration`} width={600} height={700} className={s.cut} />
                  )}
                  {p.badge && <span className={s.flag}>MOST BOOKED</span>}
                </div>
                <div className={s.meta}><span>0{i + 1}</span><span className={s.go}>View details <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span></div>
                <h3>{p.name}</h3>
                <p>{p.teaser}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
