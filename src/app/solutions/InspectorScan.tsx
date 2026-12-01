"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./InspectorScan.module.css";

// A looping demo of a live AEDSmartx Inspector scan: the camera finds each check, the AI reads it, the list ticks.
// Boxes are in % of the AED photo (x, y, w, h).
const checks = [
  { t: "Readiness indicator", v: "Green · ready", b: [79, 11, 15, 17] },
  { t: "Serial number", v: "Read", b: [38, 85, 26, 13] },
  { t: "Pads expiry", v: "Valid to 2028", b: [36, 28, 34, 38] },
  { t: "Battery expiry", v: "Valid to 2029", b: [3, 22, 22, 60] },
  { t: "Battery attached", v: "Seated", b: [3, 22, 22, 60] },
  { t: "Pads connected", v: "Connected", b: [40, 1, 24, 14] },
];
const STEP = 1700;
const END = checks.length; // report state

export default function InspectorScan() {
  const root = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setI(END); return; }
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    const id = window.setTimeout(() => setI((x) => (x >= END ? 0 : x + 1)), i >= END ? 3600 : STEP);
    return () => window.clearTimeout(id);
  }, [i, seen]);

  const cur = checks[Math.min(i, END - 1)];
  const done = i >= END;
  const [x, y, w, h] = cur.b;

  return (
    <div ref={root} className={s.root} aria-label="Demo of a live AEDSmartx Inspector scan">
      <div className={s.phone}>
        <div className={s.notch} />
        <div className={s.cam}>
          <div className={s.top}><span className={s.rec}><i />Live</span><span>Philips HeartStart</span></div>
          <div className={s.aed}>
            <Image src="/img/products/aed-philips.png" alt="" width={450} height={408} sizes="240px" />
            {!done && <span key={i} className={s.box} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}><em>{cur.v}</em></span>}
            {!done && <span className={s.beam} />}
          </div>
          <div className={s.hint}>{done ? "All checks passed" : <>Checking <b>{cur.t.toLowerCase()}</b></>}</div>
          <div className={s.corners} aria-hidden="true"><i /><i /><i /><i /></div>
        </div>
        <div className={`${s.report} ${done ? s.show : ""}`}>
          <span className={s.ok}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span>
          <b>AED ready to use</b>
          <span>6 of 6 checks passed</span>
          <span className={s.pdf}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z" /><path d="M14 3v6h6" /></svg>PDF report emailed</span>
        </div>
      </div>

      <div className={s.list}>
        <p className={s.k}><span className={s.dot} />AI reading in real time</p>
        <ol>
          {checks.map((c, k) => {
            const st = k < i ? "done" : k === i ? "now" : "wait";
            return (
              <li key={c.t} className={s[st]}>
                <span className={s.ic}>{st === "done" ? <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg> : <i />}</span>
                <span className={s.t}>{c.t}</span>
                <span className={s.v}>{st === "done" ? c.v : st === "now" ? "Reading…" : ""}</span>
              </li>
            );
          })}
        </ol>
        <div className={s.bar}><i style={{ width: `${(Math.min(i, END) / END) * 100}%` }} /></div>
        <p className={s.note}>Demo of a live inspection</p>
      </div>
    </div>
  );
}
