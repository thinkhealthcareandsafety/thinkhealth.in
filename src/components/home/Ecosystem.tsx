import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import s from "./Ecosystem.module.css";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export default function Ecosystem() {
  return (
    <section className={s.root} aria-labelledby="eco-h">
      <div className="wrap">
        <Reveal className={s.hd}>
          <h2 id="eco-h" className={s.h2}>Train. Equip. <span className="accent">Manage.</span></h2>
          <p>The only company in India that trains your people, equips your sites and keeps every AED ready, all from one partner.</p>
        </Reveal>
        <div className={s.row}>
          <Reveal className={s.p}>
            <Link href="/trainings" className={s.card}>
              <div className={s.top}><span className={s.w}>Train.</span><span className={s.sub}>Your people</span></div>
              <div className={s.img}>
                <Image src="/img/home/trainer-cpr-cutout.png" alt="Think Health trainer performing CPR on a manikin beside an AED" fill sizes="(max-width: 1000px) 100vw, 33vw" style={{ objectFit: "contain", objectPosition: "bottom center" }} />
              </div>
              <div className={s.bot}><p>AHA-certified CPR &amp; AED training. 70,000+ people trained.</p><span className={s.go}>Book a training <Arrow /></span></div>
            </Link>
          </Reveal>
          <Reveal className={s.p} delay={0.08}>
            <a href="https://www.buyaedindia.com" target="_blank" rel="noopener" className={s.card}>
              <div className={s.top}><span className={s.w}>Equip.</span><span className={s.sub}>Your sites</span></div>
              <div className={s.img}>
                <span className={s.floor} />
                <Image src="/img/products/aed-philips.png" alt="Philips HeartStart AED" width={400} height={400} className={s.prod} style={{ left: "2%", bottom: "9%", width: "42%", height: "auto" }} />
                <Image src="/img/products/aed-zoll.png" alt="ZOLL AED Plus" width={400} height={400} className={s.prod} style={{ right: "2%", bottom: "8%", width: "40%", height: "auto" }} />
                <Image src="/img/products/aed-cardiac-science.png" alt="Cardiac Science Powerheart G5 AED" width={400} height={400} className={s.prod} style={{ left: "27%", bottom: "5%", width: "46%", height: "auto", zIndex: 2 }} />
              </div>
              <div className={s.bot}><p>100% original AEDs from Philips, ZOLL, Cardiac Science and more.</p><span className={s.go}>Shop on BuyAEDIndia.com <Arrow /></span></div>
            </a>
          </Reveal>
          <Reveal className={s.p} delay={0.16}>
            <Link href="/solutions" className={s.card}>
              <div className={s.top}><span className={s.w}>Manage.</span><span className={s.sub}>Every AED, always ready</span></div>
              <div className={s.img}>
                <div className={s.dash}>
                  <div className={s.chrome}><i /><i /><i /></div>
                  <Image src="/img/products/aedsmartx-dashboard.png" alt="AEDSmartx dashboard showing AEDs, inspections and expiring devices" width={1280} height={760} style={{ width: "100%", height: "auto" }} />
                </div>
              </div>
              <div className={s.bot}><p>AEDSmartx tracks every inspection and expiry, across every site.</p><span className={s.go}>See our software <Arrow /></span></div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
