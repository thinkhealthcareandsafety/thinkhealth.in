"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import s from "./Hero.module.css";

const DUR = 6000;
const labels = ["CPR & AED Training", "AEDs", "Fire Safety", "Emergency Kits", "AEDSmartx"];

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

// Reserves the final number's width so the count-up never reflows the line.
const Num = ({ v, end }: { v: string; end: string }) => (
  <strong className={s.cnt}><span className={s.ghost} aria-hidden="true">{end}</span><span className={s.live}>{v}</span></strong>
);

function useCountUp(active: boolean, target: number) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0 - 400) / 1900));
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);
  return v;
}

const Star = () => (<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" /></svg>);
const Ext = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>);

// Credentials a buyer checks first, set as one quiet row under the actions.
function Proof() {
  return (
    <ul className={s.proof} aria-label="Credentials">
      <li><span className={s.aha}><Image src="/img/certs/aha.png" alt="" width={46} height={25} /></span><span><b>AHA</b> Authorized Training Center</span></li>
      <li><a href="/customer-reviews"><span className={s.stars}><Star /><Star /><Star /><Star /><Star /></span><span><b>{site.google.rating}</b> from {site.google.reviews} Google reviews</span></a></li>
      <li><span><b>ISO 9001:2015</b> certified</span></li>
    </ul>
  );
}

type CopyProps = { on: boolean; style: React.CSSProperties; l1: string; l2: string; l3?: string; sub: React.ReactNode; cta: string; ctaHref: string; link?: string; linkHref?: string; h1?: boolean; proof?: boolean };
function Copy({ on, style, l1, l2, l3, sub, cta, ctaHref, link, linkHref, h1, proof }: CopyProps) {
  const H = h1 ? "h1" : "h2";
  return (
    <div className={`${s.in} ${s.ease}`} style={style}>
      <div className={`${s.copy} ${on ? s.on : ""}`}>
        <H className={s.h1}>
          <span className={s.line}><span>{l1}</span></span>
          <span className={s.line}><span className={l3 ? undefined : s.dim}>{l2}</span></span>
          {l3 && <span className={s.line}><span className={s.dim}>{l3}</span></span>}
        </H>
        <p className={s.sub}>{sub}</p>
        <div className={s.ctas}>
          {ctaHref.startsWith("http") ? (
            <a className={s.btn} href={ctaHref} target="_blank" rel="noopener">{cta}<Ext /></a>
          ) : (
            <Link className={s.btn} href={ctaHref}>{cta}<Arrow /></Link>
          )}
          {link && linkHref && <Link className={s.link} href={linkHref}>{link}<Arrow /></Link>}
        </div>
        {proof && <Proof />}
      </div>
    </div>
  );
}

export default function Hero() {
  const [i, setI] = useState(0);
  const [t, setT] = useState(0);
  const [hover, setHover] = useState(false);
  const [paused, setPaused] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback((n: number) => {
    const k = (n + 5) % 5;
    setI(k);
    setT(0);
    if (k === 0 && video.current) {
      video.current.currentTime = 0;
      video.current.play().catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (hover || paused) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      setT((prev) => {
        const nt = prev + dt / DUR;
        if (nt >= 1) {
          setI((x) => (x + 1) % 5);
          return 0;
        }
        return nt;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hover, paused]);

  const trained = useCountUp(i === 0, 75000);
  const orgs = useCountUp(i === 0, 250);

  const slide = (k: number) => {
    const d = k - i;
    return { on: d === 0, style: { transform: `translateX(${d * 100}%)` }, bg: { transform: `translateX(${d * -42}%)` }, tx: { transform: `translateX(${d * 18}%)` } };
  };

  return (
    <section
      className={s.root}
      aria-roledescription="carousel"
      aria-label="Think Health: training, AEDs, fire safety, emergency kits and AEDSmartx"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1);
      }}
    >
      <div className={s.glow} />
      <div className={s.vignette} />

      {/* 01 Training */}
      <div className={`${s.slide} ${s.ease}`} style={slide(0).style} role="group" aria-roledescription="slide" aria-label="1 of 5" aria-hidden={!slide(0).on}>
        <div className={`${s.layer} ${s.ease}`} style={slide(0).bg}>
          <video ref={video} className={s.media} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" poster="/img/about/about-hero-cpr.jpg" style={{ objectPosition: "62% 50%" }}>
            <source src="/media/hero-cpr-720.mp4" type="video/mp4" media="(max-width: 900px)" />
            <source src="/media/hero-cpr-1080.mp4" type="video/mp4" />
          </video>
          <div className={s.shadeVideo} />
        </div>
        <Copy on={slide(0).on} style={slide(0).tx} h1 link="Explore programs" linkHref="/trainings" l1={"India's #1 CPR & AED"} l2="training partner." cta="Book a training" ctaHref="/trainings#book"
          sub={<>Hands-on CPR, AED and first-aid training at your workplace. <Num v={`${trained.toLocaleString("en-IN")}+`} end="75,000+" /> people trained across <Num v={`${orgs}+`} end="250+" /> organisations since 2011.</>} />
      </div>

      {/* 02 AEDs */}
      <div className={`${s.slide} ${s.ease}`} style={slide(1).style} role="group" aria-roledescription="slide" aria-label="2 of 5" aria-hidden={!slide(1).on}>
        <div className={`${s.stage} ${s.ease}`} style={slide(1).bg}>
          <div className={s.spot} />
          <div className={s.floor} />
          <Image className={`${s.p} ${s.f2}`} src="/img/products/aed-philips.png" alt="Philips HeartStart AED" width={400} height={400} style={{ left: 0, bottom: "12%", height: "42%", width: "auto" }} />
          <Image className={`${s.p} ${s.f2}`} src="/img/products/aed-zoll.png" alt="ZOLL AED Plus" width={400} height={400} style={{ right: 0, bottom: "11%", height: "37%", width: "auto" }} />
          <Image className={`${s.p} ${s.f1}`} src="/img/products/aed-cardiac-science.png" alt="Cardiac Science Powerheart G5 AED" width={500} height={500} style={{ left: "50%", translate: "-50% 0", bottom: "8%", height: "66%", width: "auto", zIndex: 2 }} />
        </div>
        <Copy on={slide(1).on} style={slide(1).tx} l1="Genuine AEDs," l2="ready to deploy." cta="Shop on BuyAEDIndia" ctaHref="https://www.buyaedindia.com" link="Get a bulk quote" linkHref="/contact-us"
          sub="Philips, ZOLL, Cardiac Science and more, with cabinets, pads and batteries. 100% genuine and fully compliant." />
      </div>

      {/* 03 Fire */}
      <div className={`${s.slide} ${s.ease}`} style={slide(2).style} role="group" aria-roledescription="slide" aria-label="3 of 5" aria-hidden={!slide(2).on}>
        <div className={`${s.layer} ${s.ease}`} style={slide(2).bg}>
          <Image className={s.media} src="/img/home/hero-fire-v2.jpg" alt="FIREBOSS fire extinguisher, Bridgehill fire blanket and EV fire blanket" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "72% 100%" }} />
          <div className={s.shade} />
        </div>
        <Copy on={slide(2).on} style={slide(2).tx} l1="Fire safety," l2="fully covered." cta="Get a fire safety quote" ctaHref="/contact-us" link="Fire training" linkHref="/trainings#fire-safety"
          sub="Fire extinguishers, fire blankets and EV fire blankets for your premises, plus hands-on drills so your teams act in seconds." />
      </div>

      {/* 04 Kits */}
      <div className={`${s.slide} ${s.ease}`} style={slide(3).style} role="group" aria-roledescription="slide" aria-label="4 of 5" aria-hidden={!slide(3).on}>
        <div className={`${s.layer} ${s.ease}`} style={slide(3).bg}>
          <Image className={s.media} src="/img/home/hero-kits-v2.jpg" alt="Think Health blue trauma bag and red trauma kit" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "72% 100%" }} />
          <div className={s.shade} />
        </div>
        <Copy on={slide(3).on} style={slide(3).tx} l1="Kits for" l2="every emergency." cta="Shop on BuyAEDIndia" ctaHref="https://www.buyaedindia.com" link="Build a custom kit" linkHref="/safety-packages"
          sub="Trauma bags, fast-response kits and CPR manikins from one of India's largest suppliers of first-aid kits." />
      </div>

      {/* 05 AEDSmartx */}
      <div className={`${s.slide} ${s.ease}`} style={slide(4).style} role="group" aria-roledescription="slide" aria-label="5 of 5" aria-hidden={!slide(4).on}>
        <div className={`${s.layer} ${s.ease}`} style={slide(4).bg}>
          <Image className={s.media} src="/img/home/hero-bg.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "75% 50%", filter: "brightness(.5) blur(3px)" }} />
          <div className={s.shade} />
          <div className={s.dash}>
            <div className={s.chrome}><i /><i /><i /><span>aedsmartx.com</span></div>
            <Image src="/img/products/aedsmartx-dashboard.png" alt="AEDSmartx dashboard showing AEDs, inspections and expiring devices" width={1919} height={946} style={{ width: "100%", height: "auto" }} />
          </div>
        </div>
        <Copy on={slide(4).on} style={slide(4).tx} l1="Every AED," l2="always ready." cta="Book a demo" ctaHref="/contact-us" link="Explore our software" linkHref="/solutions"
          sub="Smart AED tracking and compliance software, built in India. Inspections, expiries and every site in one dashboard." />
      </div>

      {/* Rail: labelled tabs, one live progress line, one pause control */}
      <div className={s.rail} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <div className={s.railIn}>
          <div role="tablist" aria-label="Choose a slide" className={s.tabs}>
            {labels.map((l, k) => (
              <button key={l} className={`${s.tab} ${k === i ? s.tabOn : ""}`} role="tab" aria-selected={k === i} aria-label={l} onClick={() => go(k)}>
                <span className={s.track}><span style={{ transform: `scaleX(${k === i ? t : 0})` }} /></span>
                <span className={s.tl}><em>0{k + 1}</em>{l}</span>
              </button>
            ))}
          </div>
          <button className={s.pp} aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused(!paused)}>
            <svg className={s.ring} viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" /><circle cx="20" cy="20" r="18" style={{ strokeDashoffset: 113.1 * (1 - (paused ? 0 : t)) }} /></svg>
            {paused ? (
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5-13-7.5Z" /></svg>
            ) : (
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4" height="15" rx="1" /><rect x="14" y="4.5" width="4" height="15" rx="1" /></svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
