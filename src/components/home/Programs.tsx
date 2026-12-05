"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { programs } from "@/lib/programs";
import s from "./Programs.module.css";

// Real sessions, flying past as you scroll through the six programs.
const PHOTOS = [
  "aed-198", "cpr-456", "field-296", "site-13", "cpr-24", "scale-393", "aed-639", "field-572",
  "cpr-638", "site-04", "cpr-452", "field-301", "site-21", "cpr-641", "aed-200", "scale-205",
  "cpr-631", "site-05", "aed-466", "field-413", "cpr-26", "site-20", "cpr-633", "scale-628",
].map((n) => `/img/gallery/${n}.jpg`);

const N = programs.length;
// each program's own light: [tint, accent]
const HUE: [string, string][] = [["#d3ecfa", "#0086c4"], ["#d6f1e4", "#14946b"], ["#dde3fb", "#4a5fd9"], ["#fde6d2", "#e0782a"], ["#ebe1fb", "#7c4fd6"], ["#d4f1ee", "#11968b"]];
const INTRO = 0.1; // share of the scroll spent on the headline before program 01
const SPAN = 0.42; // how much of the scroll one photo takes to fly from far to past you

// Spread the photos round the tunnel wall with the golden angle, so none sit in the middle.
const CARDS = PHOTOS.map((src, i) => {
  const a = i * 137.5 * (Math.PI / 180);
  const rx = 30 + (i % 3) * 6; // vw from centre
  const ry = 26 + (i % 2) * 8; // vh from centre
  return {
    src,
    x: Math.cos(a) * rx,
    y: Math.sin(a) * ry,
    rot: (i % 2 ? -1 : 1) * (2 + (i % 4) * 1.5),
    start: -SPAN * 0.6 + (i / PHOTOS.length) * (1 + SPAN * 0.35),
  };
});

function Card({ c, p, px, py, k }: { c: (typeof CARDS)[number]; p: MotionValue<number>; px: MotionValue<number>; py: MotionValue<number>; k: number }) {
  const t = useTransform(p, [c.start, c.start + SPAN], [0, 1], { clamp: true });
  const z = useTransform(t, [0, 1], [-2400, 700]);
  // far-off photos stay hidden so the middle of the tunnel stays clear for the words
  const opacity = useTransform(t, [0.12, 0.3, 0.84, 0.97], [0, 1, 1, 0]);
  const transform = useTransform([z, px, py] as MotionValue<number>[], ([zz, mx, my]: number[]) =>
    `translate3d(calc(-50% + ${c.x}vw - ${mx * 30}px), calc(-50% + ${c.y}vh - ${my * 22}px), ${zz}px) rotate(${c.rot}deg)`,
  );
  return (
    <motion.figure className={s.card} style={{ transform, opacity, zIndex: k + 1 }}>
      <Image src={c.src} alt="" fill sizes="(max-width: 760px) 40vw, 280px" draggable={false} />
    </motion.figure>
  );
}

export default function Programs() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.0005 });
  const [cur, setCur] = useState(-1);

  // the program in view follows the scroll
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const k = v < INTRO ? -1 : Math.min(N - 1, Math.floor(((v - INTRO) / (1 - INTRO)) * N));
    setCur((c) => (c === k ? c : k));
  });

  // a slight camera drift with the pointer
  const mx = useMotionValue(0), my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 22 }), py = useSpring(my, { stiffness: 60, damping: 22 });
  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5); };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, [reduce, mx, my]);

  const headScale = useTransform(p, [0, INTRO], [1, 0.86]);
  const headOpacity = useTransform(p, [0, INTRO * 0.55, INTRO], [1, 1, 0]);
  const fill = useTransform(p, [INTRO, 1], ["0%", "100%"]);

  // jump to a program: scroll to the middle of its stretch
  const go = (k: number) => {
    const el = root.current;
    if (!el) return;
    const run = el.offsetHeight - innerHeight;
    const top = el.getBoundingClientRect().top + scrollY + run * (INTRO + ((k + 0.5) / N) * (1 - INTRO));
    scrollTo({ top, behavior: "smooth" });
  };

  if (reduce) {
    return (
      <section className={s.still} aria-labelledby="prog-h">
        <div className="wrap">
          <h2 id="prog-h" className={s.h2}>Trained for every <em>emergency.</em></h2>
          <ol className={s.stillList}>
            {programs.map((g, k) => (
              <li key={g.slug}><Link href={`/trainings#${g.slug}`}><b>0{k + 1}</b>{g.name}<span>{g.teaser}</span></Link></li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section ref={root} className={s.root} aria-labelledby="prog-h">
      <div className={s.stage}>
        <div className={s.space} aria-hidden="true">
          {CARDS.map((c, k) => <Card key={c.src} c={c} p={p} px={px} py={py} k={k} />)}
        </div>
        <span className={s.vignette} aria-hidden="true" />

        <motion.header className={s.intro} style={{ scale: headScale, opacity: headOpacity }}>
          <h2 id="prog-h" className={s.h2}>Trained for every <em>emergency.</em></h2>
          <p className={s.sub}>Six hands-on programs, run at your site.</p>
        </motion.header>

        <div className={s.center}>
          {programs.map((x, k) => {
            const on = k === cur;
            const word = x.word === "DEFENSE" ? "DEFENCE" : x.word;
            return (
              <article key={x.slug} className={`${s.chap} ${on ? s.on : ""}`} style={{ ["--tint" as string]: HUE[k][0], ["--acc" as string]: HUE[k][1] }} aria-hidden={!on} inert={!on}>
                <div className={s.copy}>
                  <p className={s.num} style={{ ["--k" as string]: 0 }}><b>0{k + 1}</b> / 0{N}{x.badge ? <em>Most booked</em> : null}</p>
                  <h3 className={s.name} style={{ ["--k" as string]: 1 }}>{x.name}</h3>
                  <p className={s.tease} style={{ ["--k" as string]: 2 }}>{x.tag}</p>
                  <ul className={s.learn}>
                    {x.learn.slice(0, 4).map((l, j) => (
                      <li key={l} style={{ ["--k" as string]: 3 + j }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                        {l}
                      </li>
                    ))}
                  </ul>
                  <div className={s.cta} style={{ ["--k" as string]: 7 }}>
                    <Link href="/trainings#book" className={s.more}>Book this training</Link>
                    <Link href={`/trainings#${x.slug}`} className={s.link}>
                      See the program
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
                    </Link>
                  </div>
                </div>
                <div className={s.art} aria-hidden="true">
                  <span className={s.word} style={{ ["--len" as string]: word.length }}>{word}</span>
                  <span className={s.disc} />
                  <Image src={x.img} alt="" width={700} height={800} sizes="(max-width: 760px) 70vw, 520px" className={`${s.cut} ${x.slug === "trauma-triage" ? s.framed : ""}`} />
                </div>
              </article>
            );
          })}
        </div>

        <nav className={s.rail} aria-label="Programs">
          <span className={s.track} aria-hidden="true"><motion.i style={{ width: fill }} /></span>
          <ol>
            {programs.map((x, k) => (
              <li key={x.slug}>
                <button type="button" className={k === cur ? s.on : ""} aria-current={k === cur ? "true" : undefined} onClick={() => go(k)}>
                  {x.short === "Self-Defense" ? "Self-Defence" : x.short}
                </button>
              </li>
            ))}
          </ol>
          <Link className={s.all} href="/trainings">All programs <span aria-hidden="true">→</span></Link>
        </nav>
      </div>
    </section>
  );
}
