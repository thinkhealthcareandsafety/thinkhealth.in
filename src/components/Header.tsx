"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import s from "./Header.module.css";

const LIGHT_PAGES = ["/safety-packages", "/solutions", "/cpr-training", "/contact-us", "/customer-reviews", "/privacy-policy", "/returns-and-refunds", "/terms-of-services"];

export default function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const solid = scrolled || LIGHT_PAGES.some((p) => path.startsWith(p));

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  return (
    <header className={`${s.hdr} ${solid ? s.solid : ""} ${open ? s.open : ""}`}>
      <a href="#main" className={s.skip}>Skip to content</a>
      <div className={s.in}>
        <Link href="/" className={s.logo} aria-label="Think Health home">
          <Image src={solid ? "/img/logo-onlight.png" : "/img/logo-ondark.png"} alt="Think Health" width={150} height={44} priority />
        </Link>
        <nav aria-label="Main" className={s.nav}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={path === n.href ? s.on : ""} aria-current={path === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className={s.right}>
          <a href="https://www.buyaedindia.com" className={s.shop} target="_blank" rel="noopener">Shop AEDs</a>
          <Link href="/contact-us" className="btn" style={{ height: 44, padding: "0 20px", fontSize: 14 }}>Contact us</Link>
          <button className={s.burger} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </div>
      <div className={s.sheet} hidden={!open}>
        {nav.map((n) => (
          <Link key={n.href} href={n.href}>{n.label}</Link>
        ))}
        <a href="https://www.buyaedindia.com" target="_blank" rel="noopener">Shop AEDs</a>
        <Link href="/contact-us" className="btn" style={{ marginTop: 16 }}>Contact us</Link>
      </div>
    </header>
  );
}
