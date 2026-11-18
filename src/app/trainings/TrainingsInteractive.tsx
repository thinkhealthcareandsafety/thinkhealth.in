"use client";
import Image from "next/image";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { programs } from "@/lib/programs";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

/* ---------- shared timer hook: auto-advance with pause ---------- */
function useAuto(count: number, dur: number) {
  const [i, setI] = useState(0);
  const [w, setW] = useState(0);
  const hold = useRef(false);
  const acc = useRef(0);
  const cur = useRef(0);
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      if (!hold.current) acc.current += dt;
      if (acc.current >= dur) {
        acc.current = 0;
        cur.current = (cur.current + 1) % count;
        setI(cur.current);
      }
      const nw = Math.floor((acc.current / dur) * 100);
      setW((p) => (p === nw ? p : nw));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [count, dur]);
  const go = (k: number) => {
    cur.current = k;
    acc.current = 0;
    setI(k);
  };
  return { i, w, go, pause: () => (hold.current = true), resume: () => (hold.current = false) };
}

/* ---------- cardiac-arrest clock ---------- */
function buildEcg() {
  let d = "M0 100";
  for (let x = 0; x < 1000; x += 50) {
    const a = Math.max(0, 1 - (x + 25) / 1000);
    const s = (v: number) => (100 - v * a).toFixed(1);
    d += ` L${x + 8} 100 Q${x + 12} ${s(10)} ${x + 16} 100 L${x + 20} 100 L${x + 22} ${s(-14)} L${x + 25} ${s(86)} L${x + 28} ${s(-34)} L${x + 31} 100 L${x + 36} 100 Q${x + 41} ${s(18)} ${x + 46} 100 L${x + 50} 100`;
  }
  return d;
}

export function Clock() {
  const ecg = useMemo(buildEcg, []);
  const [t, setT] = useState(0);
  const t0 = useRef(0);
  const started = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const tick = (now: number) => {
      if (started.current) setT(((now - t0.current) / 1000) % 14);
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        t0.current = performance.now();
      }
    }, { threshold: 0.35 });
    if (box.current) io.observe(box.current);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);
  const min = Math.min(10, Math.max(0, t - 1));
  const whole = Math.floor(min);
  const sec = Math.floor((min - whole) * 60);
  const pct = Math.max(0, 100 - whole * 10);
  const tone = pct >= 70 ? "#6CCBFF" : pct >= 40 ? "#FFB020" : "#E5484D";
  const tglow = pct >= 70 ? "rgba(108,203,255,.22)" : pct >= 40 ? "rgba(255,176,32,.22)" : "rgba(229,72,77,.3)";
  const label = pct >= 70 ? "CRITICAL" : pct >= 40 ? "FADING" : pct > 0 ? "SEVERE" : "FLATLINE";
  const prog = min * 10;
  return (
    <>
      <div ref={box} className="mon" style={{ ["--tone" as string]: tone, ["--tglow" as string]: tglow }} aria-hidden="true">
        <div className="mon-top">
          <div><small><span className="live"><i />{label}</span>Minutes without CPR</small><span className="big">{String(whole).padStart(2, "0")}:{String(sec).padStart(2, "0")}</span></div>
          <div className="pct"><small style={{ justifyContent: "flex-end" }}>Chance of survival</small><span className="big">{pct}%</span></div>
        </div>
        <div className="trace">
          <svg viewBox="0 0 1000 200" preserveAspectRatio="none"><path className="ghost" d={ecg} /></svg>
          <div className="live-wrap" style={{ width: `${prog}%`, ["--tw" as string]: `${min > 0 ? 1000 / min : 100000}%` }}>
            <svg viewBox="0 0 1000 200" preserveAspectRatio="none"><path className="ln" d={ecg} /></svg>
          </div>
          <span className="head" style={{ left: `${prog}%` }} />
          {min >= 10 && <span className="flat">NO CPR. NO PULSE.</span>}
        </div>
        <div className="ticks">{Array.from({ length: 11 }, (_, k) => <span key={k} className={k <= whole ? "on" : ""}>{k} min</span>)}</div>
      </div>
      <div className="clk-ft">
        <p>Ambulances can&apos;t beat this clock. <span className="ok">Trained colleagues can.</span><span className="note">Illustrative: about 10% of survival lost for every minute without CPR.</span></p>
        <div className="acts">
          <button className="replay" type="button" onClick={() => { t0.current = performance.now(); started.current = true; setT(0); }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>Replay
          </button>
          <a className="btn" href="#book">Train your team <Arrow /></a>
        </div>
      </div>
    </>
  );
}

/* ---------- program posters ---------- */
const fs: Record<string, string> = {
  CPR: "clamp(200px,24vw,340px)",
  "FIRST AID": "clamp(120px,15.5vw,228px)",
  TRIAGE: "clamp(140px,19vw,280px)",
  FIRE: "clamp(190px,23vw,330px)",
  DEFENSE: "clamp(130px,17vw,252px)",
  HEALTH: "clamp(140px,18.5vw,272px)",
};

export function ProgramPosters() {
  const { pick: onPick } = usePick();
  const { i, w, go, pause, resume } = useAuto(programs.length, 5500);
  const p = programs[i];
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Programs" onMouseEnter={pause} onMouseLeave={resume}>
        {programs.map((x, k) => (
          <button key={x.slug} id={x.slug} className={k === i ? "tab on" : "tab"} role="tab" aria-selected={k === i} onClick={() => go(k)}>
            <span className="tb" style={{ width: `${k === i ? w : 0}%` }} />
            <span className="tx">{x.short}</span>
          </button>
        ))}
      </div>
      <div className="poster" role="tabpanel" key={p.slug} onMouseEnter={pause} onMouseLeave={resume}>
        <p className="word" aria-hidden="true" style={{ fontSize: fs[p.word] }}>{p.word}</p>
        <span className="shadow" />
        <Image className={`fig ${p.cover ? "cover" : ""}`} src={p.img} alt={`${p.name} at Think Health`} width={900} height={1000} priority={i === 0} />
        <div className="side-l">
          {p.badge && <span className="badge">{p.badge}</span>}
          <span className="tagl">{p.tag}</span>
          <h3>{p.name}</h3>
          <p>{p.desc}</p>
        </div>
        <div className="side-r">
          <ul>{p.learn.map((l) => <li key={l}>{l}</li>)}</ul>
          <a className="btn" href="#book" onClick={() => onPick(p.slug)}>Book {p.short} <Arrow /></a>
        </div>
      </div>
    </>
  );
}

/* ---------- why train with us ---------- */
const reasons = [
  { t: "Certified by the American Heart Association", p: "Every course follows the latest AHA guidelines and is taught by certified instructors. Your people get a recognised certificate, not just attendance.", img: "/img/gallery/cpr-456.jpg", alt: "Participants practising CPR side by side", big: "AHA", bigL: "certified courses", where: "Paccar" },
  { t: "Hands-on, not slides", p: "Feedback manikins, real AED trainers and CPR mats in every session. Everyone practises until it feels natural.", img: "/img/gallery/aed-466.jpg", alt: "Learning to use an AED trainer", big: "100%", bigL: "hands-on practice", where: "ZOLL AED training" },
  { t: "Anywhere your people are", p: "Hotel ballrooms, plant floors, airports and remote field sites. We train on site, across India and South Asia.", img: "/img/gallery/field-301.jpg", alt: "Security forces after trauma training in Balaghat", big: "200+", bigL: "organisations trained on site", where: "Balaghat, Madhya Pradesh" },
  { t: "Skills that last all year", p: "LMS refreshers, micro-learning and field audits keep your team ready long after the class ends.", img: "/img/gallery/scale-444.jpg", alt: "A plant-wide refresher session", big: "LMS", bigL: "refreshers between sessions", where: "Paccar" },
  { t: "Every AED, always ready", p: "AEDSmartx tracks every device, inspection and expiry across your sites, with alerts before anything lapses.", img: "/img/products/aedsmartx-dashboard.png", alt: "AEDSmartx dashboard", shot: true, big: "Live", bigL: "AED tracking with AEDSmartx", where: "AEDSmartx" },
  { t: "One partner for everything", p: "Training, original AEDs from BuyAEDIndia, and compliance software. One team, one point of contact.", img: "/img/gallery/scale-432.jpg", alt: "Security leaders at the PSP-ASIS Connect Conclave", big: "1", bigL: "partner to train, equip and manage", where: "PSP–ASIS Connect Conclave" },
];

export function WhyTrain() {
  const { i, w, go, pause, resume } = useAuto(reasons.length, 6000);
  const v = reasons[i];
  return (
    <div className="why-b" onMouseEnter={pause} onMouseLeave={resume}>
      <ul className="rs" role="tablist" aria-label="Reasons">
        {reasons.map((r, k) => (
          <li key={r.t} className={k === i ? "rz on" : "rz"}>
            <button type="button" role="tab" aria-selected={k === i} onClick={() => go(k)}>{r.t}</button>
            <p>{r.p}</p>
            <span className="bar2" style={{ width: `${k === i ? w : 0}%` }} />
          </li>
        ))}
      </ul>
      <div className={`vis2 ${v.shot ? "shot" : ""}`} key={i}>
        {v.shot ? (
          <div className="fr"><i><b /><b /><b /></i><Image src={v.img} alt={v.alt} width={1280} height={760} style={{ width: "100%", height: "auto" }} /></div>
        ) : (
          <Image className="ph" src={v.img} alt={v.alt} fill sizes="(max-width: 960px) 100vw, 60vw" />
        )}
        <div className="proof2"><div><b>{v.big}</b><span>{v.bigL}</span></div><small>{v.where}</small></div>
      </div>
    </div>
  );
}

/* ---------- booking form ---------- */
export function BookingForm() {
  const { picked, setPicked } = usePick();
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("company_website")) return;
    setStatus("sending");
    const r = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: fd.get("name"), organization: fd.get("company"), email: fd.get("email"), phone: fd.get("phone"),
        address: fd.get("city"), message: `Team size: ${fd.get("size")}. ${fd.get("message") || ""}`,
        needs: programs.filter((p) => picked.includes(p.slug)).map((p) => p.name), page: "/trainings",
      }),
    }).catch(() => null);
    setStatus(r && r.ok ? "ok" : "err");
  }
  return (
    <form onSubmit={submit} aria-label="Training enquiry">
      <div className="f full"><span className="lbl">Programs you&apos;re interested in</span><div className="chips">
        {programs.map((p) => {
          const on = picked.includes(p.slug);
          return <button key={p.slug} type="button" className={on ? "chip on" : "chip"} aria-pressed={on} onClick={() => setPicked(on ? picked.filter((x) => x !== p.slug) : [...picked, p.slug])}>{p.short}</button>;
        })}
      </div></div>
      <div className="f"><label htmlFor="bk-n">Full name</label><input id="bk-n" name="name" required placeholder="Priya Sharma" autoComplete="name" /></div>
      <div className="f"><label htmlFor="bk-c">Company</label><input id="bk-c" name="company" required placeholder="Company name" autoComplete="organization" /></div>
      <div className="f"><label htmlFor="bk-e">Work email</label><input id="bk-e" name="email" type="email" required placeholder="you@company.com" autoComplete="email" /></div>
      <div className="f"><label htmlFor="bk-p">Phone</label><input id="bk-p" name="phone" type="tel" placeholder="+91" autoComplete="tel" /></div>
      <div className="f"><label htmlFor="bk-s">Team size</label><select id="bk-s" name="size"><option>Up to 25</option><option>25 to 100</option><option>100 to 500</option><option>500+</option></select></div>
      <div className="f"><label htmlFor="bk-l">City</label><input id="bk-l" name="city" placeholder="Pune" /></div>
      <div className="f full"><label htmlFor="bk-m">Anything else? (optional)</label><textarea id="bk-m" name="message" placeholder="Preferred dates, number of sites, languages..." /></div>
      <input name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999 }} />
      {status === "ok" && <div className="done">Thanks! Our team will get in touch shortly.</div>}
      {status === "err" && <div className="done" style={{ background: "#FDECEC", color: "#B42318" }}>Something went wrong. Please call +91 80077 00006.</div>}
      <div className="sub"><small>We only use this to plan your training.</small><button className="btn" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send enquiry"} <Arrow /></button></div>
    </form>
  );
}

/* ---------- wiring: posters can pre-select a program in the form ---------- */
type PickApi = { picked: string[]; setPicked: (p: string[]) => void; pick: (s: string) => void };
const PickCtx = createContext<PickApi | null>(null);
export function PickProvider({ children }: { children: React.ReactNode }) {
  const [picked, setPicked] = useState<string[]>(["cpr-aed"]);
  const pick = (s: string) => setPicked((p) => (p.includes(s) ? p : [...p, s]));
  return <PickCtx.Provider value={{ picked, setPicked, pick }}>{children}</PickCtx.Provider>;
}
const usePick = () => useContext(PickCtx)!;
