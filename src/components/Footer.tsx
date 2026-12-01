import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import s from "./Footer.module.css";

const trainings = [
  ["CPR & AED Training", "/trainings#cpr-aed"],
  ["First Aid Training", "/trainings#first-aid"],
  ["Emergency Response & Triage", "/trainings#trauma-triage"],
  ["Fire Safety & Evacuation", "/trainings#fire-safety"],
  ["Women's Safety & Self-Defense", "/trainings#self-defense"],
  ["Onsite Health Camps", "/trainings#health-camps"],
];

const brands: [string, string, string][] = [
  ["BuyAEDIndia", site.sister.shop, "AEDs & safety equipment"],
  ["AEDSmartx", site.sister.aedsmartx, "AED program management"],
  ["AEDSmartx Inspector", site.sister.inspector, "Free AI AED inspection"],
  ["GateSmartX", site.sister.gatesmartx, "Visitor & gate management"],
  ["ActionReadyX", site.sister.actionreadyx, "Live emergency response"],
];

const ext = (h: string) => (h.startsWith("http") ? { target: "_blank", rel: "noopener" } : {});
const Arrow = () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>);

export default function Footer() {
  return (
    <footer className={s.f}>
      <div className="wrap">
        <div className={s.cols}>
          <div className={s.col}>
            <Image src="/img/logo-ondark.png" alt="Think Health" width={150} height={44} style={{ height: 36, width: "auto" }} />
            <address>{site.legalName}<br />{site.address.street}, {site.address.locality},<br />{site.address.region} {site.address.postalCode}</address>
            <div className={s.social}>
              <a href="https://www.linkedin.com/in/thinkhealth/" target="_blank" rel="noopener">LinkedIn</a>
              <a href="https://www.instagram.com/think_health_india/" target="_blank" rel="noopener">Instagram</a>
              <a href="https://www.facebook.com/people/Think-Health-Care-Pune/61560270224373/" target="_blank" rel="noopener">Facebook</a>
            </div>
          </div>
          <nav className={s.col} aria-label="Trainings">
            <span className={s.h}>Trainings</span>
            {trainings.map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}
          </nav>
          <nav className={s.col} aria-label="Company">
            <span className={s.h}>Company</span>
            <Link href="/safety-packages">Safety packages</Link>
            <Link href="/solutions">Software</Link>
            <Link href="/about-us">About us</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/customer-reviews">Customer reviews</Link>
            <Link href="/contact-us">Contact</Link>
          </nav>
          <nav className={s.col} aria-label="Our companies">
            <span className={s.h}>Our companies</span>
            {brands.map(([n, h, d]) => (
              <a key={n} href={h} {...ext(h)} className={s.brand}><b>{n}{h.startsWith("http") && <Arrow />}</b><small>{d}</small></a>
            ))}
          </nav>
        </div>
      </div>

      <p className={s.mark} aria-hidden="true">thinkhealth</p>

      <div className="wrap">
        <div className={s.bottom}>
          <span>© {new Date().getFullYear()} Think Health™. All rights reserved.</span>
          <span className={s.legal}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-services">Terms of Service</Link>
            <Link href="/returns-and-refunds">Returns &amp; Refunds</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
