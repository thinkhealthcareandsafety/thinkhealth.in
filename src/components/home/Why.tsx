"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { faces } from "@/lib/reviews";
import s from "./Why.module.css";

// Proof, not promises: one real rescue story and the numbers behind it, counted up as the section arrives.
const logos = [
  { f: "jw-marriott", n: "JW Marriott", h: 22 },
  { f: "indigo", n: "IndiGo", h: 18 },
  { f: "paypal", n: "PayPal", h: 18 },
  { f: "netflix", n: "Netflix", h: 22 },
  { f: "honda-emblem", n: "Honda", h: 22 },
  { f: "tata", n: "Tata", h: 20 },
];

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, on };
}

function Count({ to, on, dec = 0, suffix = "" }: { to: number; on: boolean; dec?: number; suffix?: string }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!on) return;
    let raf = 0;
    const t0 = performance.now(), D = 1800;
    const tick = (t: number) => {
      const e = Math.min(1, (t - t0) / D);
      setV(to * (1 - Math.pow(1 - e, 4)));
      if (e < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, to]);
  const n = dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-IN");
  return <>{n}{suffix}</>;
}

const Star = () => (<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.6l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" /></svg>);

export default function Why() {
  const { ref, on } = useInView<HTMLDivElement>();
  return (
    <section className={s.root} aria-labelledby="why-h">
      <div className="wrap">
        <div className={s.hd}>
          <h2 id="why-h" className={s.h2}>Every minute counts. <span>Our people don&apos;t freeze.</span></h2>
          <Link href="/about-us" className={s.link}>Read our story <span aria-hidden="true">→</span></Link>
        </div>

        <div ref={ref} className={`${s.bento} ${on ? s.on : ""}`}>
          <article className={`${s.t} ${s.story}`}>
            <Image src="/img/gallery/site-09.jpg" alt="Students and staff learning CPR at Sanskruti School, Pune" fill sizes="(max-width: 960px) 100vw, 620px" style={{ objectPosition: "50% 45%" }} />
            <div className={s.shade} />
            <span className={s.pill}><i />Sanskruti School, Pune</span>
            <div className={s.storyTx}>
              <p className={s.kick}>It has already saved a life.</p>
              <h3>Months after we trained the school, its founder used CPR to save a man&apos;s life.</h3>
              <p className={s.end}>That is what training is for.</p>
            </div>
          </article>

          <div className={`${s.t} ${s.ink}`}>
            <span className={s.k}>People trained</span>
            <b className={s.num}><Count to={75000} on={on} suffix="+" /></b>
            <span className={s.sub}>since 2011, by AHA-certified instructors</span>
          </div>

          <div className={`${s.t} ${s.blue}`}>
            <span className={s.k}>AEDs sold across India</span>
            <b className={s.num}><Count to={10000} on={on} suffix="+" /></b>
            <Image className={s.aed} src="/img/products/aed-cardiac-science.png" alt="" width={472} height={621} sizes="160px" />
          </div>

          <div className={`${s.t} ${s.light}`}>
            <span className={s.k}>Google rating</span>
            <b className={s.num}><Count to={5} dec={1} on={on} /><span className={s.stars}><Star /><Star /><Star /><Star /><Star /></span></b>
            <span className={s.faces} aria-hidden="true">{faces.slice(0, 5).map((f) => <Image key={f} src={f} alt="" width={34} height={34} />)}<em>{site.google.reviews} reviews</em></span>
          </div>

          <div className={`${s.t} ${s.light}`}>
            <span className={s.k}>Organisations</span>
            <b className={s.num}><Count to={250} on={on} suffix="+" /></b>
            <ul className={s.logos} aria-label="Some of the organisations we train">
              {logos.map((l) => <li key={l.f}><Image src={`/img/logos/${l.f}.png`} alt={l.n} width={240} height={120} style={{ height: l.h, width: "auto" }} /></li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
