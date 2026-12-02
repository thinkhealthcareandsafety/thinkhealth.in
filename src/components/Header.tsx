"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { programs } from "@/lib/programs";
import s from "./Header.module.css";
import Finder, { type FindItem } from "./Finder";

const LIGHT_PAGES = [
  "/safety-packages",
  "/cpr-training",
  "/contact-us",
  "/privacy-policy",
  "/returns-and-refunds",
  "/terms-of-services",
];

type Item = {
  label: string;
  d: string;
  href: string;
  tag?: string;
  ext?: boolean;
  img?: string;
};

type Menu = {
  id: string;
  label: string;
  root: string[];
  items: Item[];
  cols: 1 | 2;
  size: "sm" | "md" | "lg";
  eyebrow?: string;
  foot: Item;
  feature?: {
    k: string;
    t: string;
    d: string;
    href: string;
    cta: string;
    img: string;
    ext?: boolean;
  };
};

const menus: Menu[] = [
  {
    id: "train",
    label: "Training",
    root: ["/trainings", "/cpr-training"],
    cols: 2,
    size: "lg",
    eyebrow: "Workplace training programs",
    items: programs.map((p) => ({
      label: p.name,
      d: p.teaser,
      href: `/trainings#${p.slug}`,
      tag: p.slug === "cpr-aed" ? "AHA certified" : undefined,
    })),
    foot: { label: "View all programs", d: "", href: "/trainings" },
    feature: {
      k: "Most booked",
      t: "CPR & AED, at your site",
      d: "Hands-on, AHA-certified training for teams of 10 to 1,000.",
      href: "/trainings#book",
      cta: "Book a training",
      img: "/img/gallery/cpr-456.jpg",
    },
  },
  {
    id: "pkg",
    label: "Packages",
    root: ["/safety-packages"],
    cols: 1,
    size: "sm",
    items: [],
    foot: { label: "", d: "", href: "/safety-packages" },
  },
  {
    id: "equip",
    label: "Shop AEDs",
    root: [],
    cols: 2,
    size: "lg",
    eyebrow: "Equipment & kits · BuyAEDIndia",
    items: [
      {
        label: "AEDs",
        d: "Philips, ZOLL, Cardiac Science and Defibtech.",
        href: "https://www.buyaedindia.com/category/aed-brands",
        ext: true,
        img: "/img/products/aed-philips.webp",
      },
      {
        label: "Pads & batteries",
        d: "Genuine replacements for every major AED.",
        href: "https://www.buyaedindia.com/category/aed-consumables",
        ext: true,
        img: "/img/products/aed-zoll.webp",
      },
      {
        label: "Cabinets & signage",
        d: "Wall cabinets, brackets and AED signs.",
        href: "https://www.buyaedindia.com/category/cabinets-signs",
        ext: true,
        img: "/img/products/thumb-cabinet.jpg",
      },
      {
        label: "Training equipment",
        d: "CPR manikins, AED trainers and training pads.",
        href: "https://www.buyaedindia.com/category/training-equipment",
        ext: true,
        img: "/img/products/cpr-manikin.png",
      },
      {
        label: "First aid & trauma kits",
        d: "Trauma bags, fast-response kits and refills.",
        href: "https://www.buyaedindia.com/category/trauma-kits",
        ext: true,
        img: "/img/products/trauma-bag-blue.webp",
      },
      {
        label: "Fire & site safety",
        d: "Fire safety, evacuation, oxygen and road safety.",
        href: "https://www.buyaedindia.com/category/safety",
        ext: true,
        img: "/img/products/thumb-fire.jpg",
      },
    ],
    foot: { label: "Visit BuyAEDIndia", d: "", href: site.sister.shop, ext: true },
    feature: {
      k: "Free AI check",
      t: "Is your AED ready?",
      d: "Photograph it. AI checks readiness in about three minutes.",
      href: site.sister.inspector,
      cta: "Check my AED",
      img: "/img/gallery/aed-184.jpg",
      ext: true,
    },
  },
  {
    id: "soft",
    label: "Software",
    root: ["/solutions"],
    cols: 2,
    size: "md",
    eyebrow: "Readiness & safety software",
    items: [
      {
        label: "AEDSmartx",
        d: "Every AED, inspection and expiry, across every site.",
        href: site.sister.aedsmartx,
        ext: true,
      },
      {
        label: "AEDSmartx Inspector",
        d: "AI checks your AED from six photos.",
        href: site.sister.inspector,
        ext: true,
        tag: "Free",
      },
      {
        label: "GateSmartX",
        d: "Visitors and gates, approved on WhatsApp.",
        href: site.sister.gatesmartx,
        ext: true,
      },
      {
        label: "ActionReadyX",
        d: "Live ERT board and one-tap evacuation.",
        href: site.sister.actionreadyx,
        tag: "New",
      },
    ],
    foot: { label: "Explore how it works", d: "", href: "/solutions" },
  },
  {
    id: "co",
    label: "About",
    root: ["/about-us", "/gallery", "/customer-reviews", "/contact-us"],
    cols: 1,
    size: "sm",
    items: [
      { label: "About us", d: "Our story, founder and team.", href: "/about-us" },
      {
        label: "Customer reviews",
        d: `Rated ${site.google.rating} ★ from ${site.google.reviews} Google reviews.`,
        href: "/customer-reviews",
      },
      { label: "Gallery", d: "Real sessions, real teams.", href: "/gallery" },
      { label: "Daily Drill", d: "A 30-second emergency question, every day.", href: "/daily-drill" },
      { label: "Contact", d: "Pune head office, phone and email.", href: "/contact-us" },
    ],
    foot: { label: "", d: "", href: "" },
  },
];

// Everything findable from the header search, in the order people look for it.
const FIND: FindItem[] = [
  { label: "Book a training", d: "Pick a program, date and team size.", href: "/trainings#book", group: "Quick actions" },
  { label: "Get a proposal", d: "Training, equipment or software for your sites.", href: "/contact-us", group: "Quick actions" },
  { label: `Call ${site.phoneDisplay}`, d: "Talk to our Pune team.", href: `tel:${site.phones[0]}`, group: "Quick actions" },
  { label: "WhatsApp us", d: "+91 93560 80806", href: "https://wa.me/919356080806", group: "Quick actions", ext: true },
  ...menus.flatMap((m) => {
    const g = m.id === "pkg" ? "Safety packages" : m.label;
    const own = m.items.map((it) => ({ label: it.label, d: it.d, href: it.href, ext: it.ext, group: g }));
    const foot = m.foot.label ? [{ label: m.foot.label, href: m.foot.href, ext: m.foot.ext, group: g }] : m.id === "pkg" ? [{ label: "Safety packages", d: "AED, training and upkeep in one plan.", href: m.foot.href, group: g }] : [];
    return [...own, ...foot];
  }),
];

const DROPDOWN_ORDER = ["train", "soft", "co", "equip"];

const Bag = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const Chev = () => (
  <svg className={s.chev} width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const Ext = () => (
  <svg className={s.ext} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

const Arrow = () => (
  <svg className={s.arr} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const WA = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3Z" />
  </svg>
);

const Phone = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

function NavLink({
  it,
  className,
  style,
  children,
  onClick,
}: {
  it: Item;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return it.ext ? (
    <a href={it.href} className={className} style={style} target="_blank" rel="noopener" onClick={onClick}>
      {children}
    </a>
  ) : (
    <Link href={it.href} className={className} style={style} onClick={onClick}>
      {children}
    </Link>
  );
}

function PanelContent({ m, close }: { m: Menu; close: () => void }) {
  return (
    <div className={`${s.pIn} ${m.feature ? s.hasF : ""}`}>
      <div className={s.pMain}>
        {(m.eyebrow || m.foot.label) && (
          <div className={s.pHead}>
            {m.eyebrow && <span className={s.eyebrow}>{m.eyebrow}</span>}
            {m.foot.label && (
              <NavLink it={m.foot} className={s.footTop} onClick={close}>
                {m.foot.label} {m.foot.ext ? <Ext /> : <Arrow />}
              </NavLink>
            )}
          </div>
        )}

        <ul className={`${s.items} ${m.cols === 2 ? s.two : ""}`}>
          {m.items.map((it, idx) => (
            <li key={it.label} style={{ ["--i" as string]: idx }}>
              <NavLink it={it} className={s.item} onClick={close}>
                {it.img && (
                  <span className={s.thumb}>
                    <Image src={it.img} alt="" width={48} height={48} />
                  </span>
                )}
                <span className={s.itx}>
                  <b>
                    <span>{it.label}</span>
                    {it.tag && <em>{it.tag}</em>}
                    {it.ext && <Ext />}
                  </b>
                  <span>{it.d}</span>
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {m.feature && (
        <NavLink
          it={{ label: "", d: "", href: m.feature.href, ext: m.feature.ext }}
          className={s.feat}
          onClick={close}
        >
          <Image src={m.feature.img} alt="" fill sizes="260px" className={s.featImg} />
          <span className={s.featTx}>
            <small>{m.feature.k}</small>
            <b>{m.feature.t}</b>
            <span>{m.feature.d}</span>
            <i>
              {m.feature.cta} {m.feature.ext ? <Ext /> : <Arrow />}
            </i>
          </span>
        </NavLink>
      )}
    </div>
  );
}

type Box = { left: number; w: number; h: number; morph: boolean };

export default function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [shownMenu, setShownMenu] = useState<string | null>(null);
  const [switchDir, setSwitchDir] = useState(0);
  const [freshOpen, setFreshOpen] = useState(false);
  const [box, setBox] = useState<Box>({ left: 0, w: 0, h: 0, morph: false });
  const [acc, setAcc] = useState<string | null>(null);

  const timer = useRef<number | undefined>(undefined);
  const hdr = useRef<HTMLElement>(null);
  const inRef = useRef<HTMLDivElement>(null);
  const panels = useRef<Record<string, HTMLDivElement | null>>({});
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const prevMenu = useRef<string | null>(null);

  const [find, setFind] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const lightPage = LIGHT_PAGES.some((p) => path.startsWith(p));
  const solid = lightPage || scrolled;
  const light = solid && !overDark;

  // Ctrl/Cmd + K opens quick find from anywhere.
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setFind((v) => !v); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  useEffect(() => {
    // The header takes on the tone of the section beneath it: dark glass over dark sections.
    const probe = () => {
      const h = hdr.current;
      if (!h) return;
      const y = h.getBoundingClientRect().bottom + 2;
      const el = document.elementsFromPoint(window.innerWidth / 2, y).find((n) => !h.contains(n));
      if (!el) return;
      const m = getComputedStyle(el).color.match(/\d+(\.\d+)?/g);
      if (!m) return;
      const [r, g, b] = m.map(Number);
      setOverDark(window.scrollY > 24 && (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.62);
    };
    const onScroll = () => { setScrolled(window.scrollY > 24); probe(); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [path]);

  useEffect(() => {
    const h = document.documentElement;
    h.style.overflow = open ? "hidden" : "";
    h.classList.toggle("menu-open", open);
    return () => {
      h.style.overflow = "";
      h.classList.remove("menu-open");
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (menu) {
          const prev = triggerRefs.current[menu];
          setMenu(null);
          prev?.focus();
        }
        setOpen(false);
      }
    };
    const onOutside = (e: PointerEvent) => {
      if (hdr.current && !hdr.current.contains(e.target as Node)) {
        setMenu(null);
      }
    };
    const onResize = () => setMenu(null);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onOutside);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onOutside);
      window.removeEventListener("resize", onResize);
    };
  }, [menu]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Measure target panel dimensions and smoothly morph only when switching between open menus.
  useLayoutEffect(() => {
    const prev = prevMenu.current;
    prevMenu.current = menu;

    if (!menu) return;

    const panelEl = panels.current[menu];
    const inEl = inRef.current;
    const btnEl = triggerRefs.current[menu];
    const meta = menus.find((m) => m.id === menu);
    if (!panelEl || !inEl || !btnEl || !meta) return;

    const w = panelEl.offsetWidth;
    const h = panelEl.offsetHeight;
    const inRect = inEl.getBoundingClientRect();
    const btnRect = btnEl.getBoundingClientRect();

    // Center Trainings over the header; right-align Shop AEDs under its CTA; center medium/compact under trigger.
    const desiredViewportLeft =
      menu === "equip"
        ? btnRect.right - w
        : meta.size === "lg"
          ? inRect.left + inRect.width / 2 - w / 2
          : btnRect.left + btnRect.width / 2 - w / 2;

    const clampedViewportLeft = Math.max(24, Math.min(window.innerWidth - w - 24, desiredViewportLeft));
    const left = clampedViewportLeft - inRect.left;

    const isSwitching = prev !== null && prev !== menu;
    const dir = isSwitching
      ? Math.sign(DROPDOWN_ORDER.indexOf(menu) - DROPDOWN_ORDER.indexOf(prev))
      : 0;

    setShownMenu(menu);
    setSwitchDir(dir);
    setFreshOpen(!isSwitching);
    setBox({ left, w, h, morph: isSwitching });
  }, [menu]);

  const enterMenu = useCallback(
    (id: string) => {
      window.clearTimeout(timer.current);
      if (menu === id) return;
      timer.current = window.setTimeout(() => setMenu(id), menu === null ? 75 : 0);
    },
    [menu]
  );

  const leaveNav = useCallback(() => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMenu(null), 160);
  }, []);

  const keepOpen = useCallback(() => {
    window.clearTimeout(timer.current);
  }, []);

  const close = useCallback(() => {
    window.clearTimeout(timer.current);
    setMenu(null);
    setOpen(false);
  }, []);

  const isOn = (m: Menu) => m.root.some((r) => path.startsWith(r));
  const centerMenus = menus.filter((m) => m.id !== "equip");
  const shopMenu = menus.find((m) => m.id === "equip")!;

  return (
    <>
    <header ref={hdr} className={`${s.hdr} ${light ? s.solid : ""} ${solid && overDark ? s.night : ""} ${open ? s.open : ""}`}>
      <a href="#main" className={s.skip}>
        Skip to content
      </a>

      <div className={`${s.scrim} ${menu ? s.scrimOn : ""}`} aria-hidden="true" />

      <div ref={inRef} className={s.in}>
        <Link href="/" className={s.logo} aria-label="Think Health home" onClick={close}>
          <Image
            src={open ? "/img/logo-ondark.png" : light ? "/img/logo-onlight.png" : "/img/logo-ondark.png"}
            alt="Think Health"
            width={150}
            height={44}
            priority
          />
        </Link>

        <nav aria-label="Main" className={s.nav} onMouseLeave={leaveNav}>
          <ul className={s.navList}>
            {centerMenus.map((m) => {
              const hasDrop = m.items.length > 0;
              const active = isOn(m);
              const expanded = menu === m.id;
              return (
                <li
                  key={m.id}
                  className={s.navItem}
                  onMouseEnter={() => (hasDrop ? enterMenu(m.id) : leaveNav())}
                >
                  {hasDrop ? (
                    <button
                      ref={(el) => {
                        triggerRefs.current[m.id] = el;
                      }}
                      type="button"
                      className={`${s.top} ${active ? s.on : ""} ${expanded ? s.act : ""}`}
                      aria-expanded={expanded}
                      aria-controls={`mm-${m.id}`}
                      onClick={() => {
                        window.clearTimeout(timer.current);
                        setMenu(expanded ? null : m.id);
                      }}
                    >
                      <span>{m.label}</span>
                      <Chev />
                    </button>
                  ) : (
                    <Link
                      href={m.foot.href}
                      className={`${s.top} ${active ? s.on : ""}`}
                      aria-current={active ? "page" : undefined}
                      onClick={close}
                    >
                      <span>{m.label}</span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={s.right}>
          <button type="button" className={s.find} onClick={() => setFind(true)} aria-label="Search the site">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <span>Search</span>
            <kbd>⌘K</kbd>
          </button>
          <a href={`tel:${site.phones[0]}`} className={s.tel} aria-label={`Call ${site.phoneDisplay}`}>
            <Phone />
            <span>{site.phoneDisplay}</span>
          </a>

          <div
            className={s.shopWrap}
            onMouseEnter={() => enterMenu(shopMenu.id)}
            onMouseLeave={leaveNav}
          >
            <button
              ref={(el) => {
                triggerRefs.current[shopMenu.id] = el;
              }}
              type="button"
              className={`btn ${s.cta} ${menu === shopMenu.id ? s.ctaAct : ""}`}
              aria-expanded={menu === shopMenu.id}
              aria-controls={`mm-${shopMenu.id}`}
              onClick={() => {
                window.clearTimeout(timer.current);
                setMenu(menu === shopMenu.id ? null : shopMenu.id);
              }}
            >
              <Bag />
              <span>{shopMenu.label}</span>
              <Chev />
            </button>
          </div>

          <button
            type="button"
            className={s.burger}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="m-sheet"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>

        <div
          className={`${s.bridge} ${menu ? s.bridgeOn : ""}`}
          aria-hidden="true"
          onMouseEnter={keepOpen}
          onMouseLeave={leaveNav}
        />

        {/* Shared morphing dropdown stage */}
        <div
          className={`${s.drop} ${menu ? s.dropOn : ""} ${box.morph ? s.dropMorph : ""} ${freshOpen ? s.dropFresh : ""}`}
          style={{
            left: box.left,
            width: box.w || undefined,
            height: box.h || undefined,
          }}
          onMouseEnter={keepOpen}
          onMouseLeave={leaveNav}
        >
          {menus
            .filter((m) => m.items.length > 0)
            .map((m) => {
              const isActive = menu === m.id;
              const isHeld = !menu && shownMenu === m.id;
              const idx = DROPDOWN_ORDER.indexOf(m.id);
              const curIdx = shownMenu ? DROPDOWN_ORDER.indexOf(shownMenu) : -1;
              const offsetDir =
                curIdx === -1 ? 0 : idx > curIdx ? 1 : idx < curIdx ? -1 : -switchDir;

              return (
                <div
                  key={m.id}
                  id={`mm-${m.id}`}
                  ref={(el) => {
                    panels.current[m.id] = el;
                  }}
                  className={`${s.panel} ${s[`size_${m.size}`]} ${isActive ? s.panelOn : ""} ${isHeld ? s.panelHeld : ""}`}
                  style={{
                    ["--dx" as string]: `${offsetDir * 22}px`,
                  }}
                  aria-hidden={!isActive}
                  inert={!isActive}
                >
                  <PanelContent m={m} close={close} />
                </div>
              );
            })}
        </div>
      </div>

      {/* Mobile & tablet sheet */}
      <div id="m-sheet" className={s.sheet} hidden={!open}>
        <div className={s.mIn}>
          <ul className={s.mList}>
            {menus.map((m, k) => (
              <li key={m.id} className={acc === m.id ? s.mOpen : ""} style={{ ["--i" as string]: k }}>
                {m.items.length ? (
                  <>
                    <button
                      type="button"
                      className={s.mTop}
                      aria-expanded={acc === m.id}
                      onClick={() => setAcc(acc === m.id ? null : m.id)}
                    >
                      <span>{m.label}</span>
                      <i className={s.mIco} aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </i>
                    </button>
                    <div className={s.mSub}>
                      <div>
                        {m.items.map((it) => (
                          <NavLink key={it.label} it={it} className={s.mItem} onClick={close}>
                            {it.img && (
                              <span className={s.mThumb}>
                                <Image src={it.img} alt="" width={44} height={44} />
                              </span>
                            )}
                            <span className={s.mTx}>
                              <b>
                                {it.label}
                                {it.tag && <em>{it.tag}</em>}
                              </b>
                              <span>{it.d}</span>
                            </span>
                            {it.ext ? <Ext /> : <Arrow />}
                          </NavLink>
                        ))}
                        {m.foot.label && (
                          <NavLink it={m.foot} className={s.mFoot} onClick={close}>
                            {m.foot.label} {m.foot.ext ? <Ext /> : <Arrow />}
                          </NavLink>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link href={m.foot.href} className={s.mTop} onClick={close}>
                    <span>{m.label}</span>
                    <i className={s.mIco} aria-hidden="true">
                      <Arrow />
                    </i>
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <a
            className={s.mFeat}
            href={site.sister.inspector}
            target="_blank"
            rel="noopener"
            onClick={close}
            style={{ ["--i" as string]: menus.length }}
          >
            <Image src="/img/gallery/aed-184.jpg" alt="" fill sizes="100vw" className={s.mFeatImg} />
            <span className={s.mFeatTx}>
              <small>Free AI check</small>
              <b>Is your AED ready?</b>
              <span>Photograph it. AI checks it in about three minutes.</span>
              <i>
                Check my AED <Ext />
              </i>
            </span>
          </a>

          <div className={s.mQuick} style={{ ["--i" as string]: menus.length + 1 }}>
            <a className="glass-btn" href="https://wa.me/919356080806" target="_blank" rel="noopener">
              <WA />
              WhatsApp
            </a>
            <a className="glass-btn" href={`tel:${site.phones[0]}`}>
              <Phone />
              Call us
            </a>
          </div>

          <p className={s.mRate} style={{ ["--i" as string]: menus.length + 2 }}>
            <span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
            <b>{site.google.rating}</b> on Google from {site.google.reviews} reviews
          </p>
        </div>

        <div className={s.mBar}>
          <Link href="/trainings#book" className="btn" onClick={close}>
            Book a training <Arrow />
          </Link>
        </div>
      </div>
    </header>
    <Finder items={FIND} open={find} onClose={() => setFind(false)} />
    </>
  );
}
