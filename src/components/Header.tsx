"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { programs } from "@/lib/programs";
import s from "./Header.module.css";
import Finder, { type FindItem } from "./Finder";

// Pages whose top is light, so the bar starts solid ivory instead of clear over a dark hero.
const LIGHT_PAGES = ["/safety-packages", "/cpr-training", "/contact-us", "/privacy-policy", "/returns-and-refunds", "/terms-of-services"];

type Pv = { kind: "cut" | "photo" | "shot"; img: string; tint?: string; pos?: string };
type Item = { label: string; d: string; href: string; ext?: boolean; tag?: string; pt: string; pv: Pv };
type Aside = { label: string; href: string; ext?: boolean };
type Menu = { id: string; label: string; root: string[]; h: string; all: Aside; aside: Aside[]; items: Item[] };

const TINT = ["#d3ecfa", "#d6f1e4", "#dde3fb", "#fde6d2", "#ebe1fb", "#d4f1ee"];
const WA = "https://wa.me/919356080806";

const menus: Menu[] = [
  {
    id: "train",
    label: "Training",
    root: ["/trainings", "/cpr-training"],
    h: "Six hands-on programs, run at your site.",
    all: { label: "All programs", href: "/trainings" },
    aside: [
      { label: "Book a training", href: "/trainings#book" },
      { label: "CPR training in Pune", href: "/cpr-training" },
      { label: "Safety packages", href: "/safety-packages" },
    ],
    items: programs.map((p, k) => ({
      label: p.name,
      d: p.teaser,
      href: `/trainings#${p.slug}`,
      tag: p.slug === "cpr-aed" ? "AHA certified" : undefined,
      pt: p.tag,
      pv: { kind: "cut", img: p.img, tint: TINT[k % TINT.length] },
    })),
  },
  { id: "pkg", label: "Packages", root: ["/safety-packages"], h: "", all: { label: "Packages", href: "/safety-packages" }, aside: [], items: [] },
  {
    id: "soft",
    label: "Software",
    root: ["/solutions"],
    h: "Readiness you can see, at every site.",
    all: { label: "See how it works", href: "/solutions" },
    aside: [{ label: "Book a demo", href: "/contact-us" }],
    items: [
      { label: "AEDSmartx", d: "Every AED, inspection and expiry, across every site.", href: site.sister.aedsmartx, ext: true, pt: "Alerts before a pad or battery lapses.", pv: { kind: "shot", img: "/img/ai/site-aedsmartx.jpg" } },
      { label: "AEDSmartx Inspector", d: "AI checks your AED from six photos.", href: site.sister.inspector, ext: true, tag: "Free", pt: "Photograph your AED. Know in minutes.", pv: { kind: "shot", img: "/img/ai/site-inspector.jpg" } },
      { label: "GateSmartX", d: "Visitors and gates, approved on WhatsApp.", href: site.sister.gatesmartx, ext: true, pt: "Every visitor approved before the gate opens.", pv: { kind: "shot", img: "/img/ai/site-gatesmartx.jpg" } },
      { label: "ActionReadyX", d: "Live ERT board and one-tap evacuation.", href: site.sister.actionreadyx, tag: "New", pt: "Every person accounted for, in one tap.", pv: { kind: "shot", img: "/img/ai/actionreadyx.jpg" } },
    ],
  },
  {
    id: "co",
    label: "About",
    root: ["/about-us", "/gallery", "/customer-reviews", "/contact-us", "/daily-drill"],
    h: `Since ${site.founded}. ${site.stats.trained} people trained.`,
    all: { label: "Contact us", href: "/contact-us" },
    aside: [
      { label: `Call ${site.phoneDisplay}`, href: `tel:${site.phones[0]}` },
      { label: "WhatsApp us", href: WA, ext: true },
    ],
    items: [
      { label: "About us", d: "Our story, founder and team.", href: "/about-us", pt: "A readiness company, not just a training company.", pv: { kind: "photo", img: "/img/about/about-hero-cpr.jpg", pos: "62% 40%" } },
      { label: "Customer reviews", d: `Rated ${site.google.rating} from ${site.google.reviews} Google reviews.`, href: "/customer-reviews", pt: `${site.google.rating} on Google, from ${site.google.reviews} reviews.`, pv: { kind: "photo", img: "/img/gallery/wm/teams-137.jpg" } },
      { label: "Gallery", d: "Real sessions, real teams.", href: "/gallery", pt: "Hotel ballrooms to forest outposts.", pv: { kind: "photo", img: "/img/gallery/wm/scale-393.jpg" } },
      { label: "Daily Drill", d: "A 30-second emergency question, every day.", href: "/daily-drill", pt: "Would you know what to do? Find out daily.", pv: { kind: "photo", img: "/img/gallery/wm/cpr-24.jpg", pos: "50% 55%" } },
      { label: "Contact", d: "Pune head office, phone and email.", href: "/contact-us", pt: "Talk to our Pune team.", pv: { kind: "photo", img: "/img/gallery/wm/events-426.jpg" } },
    ],
  },
];

// Equipment lives on BuyAEDIndia: one direct button in the bar, and every category stays findable in search.
const shop: Menu =
{
    id: "equip",
    label: "Equipment",
    root: [],
    h: "Genuine equipment, ready on day one.",
    all: { label: "Visit BuyAEDIndia", href: site.sister.shop, ext: true },
    aside: [
      { label: "Free AI check of your AED", href: site.sister.inspector, ext: true },
      { label: "Get an equipment quote", href: "/contact-us" },
    ],
    items: [
      { label: "AEDs", d: "Philips, ZOLL, Cardiac Science and Defibtech.", href: "https://www.buyaedindia.com/category/aed-brands", ext: true, pt: "Genuine AEDs from the brands that lead the field.", pv: { kind: "cut", img: "/img/products/aed-philips.webp", tint: "#e9eef4" } },
      { label: "Pads & batteries", d: "Genuine replacements for every major AED.", href: "https://www.buyaedindia.com/category/aed-consumables", ext: true, pt: "Keep every AED ready to shock.", pv: { kind: "cut", img: "/img/products/aed-zoll.webp", tint: "#e6f0e6" } },
      { label: "Cabinets & signage", d: "Wall cabinets, brackets and AED signs.", href: "https://www.buyaedindia.com/category/cabinets-signs", ext: true, pt: "Make the AED easy to find in a hurry.", pv: { kind: "cut", img: "/img/products/shelf/cabinet-alarm.png", tint: "#e4f0f7" } },
      { label: "Training equipment", d: "CPR manikins, AED trainers and training pads.", href: "https://www.buyaedindia.com/category/training-equipment", ext: true, pt: "Run realistic practice, in-house.", pv: { kind: "cut", img: "/img/products/cpr-manikin.png", tint: "#f3ebe1" } },
      { label: "First aid & trauma kits", d: "Trauma bags, fast-response kits and refills.", href: "https://www.buyaedindia.com/category/trauma-kits", ext: true, pt: "Everything for the first ten minutes.", pv: { kind: "cut", img: "/img/products/trauma-bag-blue.webp", tint: "#e3e9f8" } },
      { label: "Fire & site safety", d: "Fire safety, evacuation, oxygen and road safety.", href: "https://www.buyaedindia.com/category/safety", ext: true, pt: "Fire, evacuation and site essentials.", pv: { kind: "cut", img: "/img/products/extinguisher.png", tint: "#f6e6df" } },
    ],
  };

const drops = menus.filter((m) => m.items.length);
const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").split("/")[0];
const goText = (it: { href: string; ext?: boolean; label: string }) => (it.ext ? `Opens ${host(it.href)}` : `Go to ${it.label}`);

// Everything findable from search, in the order people look for it.
const FIND: FindItem[] = [
  { label: "Book a training", d: "Pick a program, date and team size.", href: "/trainings#book", group: "Quick actions" },
  { label: "Get a proposal", d: "Training, equipment or software for your sites.", href: "/contact-us", group: "Quick actions" },
  { label: `Call ${site.phoneDisplay}`, d: "Talk to our Pune team.", href: `tel:${site.phones[0]}`, group: "Quick actions" },
  { label: "WhatsApp us", d: "+91 93560 80806", href: WA, group: "Quick actions", ext: true },
  { label: "Safety packages", d: "AED, training and upkeep in one plan.", href: "/safety-packages", group: "Safety packages" },
  ...[...drops, shop].flatMap((m) => [
    ...m.items.map((it) => ({ label: it.label, d: it.d, href: it.href, ext: it.ext, group: m.label })),
    ...[m.all, ...m.aside].filter((a) => !a.href.startsWith("tel:")).map((a) => ({ label: a.label, href: a.href, ext: a.ext, group: m.label })),
  ]),
];

/* ---------- icons: one stroke family ---------- */
const I = ({ d, w = 14, sw = 2.2, className }: { d: string; w?: number; sw?: number; className?: string }) => (
  <svg className={className} width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const Arrow = ({ className }: { className?: string }) => <I className={className} d="M5 12h14M13 6l6 6-6 6" />;
const Ext = ({ className }: { className?: string }) => <I className={className} w={12} sw={2.4} d="M7 17 17 7M9 7h8v8" />;
const Go = ({ ext, className }: { ext?: boolean; className?: string }) => (ext ? <Ext className={className} /> : <Arrow className={className} />);
const Chev = ({ className }: { className?: string }) => <I className={className} w={12} sw={2.4} d="m6 9 6 6 6-6" />;
const PhoneI = () => <I w={15} sw={2} d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />;
const BagI = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
);
const SearchI = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
);
const WAI = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3Z" />
  </svg>
);

function A({ it, className, children, onClick, ...rest }: { it: { href: string; ext?: boolean }; className?: string; children: React.ReactNode; onClick?: () => void } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  if (it.ext) return <a href={it.href} className={className} target="_blank" rel="noopener" onClick={onClick} {...rest}>{children}</a>;
  if (it.href.startsWith("tel:")) return <a href={it.href} className={className} onClick={onClick} {...rest}>{children}</a>;
  return <Link href={it.href} className={className} onClick={onClick} {...rest}>{children}</Link>;
}

/* ---------- one mega panel ---------- */
function Panel({ m, on, path, close, armed }: { m: Menu; on: boolean; path: string; close: () => void; armed: boolean }) {
  const [pv, setPv] = useState(0);
  useEffect(() => { if (!on) setPv(0); }, [on]);
  const cur = m.items[pv];
  const here = (href: string) => !href.includes("#") && !href.startsWith("http") && path === href;

  return (
    <div id={`mm-${m.id}`} className={`${s.panel} ${on ? s.panelOn : ""}`} data-menu={m.id} aria-hidden={!on} inert={!on}>
      <div className={`wrap ${s.pGrid}`}>
        <div className={s.left}>
        <ul className={`${s.links} ${m.items.length >= 4 ? s.two : ""}`}>
          {m.items.map((it, k) => (
            <li key={it.label} style={{ ["--i" as string]: k }}>
              <A
                it={it}
                className={`${s.link} ${pv === k ? s.linkOn : ""}`}
                onClick={close}
                onMouseEnter={() => setPv(k)}
                onFocus={() => setPv(k)}
                aria-current={here(it.href) ? "page" : undefined}
              >
                <b>
                  {it.label}
                  {it.tag && <em>{it.tag}</em>}
                  {here(it.href) && <small className={s.here}>You&rsquo;re here</small>}
                  <Go ext={it.ext} className={s.lGo} />
                </b>
                <span>{it.d}</span>
              </A>
            </li>
          ))}
        </ul>

        <div className={s.foot}>
          <A it={m.all} className={s.all} onClick={close}>
            {m.all.label} <Go ext={m.all.ext} />
          </A>
          <ul className={s.aList}>
            {m.aside.map((a) => (
              <li key={a.label}>
                <A it={a} className={s.aLink} onClick={close}>
                  {a.href.startsWith("tel:") ? <PhoneI /> : a.href.includes("wa.me") ? <WAI /> : null}
                  <span>{a.label}</span>
                  <Go ext={a.ext} className={s.aGo} />
                </A>
              </li>
            ))}
          </ul>
        </div>
        </div>

        <A it={cur} className={s.pv} onClick={close} tabIndex={-1} aria-hidden="true">
          <span className={s.pvFrame}>
            {armed &&
              m.items.map((it, k) => (
                <span key={it.label} className={`${s.pvImg} ${s[`pv_${it.pv.kind}`]} ${pv === k ? s.pvOn : ""}`} style={{ ["--tint" as string]: it.pv.tint ?? "transparent" }}>
                  <Image src={it.pv.img} alt="" fill sizes="400px" style={{ objectPosition: it.pv.pos }} />
                </span>
              ))}
          </span>
          <span className={s.pvCap}>
            <b key={cur.pt}>{cur.pt}</b>
            <i>
              {goText(cur)} <Go ext={cur.ext} />
            </i>
          </span>
        </A>
      </div>
    </div>
  );
}

export default function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [armed, setArmed] = useState(false);
  const [open, setOpen] = useState(false);
  const [acc, setAcc] = useState<string | null>(null);
  const [find, setFind] = useState(false);
  const [mac, setMac] = useState(true);
  const [ind, setInd] = useState<{ x: number; w: number; on: boolean }>({ x: 0, w: 0, on: false });
  const [h, setH] = useState(0);

  const hdr = useRef<HTMLElement>(null);
  const navUl = useRef<HTMLUListElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const trig = useRef<Record<string, HTMLElement | null>>({});
  const timer = useRef<number | undefined>(undefined);
  const lastY = useRef(0);

  const lightPage = LIGHT_PAGES.some((p) => path.startsWith(p));
  const solid = lightPage || scrolled;
  const inked = !!menu; // the bar turns midnight with the open panel, as one surface
  const tone = inked || open ? "ink" : solid && !overDark ? "light" : solid ? "night" : "clear";
  const activeId = menus.find((m) => m.root.some((r) => path.startsWith(r)))?.id ?? null;

  useEffect(() => { setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)); }, []);

  // Ctrl/Cmd + K opens search from anywhere.
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setMenu(null); setFind((v) => !v); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  // Tone follows the section beneath; the bar steps aside while reading down and returns on the way up.
  useEffect(() => {
    const probe = () => {
      const el0 = hdr.current;
      if (!el0) return;
      const y = el0.querySelector(`.${s.bar}`)!.getBoundingClientRect().bottom + 2;
      const el = document.elementsFromPoint(window.innerWidth / 2, y).find((n) => !el0.contains(n));
      if (!el) return;
      const m = getComputedStyle(el).color.match(/\d+(\.\d+)?/g);
      if (!m) return;
      const [r, g, b] = m.map(Number);
      setOverDark(window.scrollY > 24 && (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.62);
    };
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 160) setHidden(false);
      else if (y > lastY.current + 6) setHidden(true);
      else if (y < lastY.current - 6) setHidden(false);
      lastY.current = y;
      probe();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  useEffect(() => { setOpen(false); setMenu(null); setAcc(null); }, [path]);

  useEffect(() => {
    const el = document.documentElement;
    el.style.overflow = open ? "hidden" : "";
    el.classList.toggle("menu-open", open);
    return () => { el.style.overflow = ""; el.classList.remove("menu-open"); };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menu) { trig.current[menu]?.focus(); setMenu(null); }
      setOpen(false);
    };
    const onDown = (e: PointerEvent) => { if (hdr.current && !hdr.current.contains(e.target as Node)) setMenu(null); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("pointerdown", onDown); };
  }, [menu]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Stage height follows the open panel, so switching menus glides instead of jumping.
  useLayoutEffect(() => {
    if (!menu || !stage.current) return;
    const p = stage.current.querySelector<HTMLElement>(`[data-menu="${menu}"]`);
    if (!p) return;
    const fit = () => setH(p.offsetHeight);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(p);
    return () => ro.disconnect();
  }, [menu, armed]);

  // The underline rests on the current section and glides to whatever is hovered.
  const moveInd = useCallback((id: string | null) => {
    const ul = navUl.current;
    const el = id ? trig.current[id] : null;
    if (!ul || !el) { setInd((v) => ({ ...v, on: false })); return; }
    const a = ul.getBoundingClientRect(), b = el.getBoundingClientRect();
    setInd({ x: b.left - a.left + 14, w: b.width - 28, on: true });
  }, []);
  useEffect(() => { const t = window.setTimeout(() => moveInd(menu ?? activeId), 30); return () => window.clearTimeout(t); }, [menu, activeId, moveInd]);
  // Only a real width change closes the panel (mobile URL bars and screenshots change height only).
  useEffect(() => {
    let w = window.innerWidth;
    const r = () => { if (window.innerWidth === w) return; w = window.innerWidth; setMenu(null); moveInd(activeId); };
    window.addEventListener("resize", r);
    return () => window.removeEventListener("resize", r);
  }, [activeId, moveInd]);

  const enter = (id: string | null) => {
    window.clearTimeout(timer.current);
    setArmed(true);
    timer.current = window.setTimeout(() => setMenu(id), menu === null && id ? 90 : 0);
  };
  const leave = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMenu(null), 180);
  };
  const keep = () => window.clearTimeout(timer.current);
  const close = useCallback(() => { window.clearTimeout(timer.current); setMenu(null); setOpen(false); }, []);

  const onTrigKey = (e: React.KeyboardEvent, id: string) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setArmed(true);
      setMenu(id);
      window.setTimeout(() => stage.current?.querySelector<HTMLElement>(`[data-menu="${id}"] a`)?.focus(), 60);
    }
  };

  return (
    <>
      <header ref={hdr} className={`${s.hdr} ${s[tone]} ${hidden && !menu && !open ? s.away : ""} ${open ? s.open : ""}`} onMouseLeave={leave}>
        <a href="#main" className={s.skip}>Skip to content</a>

        <div className={s.bar}>
          <div className={`wrap ${s.in}`}>
            <Link href="/" className={s.logo} aria-label="Think Health home" onClick={close}>
              <Image src={tone === "light" ? "/img/logo-onlight.png" : "/img/logo-ondark.png"} alt="Think Health" width={150} height={44} priority />
            </Link>

            <nav aria-label="Main" className={s.nav}>
              <ul ref={navUl} className={s.navList} onMouseLeave={() => !menu && moveInd(activeId)}>
                {menus.map((m) => {
                  const drop = m.items.length > 0;
                  const isOpen = menu === m.id;
                  const cls = `${s.top} ${activeId === m.id ? s.cur : ""} ${isOpen ? s.topOpen : ""}`;
                  return (
                    <li key={m.id} onMouseEnter={() => { moveInd(m.id); enter(drop ? m.id : null); }}>
                      {drop ? (
                        <button
                          ref={(el) => { trig.current[m.id] = el; }}
                          type="button"
                          className={cls}
                          aria-expanded={isOpen}
                          aria-controls={`mm-${m.id}`}
                          onClick={() => { window.clearTimeout(timer.current); setArmed(true); setMenu(isOpen ? null : m.id); }}
                          onKeyDown={(e) => onTrigKey(e, m.id)}
                        >
                          {m.label}
                          <Chev className={s.chev} />
                        </button>
                      ) : (
                        <Link ref={(el) => { trig.current[m.id] = el; }} href={m.all.href} className={cls} aria-current={activeId === m.id ? "page" : undefined} onClick={close}>
                          {m.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
              <span className={`${s.ind} ${ind.on ? s.indOn : ""}`} style={{ transform: `translateX(${ind.x}px)`, width: ind.w }} aria-hidden="true" />
            </nav>

            <div className={s.right} onMouseEnter={() => { if (menu) leave(); }}>
              <button type="button" className={s.find} onClick={() => { setMenu(null); setFind(true); }} aria-label="Search the site" aria-keyshortcuts={mac ? "Meta+K" : "Control+K"}>
                <SearchI />
                <span className={s.findTx}>Search</span>
                <kbd suppressHydrationWarning>{mac ? "⌘" : "Ctrl"} K</kbd>
              </button>
              <a href={`tel:${site.phones[0]}`} className={s.tel}>
                <PhoneI />
                <span>{site.phoneDisplay}</span>
              </a>
              <a href={site.sister.shop} className={s.cta} target="_blank" rel="noopener" onClick={close}>
                <BagI />
                Shop on BuyAEDIndia
                <Ext />
              </a>
              <button type="button" className={s.menuBtn} aria-expanded={open} aria-controls="m-sheet" onClick={() => setOpen((v) => !v)}>
                <span className={s.menuTx}>{open ? "Close" : "Menu"}</span>
                <span className={s.bars} aria-hidden="true"><i /><i /></span>
              </button>
            </div>
          </div>
        </div>

        {/* desktop mega panel: one stage, height glides between menus */}
        <div className={`${s.stage} ${menu ? s.stageOn : ""}`} style={{ height: menu ? h : 0 }} onMouseEnter={keep}>
          <div ref={stage}>
            {drops.map((m) => (
              <Panel key={m.id} m={m} on={menu === m.id} path={path} close={close} armed={armed} />
            ))}
          </div>
        </div>
        <div className={`${s.scrim} ${menu ? s.scrimOn : ""}`} aria-hidden="true" onMouseEnter={leave} />

        {/* phone and tablet */}
        <div id="m-sheet" className={s.sheet} hidden={!open}>
          <div className={s.mScroll}>
            <ul className={s.mList}>
              {menus.map((m, k) => (
                <li key={m.id} className={acc === m.id ? s.mOpen : ""} style={{ ["--i" as string]: k }}>
                  {m.items.length ? (
                    <>
                      <button type="button" className={s.mTop} aria-expanded={acc === m.id} onClick={() => setAcc(acc === m.id ? null : m.id)}>
                        <span>{m.label}{activeId === m.id && <i className={s.mDot} aria-hidden="true" />}</span>
                        <Chev className={s.mChev} />
                      </button>
                      <div className={s.mSub}>
                        <div>
                          {m.items.map((it) => (
                            <A key={it.label} it={it} className={s.mItem} onClick={close}>
                              <b>{it.label}{it.tag && <em>{it.tag}</em>}</b>
                              <span>{it.d}</span>
                              <Go ext={it.ext} className={s.mGo} />
                            </A>
                          ))}
                          <A it={m.all} className={s.mAll} onClick={close}>{m.all.label} <Go ext={m.all.ext} /></A>
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link href={m.all.href} className={s.mTop} onClick={close}>
                      <span>{m.label}{activeId === m.id && <i className={s.mDot} aria-hidden="true" />}</span>
                      <Arrow className={s.mChev} />
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <div className={s.mReach} style={{ ["--i" as string]: menus.length }}>
              <a href={`tel:${site.phones[0]}`}><PhoneI /><span>Call {site.phoneDisplay}</span><Arrow className={s.mGo} /></a>
              <a href={WA} target="_blank" rel="noopener"><WAI /><span>WhatsApp us</span><Ext className={s.mGo} /></a>
              <a href={site.sister.inspector} target="_blank" rel="noopener"><SearchI /><span>Free AI check of your AED</span><Ext className={s.mGo} /></a>
            </div>
            <p className={s.mRate} style={{ ["--i" as string]: menus.length + 1 }}>
              <b>{site.google.rating}</b> on Google from {site.google.reviews} reviews
            </p>
          </div>
          <div className={s.mBar}>
            <a href={site.sister.shop} className="btn" target="_blank" rel="noopener" onClick={close}><BagI /> Shop on BuyAEDIndia <Ext /></a>
          </div>
        </div>
      </header>
      <Finder items={FIND} open={find} onClose={() => setFind(false)} />
    </>
  );
}
