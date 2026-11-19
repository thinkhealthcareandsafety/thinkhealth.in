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

export default function Footer() {
  return (
    <footer className={s.f}>
      <div className="wrap">
        <div className={s.cols}>
          <div className={s.col}>
            <Image src="/img/logo-onlight.png" alt="Think Health" width={150} height={44} style={{ height: 38, width: "auto" }} />
            <p>India&apos;s CPR &amp; AED training partner since 2011. 70,000+ people trained across India and South Asia.</p>
            <div className={s.social}>
              <a href="https://www.linkedin.com/in/thinkhealth/" target="_blank" rel="noopener">LinkedIn</a>
              <a href="https://www.instagram.com/think_health_india/" target="_blank" rel="noopener">Instagram</a>
              <a href="https://www.facebook.com/people/Think-Health-Care-Pune/61560270224373/" target="_blank" rel="noopener">Facebook</a>
            </div>
          </div>
          <nav className={s.col} aria-label="Company">
            <span className={s.h}>Company</span>
            <Link href="/about-us">About us</Link>
            <Link href="/safety-packages">Safety packages</Link>
            <Link href="/solutions">Software</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/customer-reviews">Customer reviews</Link>
            <Link href="/contact-us">Contact</Link>
          </nav>
          <nav className={s.col} aria-label="Trainings">
            <span className={s.h}>Trainings</span>
            {trainings.map(([l, h]) => (
              <Link key={h} href={h}>{l}</Link>
            ))}
          </nav>
          <div className={s.col}>
            <span className={s.h}>Contact</span>
            <address>
              {site.legalName}
              <br />
              {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postalCode}
            </address>
            <a href={`tel:${site.phones[0]}`}>{site.phoneDisplay}</a>
            <a href={`mailto:${site.emails.sales}`}>{site.emails.sales}</a>
            <span className={s.h} style={{ marginTop: 12 }}>Our companies</span>
            <a href={site.sister.shop} target="_blank" rel="noopener">BuyAEDIndia</a>
            <a href={site.sister.aedsmartx} target="_blank" rel="noopener">AEDSmartx</a>
            <a href={site.sister.gatesmartx} target="_blank" rel="noopener">GateSmartX</a>
          </div>
        </div>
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
