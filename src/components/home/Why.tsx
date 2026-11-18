"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "./Why.module.css";

const points = [
  { k: "AHA", tab: "AHA certified", t: "Certified courses. Certified trainers.", d: "Every program follows the latest American Heart Association guidelines, backed by DISH and ISO certification.", img: "/img/gallery/aed-198.jpg", alt: "Trainers running a CPR and AED rescue scenario at JW Marriott, New Delhi", pos: "50% 40%" },
  { k: "IIT-B", tab: "IIT Bombay R&D", t: "Building India's first mechanical CPR device.", d: "An exclusive research partnership with IIT Bombay, bringing engineering into lifesaving.", img: "/img/gallery/aed-466.jpg", alt: "Placing AED training pads during a hands-on session", pos: "50% 50%" },
  { k: "3-way", tab: "Blended learning", t: "Classroom. Online. Simulation.", d: "Three ways of learning, so the skills stick long after the session ends.", img: "/img/gallery/scale-393.jpg", alt: "A full resort team practising CPR together at JW Marriott, Maldives", pos: "50% 55%" },
  { k: "One", tab: "One partner", t: "Training, AEDs, kits and software.", d: "One team for everything your workplace needs to be ready, from the first class to every AED check.", img: "/img/gallery/teams-137.jpg", alt: "A hotel team after CPR certification", pos: "50% 45%" },
];
const DUR = 6000;

export default function Why() {
  const [i, setI] = useState(0);
  const [w, setW] = useState(0);
  const hold = useRef(false);
  const acc = useRef(0);
  const cur = useRef(0);
  const seen = useRef(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (seen.current = e.isIntersecting), { threshold: 0.35 });
    if (root.current) io.observe(root.current);
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      if (!hold.current && seen.current) acc.current += dt;
      if (acc.current >= DUR) {
        acc.current = 0;
        cur.current = (cur.current + 1) % points.length;
        setI(cur.current);
      }
      const p = Math.floor((acc.current / DUR) * 200) / 2;
      setW((x) => (x === p ? x : p));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  const pick = (k: number) => {
    cur.current = k;
    acc.current = 0;
    setI(k);
  };
  const p = points[i];

  return (
    <section ref={root} className={s.root} aria-labelledby="why-h">
      <div className="wrap">
        <div className={s.hd}>
          <h2 id="why-h" className={s.h2}>Why 200+ organisations <span>choose us.</span></h2>
          <p>Since 2011, from Fortune 500s to India&apos;s fastest-growing startups. 70,000+ people trained.</p>
        </div>

        <div className={s.stage} onMouseEnter={() => (hold.current = true)} onMouseLeave={() => (hold.current = false)}>
          {points.map((x, k) => (
            <Image key={x.img} className={`${s.ph} ${k === i ? s.on : ""}`} src={x.img} alt={k === i ? x.alt : ""} fill sizes="(max-width: 900px) 100vw, 1240px" style={{ objectPosition: x.pos }} />
          ))}
          <div className={s.shade} />
          <div className={s.copy} key={i} aria-live="polite">
            <span className={s.word} aria-hidden="true">{p.k}</span>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
          </div>
        </div>

        <div className={s.tabs} role="tablist" aria-label="Reasons to choose Think Health">
          {points.map((x, k) => (
            <button key={x.k} type="button" role="tab" aria-selected={k === i} className={k === i ? s.tOn : ""} onClick={() => pick(k)} onMouseEnter={() => pick(k)}>
              <span className={s.bar}><i style={{ width: k === i ? `${w}%` : k < i ? "100%" : 0 }} /></span>
              {x.tab}
            </button>
          ))}
        </div>

        <div className={s.foot}>
          <Link href="/about-us" className={s.link}>Read our story →</Link>
        </div>
      </div>
    </section>
  );
}
