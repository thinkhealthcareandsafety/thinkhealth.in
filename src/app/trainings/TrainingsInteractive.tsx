"use client";
import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState } from "react";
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
  const rail = useRef<HTMLDivElement>(null);
  const [ind, setInd] = useState({ x: 0, w: 0 });
  const [fade, setFade] = useState({ l: false, r: false });
  const sw = useRef<{ x: number; y: number } | null>(null);
  const user = useRef(false);

  // A manual choice stops the autoplay for good.
  const pick = (k: number) => {
    user.current = true;
    pause();
    go((k + programs.length) % programs.length);
  };
  const edges = () => {
    const r = rail.current;
    if (!r) return;
    setFade({ l: r.scrollLeft > 4, r: r.scrollLeft + r.clientWidth < r.scrollWidth - 4 });
  };
  // Slide the indicator under the active tab and bring that tab to the middle of the rail.
  useEffect(() => {
    const r = rail.current;
    if (!r) return;
    const place = () => {
      const t = r.querySelectorAll<HTMLElement>(".tab")[i];
      if (!t) return;
      setInd({ x: t.offsetLeft, w: t.offsetWidth });
      if (r.scrollWidth > r.clientWidth) r.scrollTo({ left: t.offsetLeft - (r.clientWidth - t.offsetWidth) / 2, behavior: "smooth" });
      edges();
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [i]);
  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? programs.length - 1 : null;
    if (k === null) return;
    e.preventDefault();
    const n = (k + programs.length) % programs.length;
    pick(n);
    rail.current?.querySelectorAll<HTMLElement>(".tab")[n]?.focus();
  };
  // Swipe the poster to move between programs.
  const swipeStart = (e: React.PointerEvent) => { if (e.pointerType !== "mouse") sw.current = { x: e.clientX, y: e.clientY }; };
  const swipeEnd = (e: React.PointerEvent) => {
    const s0 = sw.current;
    sw.current = null;
    if (!s0) return;
    const dx = e.clientX - s0.x, dy = e.clientY - s0.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) pick(i + (dx < 0 ? 1 : -1));
  };
  // Deep links from the menu (/trainings#first-aid) open that program.
  useEffect(() => {
    const fromHash = () => {
      const k = programs.findIndex((x) => `#${x.slug}` === window.location.hash);
      if (k < 0) return;
      pick(k);
      (document.activeElement as HTMLElement | null)?.blur();
      document.getElementById("programs")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <div className="tabs" onMouseEnter={pause} onMouseLeave={resume}>
        <div className="tabs-in" ref={rail} role="tablist" aria-label="Programs" onKeyDown={onKey} onScroll={edges}>
          <span className="tab-ind" aria-hidden="true" style={{ transform: `translateX(${ind.x}px)`, width: ind.w }}><i style={{ transform: `scaleX(${w / 100})` }} /></span>
          {programs.map((x, k) => (
            <button key={x.slug} id={x.slug} className={k === i ? "tab on" : "tab"} role="tab" aria-selected={k === i} tabIndex={k === i ? 0 : -1} onClick={() => pick(k)}>
              {x.short}
            </button>
          ))}
        </div>
        <span className={`tabs-fade l ${fade.l ? "on" : ""}`} aria-hidden="true" />
        <span className={`tabs-fade r ${fade.r ? "on" : ""}`} aria-hidden="true" />
      </div>
      <div className="poster" role="tabpanel" key={p.slug} onMouseEnter={pause} onMouseLeave={resume} onPointerDown={swipeStart} onPointerUp={swipeEnd}>
        <p className="word" aria-hidden="true" style={{ fontSize: fs[p.word] }}>{p.word}</p>
        <span className="shadow" />
        <Image className={`fig ${p.cover ? "cover" : ""} ${p.wide ? "wide" : ""}`} src={p.img} alt={`${p.name} at Think Health`} width={900} height={1000} priority={i === 0} />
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

/* ---------- the six programs, one chapter each ---------- */
const HUE: [string, string][] = [["#d3ecfa", "#0086c4"], ["#d6f1e4", "#14946b"], ["#dde3fb", "#4a5fd9"], ["#fde6d2", "#e0782a"], ["#ebe1fb", "#7c4fd6"], ["#d4f1ee", "#11968b"]];
const WA_NUM = "919356080806";

// Every program gets its own screen: our trainers in front of the program's name, and beside them
// what your team learns, what changes afterwards, and one tap to book. A pill bar follows you down.
export function ProgramChapters() {
  const { pick } = usePick();
  const [cur, setCur] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const els = refs.current.filter(Boolean) as HTMLElement[];
    const spy = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setCur(Number((e.target as HTMLElement).dataset.k));
    }, { rootMargin: "-45% 0px -45% 0px" });
    const show = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add("in"); show.unobserve(e.target); }
    }, { threshold: 0.22 });
    els.forEach((el) => { spy.observe(el); show.observe(el); });
    return () => { spy.disconnect(); show.disconnect(); };
  }, []);
  return (
    <>
      <div className="pc-list">
        {programs.map((p, k) => {
          const word = p.word === "DEFENSE" ? "DEFENCE" : p.word;
          return (
            <article
              key={p.slug}
              id={p.slug}
              data-k={k}
              ref={(el) => { refs.current[k] = el; }}
              className="pc"
              data-side={k % 2 ? "r" : "l"}
              style={{ ["--tint" as string]: HUE[k][0], ["--acc" as string]: HUE[k][1] }}
              aria-labelledby={`pc-${p.slug}`}
            >
              <div className="pc-art" aria-hidden="true">
                <span className="pc-word" style={{ ["--len" as string]: word.length }}>{word}</span>
                <Image className={`pc-cut ${p.slug === "trauma-triage" ? "fadeL" : ""}`} src={p.img} alt="" width={900} height={1000} sizes="(max-width: 960px) 90vw, 560px" />
              </div>
              <div className="pc-copy">
                <p className="pc-n"><b>0{k + 1}</b> / 0{programs.length}{p.badge && <em>{p.badge}</em>}</p>
                <h3 id={`pc-${p.slug}`}>{p.name}</h3>
                <p className="pc-tag">{p.tag}</p>
                <p className="pc-desc">{p.desc}</p>
                <ul className="pc-learn">
                  {p.learn.map((l) => (
                    <li key={l}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>{l}</li>
                  ))}
                </ul>
                <p className="pc-out"><span>The result</span>{p.outcome}</p>
                <div className="pc-cta">
                  <a className="btn" href="#book" onClick={() => pick(p.slug)}>Book this training <Arrow /></a>
                  <a className="pc-wa" href={`https://wa.me/${WA_NUM}?text=${encodeURIComponent(`Hi, I'd like to know more about ${p.name}.`)}`} target="_blank" rel="noopener">Ask on WhatsApp</a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <nav className="pc-nav" aria-label="Jump to a program">
        <ol>
          {programs.map((p, k) => (
            <li key={p.slug}><a href={`#${p.slug}`} className={k === cur ? "on" : ""} aria-current={k === cur ? "true" : undefined}>{p.short === "Self-Defense" ? "Self-Defence" : p.short}</a></li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/* ---------- why train with us ---------- */
const reasons = [
  { t: "Certified by the American Heart Association", p: "Every course follows the latest AHA guidelines and is taught by certified instructors. Your people get a recognised certificate, not just attendance.", img: "/img/gallery/cpr-24.jpg", pos: "55% 55%", alt: "An AHA-certified trainee giving chest compressions on a manikin", big: "AHA", bigL: "certified courses", where: "Hands-on CPR session" },
  { t: "Hands-on, not slides", p: "Feedback manikins, real AED trainers and CPR mats in every session. Everyone practises until the skills feel natural.", img: "/img/gallery/site-06.jpg", pos: "50% 55%", alt: "Hotel staff run a hands-on emergency drill in a hotel banquet hall", big: "75,000+", bigL: "people trained hands-on", where: "Hotel emergency drill" },
  { t: "Anywhere your people are", p: "Hotel ballrooms, plant floors, airports and remote field sites, across India, Nepal, Sri Lanka and the Maldives.", img: "/img/gallery/scale-424.jpg", pos: "50% 45%", alt: "Training in a chandelier-lit hotel ballroom", big: "250+", bigL: "organisations trained on site", where: "Hotel ballroom" },
  { t: "Support after the session", p: "E-learning refreshers and on-site audits keep your team ready long after the session ends. Our trainees rate us 5.0 on Google.", img: "/img/gallery/scale-469.jpg", pos: "50% 50%", alt: "Refresher session in a palace hotel hall", big: "5.0", bigL: "on Google from 945 reviews", where: "Palace hotel session" },
  { t: "Every AED, always ready", p: "Every AED we supply can be tracked on AEDSmartx, with alerts before pads or batteries lapse.", img: "/img/gallery/aed-468.jpg", pos: "50% 50%", alt: "A connected AED being checked on a laptop", big: "10,000+", bigL: "AEDs supplied across India", where: "AED training" },
  { t: "One partner for everything", p: "Training, genuine AEDs from BuyAEDIndia and readiness software. One team, one point of contact, since 2011.", img: "/img/gallery/teams-88.jpg", pos: "50% 50%", alt: "Hotel staff trained by Think Health around an AED and CPR manikin", big: "2011", bigL: "one partner since", where: "Hotel team, trained and equipped" },
];

const WHY_STEP = 6500;

// One cinematic screen: the photo is the backdrop, the reason sits on it, six tabs run along the bottom.
export function WhyTrain() {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [hold, setHold] = useState(false);
  const tabs = useRef<HTMLOListElement>(null);
  const go = (k: number) => { if (k === i) return; setPrev(i); setI(k); };
  // keep the active tab in view on phones without moving the page
  useEffect(() => {
    const ol = tabs.current, li = ol?.children[i] as HTMLElement | undefined;
    if (ol && li && ol.scrollWidth > ol.clientWidth) ol.scrollTo({ left: li.offsetLeft - 24, behavior: "smooth" });
  }, [i]);
  const layer = (k: number, out: boolean) => {
    const r = reasons[k];
    return (
      <div key={k} className={`wy-now ${out ? "out" : ""}`} aria-hidden={out || undefined} onAnimationEnd={out ? (e) => { if (e.target === e.currentTarget) setPrev(null); } : undefined}>
        <b className="wy-big">{r.big}</b>
        <div>
          <h3>{r.t}</h3>
          <p>{r.p}</p>
        </div>
      </div>
    );
  };
  return (
    <div className={`wy ${hold ? "paused" : ""}`} style={{ ["--dur" as string]: `${WHY_STEP}ms` }} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="wy-bg" aria-hidden="true">
        {reasons.map((x, k) => (
          <div key={x.t} className={`wy-img ${k === i ? "on" : ""}`}>
            <Image src={x.img} alt="" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: (x as { pos?: string }).pos }} />
          </div>
        ))}
      </div>

      <div className="wy-in">
        <div className="wy-top">
          <h2 id="why-h">Why teams train with us.</h2>
          <a className="btn" href="#book">Book a training <Arrow /></a>
        </div>

        <div className="wy-stage" aria-live="polite">
          {prev !== null && prev !== i && layer(prev, true)}
          {layer(i, false)}
        </div>

        <div className="wy-foot">
          <span className="wy-where"><i /><span key={reasons[i].where}>{reasons[i].where}</span></span>
          <ol ref={tabs} className="wy-tabs" role="tablist" aria-label="Reasons">
            {reasons.map((x, k) => (
              <li key={x.t}>
                <button type="button" role="tab" aria-selected={k === i} className={k === i ? "on" : k < i ? "past" : ""} onClick={() => go(k)}>
                  <span className="wy-bar">
                    <i key={k === i ? `a${i}` : "x"} onAnimationEnd={k === i ? () => go((i + 1) % reasons.length) : undefined} />
                  </span>
                  <b>{x.big}</b>
                  <span>{x.t}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

// One answer open at a time; the open one slides down smoothly.
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ol className="fq-l">
      {items.map((f, k) => (
        <li key={f.q} className={open === k ? "on" : ""}>
          <h3>
            <button type="button" aria-expanded={open === k} aria-controls={`fq-${k}`} onClick={() => setOpen(open === k ? -1 : k)}>
              <em>{String(k + 1).padStart(2, "0")}</em>
              <span>{f.q}</span>
              <i aria-hidden="true" />
            </button>
          </h3>
          <div id={`fq-${k}`} className="fq-a" role="region"><div><p>{f.a}</p></div></div>
        </li>
      ))}
    </ol>
  );
}

export function BookingForm() {
  const { picked, setPicked } = usePick();
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [size, setSize] = useState("Up to 25");
  const [errs, setErrs] = useState<Record<string, string>>({});
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("company_website")) return;
    const v = (k: string) => String(fd.get(k) || "").trim();
    const next: Record<string, string> = {};
    if (!v("name")) next.name = "Please add your name.";
    if (!v("company")) next.company = "Please add your company.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) next.email = "Please add a valid work email.";
    setErrs(next);
    if (Object.keys(next).length) {
      (e.currentTarget.querySelector(`[name="${Object.keys(next)[0]}"]`) as HTMLElement | null)?.focus();
      return;
    }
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
    <form onSubmit={submit} aria-label="Training enquiry" noValidate>
      <fieldset className="f full pk">
        <legend className="lbl">What should we train your team in?</legend>
        <div className="tiles">
          {programs.map((p) => {
            const on = picked.includes(p.slug);
            return (
              <button key={p.slug} type="button" className={on ? "tile on" : "tile"} aria-pressed={on} onClick={() => setPicked(on ? picked.filter((x) => x !== p.slug) : [...picked, p.slug])}>
                <span className="tile-i" aria-hidden="true"><Image src={p.img} alt="" width={80} height={92} /></span>
                <span className="tile-t">{p.short === "Self-Defense" ? "Self-Defence" : p.short}</span>
                <span className="tile-c" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="f"><label htmlFor="bk-n">Full name</label><input id="bk-n" name="name" aria-invalid={!!errs.name} aria-describedby={errs.name ? "bk-n-e" : undefined} onInput={() => errs.name && setErrs({ ...errs, name: "" })} placeholder="Priya Sharma" autoComplete="name" />{errs.name && <span className="err" id="bk-n-e">{errs.name}</span>}</div>
      <div className="f"><label htmlFor="bk-c">Company</label><input id="bk-c" name="company" aria-invalid={!!errs.company} aria-describedby={errs.company ? "bk-c-e" : undefined} onInput={() => errs.company && setErrs({ ...errs, company: "" })} placeholder="Company name" autoComplete="organization" />{errs.company && <span className="err" id="bk-c-e">{errs.company}</span>}</div>
      <div className="f"><label htmlFor="bk-e">Work email</label><input id="bk-e" name="email" aria-invalid={!!errs.email} aria-describedby={errs.email ? "bk-e-e" : undefined} onInput={() => errs.email && setErrs({ ...errs, email: "" })} type="email" placeholder="you@company.com" autoComplete="email" />{errs.email && <span className="err" id="bk-e-e">{errs.email}</span>}</div>
      <div className="f"><label htmlFor="bk-p">Phone</label><input id="bk-p" name="phone" type="tel" placeholder="+91" autoComplete="tel" /></div>
      <div className="f"><span className="lbl" id="bk-s">Team size</span><div className="seg" role="radiogroup" aria-labelledby="bk-s">{["Up to 25", "25 to 100", "100 to 500", "500+"].map((o) => <button key={o} type="button" role="radio" aria-checked={size === o} className={size === o ? "on" : ""} onClick={() => setSize(o)}>{o.replace("Up to ", "≤ ").replace(" to ", "–")}</button>)}</div><input type="hidden" name="size" value={size} /></div>
      <div className="f"><label htmlFor="bk-l">City</label><input id="bk-l" name="city" placeholder="Pune" /></div>
      <div className="f full"><label htmlFor="bk-m">Anything else? (optional)</label><textarea id="bk-m" name="message" placeholder="Preferred dates, number of sites, languages..." /></div>
      <input name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999 }} />
      {status === "ok" && <div className="done">Thanks! Our team will get in touch shortly.</div>}
      {status === "err" && <div className="done" style={{ background: "#FDECEC", color: "#B42318" }}>Something went wrong. Please call +91 80077 00006.</div>}
      <div className="sub"><small><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>We only use this to plan your training. We usually reply within a working day.</small><button className="btn" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send enquiry"} <Arrow /></button></div>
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
