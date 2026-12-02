"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./TenMinutes.module.css";

// One collapse, told by a clock and two rooms of 100 people.
// Scroll runs the clock; the untrained room empties, the trained room holds.
const beats = [
  { t: 0, stamp: "0:00", title: "Someone collapses.", img: "/img/gallery/cpr-26.jpg", pos: "50% 60%", wo: "/img/ten/without-0.jpg", wpos: "62% 50%" },
  { t: 0.25, stamp: "0:15", title: "Help is called.", img: "/img/gallery/aed-198.jpg", pos: "50% 45%", wo: "/img/ten/without-1.jpg", wpos: "45% 40%" },
  { t: 2, stamp: "2:00", title: "The AED arrives.", img: "/img/gallery/aed-184.jpg", pos: "50% 50%", wo: "/img/ten/without-2.jpg", wpos: "48% 40%" },
  { t: 3, stamp: "3:00", title: "The shock.", img: "/img/gallery/aed-640.jpg", pos: "60% 72%", wo: "/img/ten/without-3.jpg", wpos: "45% 40%" },
  { t: 10, stamp: "10:00", title: "Ten minutes later.", img: "/img/gallery/aed-200.jpg", pos: "50% 60%", wo: "/img/ten/without-4.jpg", wpos: "38% 50%" },
];
const T = beats.map((b) => b.t);
const N = beats.length;

const fmt = (m: number) => {
  const whole = Math.floor(m + 1e-6);
  const sec = Math.round((m - whole) * 60);
  return `${whole}:${String(sec === 60 ? 0 : sec).padStart(2, "0")}`;
};
// AHA: survival falls 7–10% a minute with no CPR or AED; CPR plus a shock in 3–5 minutes reaches up to 75%.
const untrained = (t: number) => Math.max(0, Math.round(100 - 10 * t));
const trained = (t: number) => (t >= 3 ? 75 : Math.round(100 - (25 * t) / 3));

// 100 people; those past `alive` (in a scattered order) fade out.
const hash = (i: number) => { const x = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return x - Math.floor(x); };
const ORDER = Array.from({ length: 100 }, (_, i) => i).sort((a, b) => hash(a) - hash(b));
const RANK = ORDER.reduce<number[]>((r, v, i) => { r[v] = i; return r; }, []);
function Room({ alive }: { alive: number }) {
  return (
    <div className={s.room} aria-hidden="true">
      {Array.from({ length: 100 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 26" className={RANK[i] >= alive ? s.out : ""} style={{ transitionDelay: `${(RANK[i] % 10) * 25}ms` }}>
          <circle cx="10" cy="6" r="4.6" />
          <path d="M2.2 24.2v-3.4c0-4.6 3.5-8.1 7.8-8.1s7.8 3.5 7.8 8.1v3.4a1.2 1.2 0 0 1-1.2 1.2H3.4a1.2 1.2 0 0 1-1.2-1.2Z" />
        </svg>
      ))}
    </div>
  );
}

export function TenMinutes() {
  const wrap = useRef<HTMLDivElement>(null);
  const [u, setU] = useState(0); // 0..N along the scroll

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrap.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dist = el.offsetHeight - window.innerHeight;
        setU(dist > 0 ? Math.min(1, Math.max(0, -r.top / dist)) * N : 0);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  // Each beat owns an equal stretch of scroll: hold on its minute, then run the clock to the next.
  const k = Math.min(N - 1, Math.floor(u));
  const run = k < N - 1 ? Math.min(1, Math.max(0, (u - k - 0.45) / 0.55)) : 0;
  const t = k < N - 1 ? T[k] + (T[k + 1] - T[k]) * run : T[N - 1];
  const a = untrained(t), b = trained(t);
  const done = k === N - 1;

  const jump = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const dist = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + (dist * (i + 0.2)) / N, behavior: "smooth" });
  };

  return (
    <section id="ten" className={s.root} aria-labelledby="ten-h">
      <div ref={wrap} className={s.scroller} style={{ height: `${N * 80 + 20}vh` }}>
        <div className={`${s.pin} ${done ? s.final : ""}`}>
          {/* the same moment, two endings: left, nobody is trained; right, a team Think Health trained */}
          <div className={`${s.bg} ${s.without}`} aria-hidden="true">
            {beats.map((x, i) => (
              <Image key={x.wo} src={x.wo} alt="" fill sizes="50vw" className={i === k ? s.on : ""} style={{ objectPosition: x.wpos }} />
            ))}
          </div>
          <div className={`${s.bg} ${s.with}`} aria-hidden="true">
            {beats.map((x, i) => (
              <Image key={x.img} src={x.img} alt="" fill sizes="50vw" className={i === k ? s.on : ""} style={{ objectPosition: x.pos }} />
            ))}
          </div>
          <span className={s.seam} aria-hidden="true" />

          <div className={s.in}>
            <h2 id="ten-h" className={s.h2}>One collapse. Two endings.</h2>

            {done ? (
              <div className={s.fin}>
                <span className={s.finK}>Ten minutes later</span>
                <div className={s.duo}>
                  <div className={s.duoL}><b>0</b><span>of 100 survive</span><em>Not ready</em></div>
                  <div className={s.duoR}><b>75</b><span>of 100 survive</span><em>Ready with Think Health</em></div>
                </div>
                <p className={s.finH}>Same collapse. <span>A ready workplace made the difference.</span></p>
                <ul className={s.why}>
                  <li>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.4C.9 8 3.1 4.5 6.6 4.5c2.1 0 3.6 1.1 5.4 3 1.8-1.9 3.3-3 5.4-3 3.5 0 5.7 3.5 4.2 7.1C19.5 16.4 12 21 12 21Z" /><path d="M5.5 12h3l1.5-3 2.5 6 1.5-3h4.5" /></svg>
                    <b>People who know CPR</b><span>We train them at your site.</span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3" /><path d="M9 5V3.5h6V5M13 8.5l-3 4.5h4l-3 4.5" /></svg>
                    <b>An AED within reach</b><span>We supply and install it.</span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6Z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></svg>
                    <b>An AED that works</b><span>We keep it inspected and ready.</span>
                  </li>
                </ul>
                <div className={s.finActs}>
                  <a className={`btn ${s.finGo}`} href="/safety-packages">Make your workplace ready <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                  <a className={s.finAlt} href="/trainings">Train your team</a>
                </div>
              </div>
            ) : (
              <>
                <div className={s.clockBox} aria-hidden="true">
                  <span className={s.clock}>{fmt(t)}</span>
                  <span key={k} className={s.beat}>{beats[k].title}</span>
                </div>

                <div className={s.rooms}>
                  <div className={`${s.side} ${s.lost}`}>
                    <span className={s.tag}>Not ready</span>
                    <Room alive={a} />
                    <p className={s.count}><b>{a}</b><span>of 100 survive</span></p>
                  </div>
                  <div className={`${s.side} ${s.saved}`}>
                    <span className={s.tag}>Ready with Think Health</span>
                    <Room alive={b} />
                    <p className={s.count}><b>{b}</b><span>of 100 survive</span></p>
                  </div>
                </div>
              </>
            )}

            <div className={s.track}>
              <span className={s.bar}><i style={{ transform: `scaleX(${Math.min(1, u / (N - 1))})` }} /></span>
              {beats.map((x, i) => (
                <button key={x.stamp} type="button" className={`${s.tick} ${i <= k ? s.tickOn : ""}`} style={{ left: `${(i / (N - 1)) * 100}%` }} onClick={() => jump(i)} aria-label={`Jump to ${x.stamp}: ${x.title}`}>
                  <i />
                  <b>{x.stamp}</b>
                </button>
              ))}
            </div>

            <p className={s.src}>Survival figures: American Heart Association. Photos from Think Health training sessions.</p>
          </div>
        </div>
      </div>

      <p className="sr-only">
        Without CPR or an AED, survival falls about 10% with every minute, so after ten minutes almost no one survives. With CPR in the first minute and an AED shock within three, up to 75 of 100 people survive.
      </p>
    </section>
  );
}
