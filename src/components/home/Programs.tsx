"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { programs } from "@/lib/programs";
import s from "./Programs.module.css";

const ICONS = [
  <><circle cx="12" cy="5" r="2.2" /><path d="M8 21l2-6 4 0 2 6M6 12l6-3 6 3" /></>,
  <><rect x="3" y="7" width="18" height="13" rx="2.5" /><path d="M9 7V5h6v2M12 10.5v6M9 13.5h6" /></>,
  <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4" /><path d="M12 3.5V8M12 16v4.5M3.5 12H8M16 12h4.5" /></>,
  <path key="f" d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.2 1-3.6 2-4.6.3 1.6 1.2 2.6 2.2 2.6C10.6 8.5 11 5.5 12 3Z" />,
  <><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.1 7.5 9.5 4.3-1.4 7.5-4.9 7.5-9.5V6Z" /><path d="m9 12 2 2 4-4" /></>,
  <><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /><path d="M5.5 12h3l1.5-2.5 2 5 1.5-2.5h5" /></>,
];
const STEP = 3200;

// An index of the six programs. Beside it a stage shows the instructor for the row in focus;
// left alone it walks through all six, under the cursor it follows the row you are on.
export default function Programs() {
  const [cur, setCur] = useState(0);
  const [hov, setHov] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null);
  const seen = useRef(false);
  const hold = useRef(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (seen.current = e.isIntersecting), { threshold: 0.35 });
    if (root.current) io.observe(root.current);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setInterval(() => {
      if (!reduce && seen.current && !hold.current) setCur((c) => (c + 1) % programs.length);
    }, STEP);
    return () => { window.clearInterval(t); io.disconnect(); };
  }, []);

  const enter = (k: number, e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hold.current = true;
    setHov(k);
    setCur(k);
  };
  const leave = () => { hold.current = false; setHov(null); };

  return (
    <section ref={root} className={s.root} aria-labelledby="prog-h">
      <div className="wrap">
        <div className={s.hd}>
          <h2 id="prog-h" className={s.h2}>Trained for every emergency. <span>Six hands-on programs, run at your site.</span></h2>
          <Link className={s.all} href="/trainings">All trainings <span aria-hidden="true">→</span></Link>
        </div>

        <div className={s.body}>
          <ol className={`${s.list} ${hov !== null ? s.hover : ""}`} onPointerLeave={leave}>
            {programs.map((p, k) => (
              <li key={p.slug} className={`${hov === k ? s.on : ""} ${cur === k ? s.lit : ""}`} onPointerEnter={(e) => enter(k, e)}>
                <Link href={`/trainings#${p.slug}`} className={s.row} onFocus={() => setCur(k)}>
                  <span className={s.n}>0{k + 1}</span>
                  <span className={s.ic} aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{ICONS[k % ICONS.length]}</svg></span>
                  <span className={s.name}>{p.name}{p.badge && <em>Most booked</em>}</span>
                  <span className={s.tease}>{p.teaser}</span>
                  <span className={s.thumb} aria-hidden="true"><Image src={p.img} alt="" width={240} height={280} sizes="96px" /></span>
                  <span className={s.go} aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg></span>
                </Link>
              </li>
            ))}
          </ol>

          <div className={s.stage} aria-hidden="true">
            <div className={s.pin}>
            {programs.map((p, k) => (
              <Image key={p.slug} src={p.img} alt="" width={600} height={700} sizes="460px" className={cur === k ? s.cur : ""} />
            ))}
            <span key={cur} className={s.cap}><b>0{cur + 1}</b>{programs[cur].short}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
