"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import s from "./Contact.module.css";

const opts = ["CPR & AED Training", "AEDs & accessories", "Fire safety", "Emergency kits", "AEDSmartx software", "Onsite health camp"];
const caps = [
  "Our AHA-certified training team, Pune.",
  "Original AEDs from Philips, ZOLL and Cardiac Science, via BuyAEDIndia.com.",
  "Hands-on fire safety and evacuation training.",
  "Trauma bags and emergency kits, ready for any site.",
  "AEDSmartx: every AED, inspection and expiry in one dashboard.",
  "Onsite health camps with preventive check-ups.",
];

function Visual({ k }: { k: number }) {
  switch (k) {
    case 0:
      return <Image src="/img/trainings/trainings-hero-team.png" alt="Think Health trainers practising CPR on a manikin" fill sizes="(max-width: 960px) 100vw, 50vw" style={{ objectFit: "contain", objectPosition: "bottom center" }} />;
    case 1:
      return (
        <>
          <span className={s.floor} />
          <Image src="/img/products/aed-philips.png" alt="Philips HeartStart AED" width={400} height={400} className={s.prod} style={{ left: "4%", bottom: "14%", width: "38%" }} />
          <Image src="/img/products/aed-zoll.png" alt="ZOLL AED Plus" width={400} height={400} className={s.prod} style={{ right: "4%", bottom: "13%", width: "36%" }} />
          <Image src="/img/products/aed-cardiac-science.png" alt="Cardiac Science Powerheart G5 AED" width={400} height={400} className={s.prod} style={{ left: "29%", bottom: "9%", width: "42%", zIndex: 2 }} />
        </>
      );
    case 2:
      return <Image src="/img/home/fire-trainers.png" alt="Think Health trainers demonstrating a fire extinguisher" fill sizes="(max-width: 960px) 100vw, 50vw" style={{ objectFit: "contain", objectPosition: "bottom center" }} />;
    case 3:
      return (
        <>
          <span className={s.floor} />
          <Image src="/img/products/trauma-bag-blue.png" alt="Blue trauma bag" width={500} height={500} className={s.prod} style={{ left: "6%", bottom: "12%", width: "44%" }} />
          <Image src="/img/products/trauma-kit-red.png" alt="Red trauma kit" width={600} height={500} className={s.prod} style={{ left: "40%", bottom: "9%", width: "56%", zIndex: 2 }} />
        </>
      );
    case 4:
      return (
        <div className={s.dash}>
          <Image src="/img/products/aedsmartx-dashboard.png" alt="AEDSmartx dashboard" width={1280} height={760} style={{ width: "100%", height: "auto" }} />
        </div>
      );
    default:
      return <Image src="/img/home/program-healthcamp.jpg" alt="Doctor checking an employee's blood pressure at an onsite health camp" fill sizes="(max-width: 960px) 100vw, 50vw" style={{ objectFit: "cover" }} />;
  }
}

export default function Contact({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const H = heading;
  const [sel, setSel] = useState<Record<number, boolean>>({ 0: true });
  const [last, setLast] = useState(0);
  const [peek, setPeek] = useState<number | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const touched = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (!touched.current) setLast((x) => (x + 1) % 6);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const show = peek ?? last;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("company_website")) return; // honeypot
    setStatus("sending");
    const body = {
      name: fd.get("name"),
      organization: fd.get("organization"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      address: fd.get("address"),
      needs: opts.filter((_, k) => sel[k]),
      page: typeof window !== "undefined" ? window.location.pathname : "",
    };
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      setStatus(r.ok ? "ok" : "err");
      if (r.ok) e.currentTarget?.reset?.();
    } catch {
      setStatus("err");
    }
  }

  return (
    <section id="contact" className={s.root} aria-labelledby="contact-h">
      <div className="wrap">
        <div className={s.grid}>
          <figure className={s.fig}>
            <div className={s.photo} aria-live="polite">
              {opts.map((_, k) => (
                <div key={k} className={s.v} style={{ opacity: k === show ? 1 : 0 }} aria-hidden={k !== show}>
                  <Visual k={k} />
                </div>
              ))}
            </div>
            <figcaption>{caps[show]}</figcaption>
          </figure>
          <div className={s.right}>
            <div className={s.intro}>
              <p className={s.eb}>Get in touch</p>
              <H id="contact-h" className={`h-display ${s.h2}`}>Let&apos;s make your workplace <span className="accent">ready.</span></H>
              <p>Tell us what you need and we&apos;ll reply with a tailored proposal.</p>
            </div>
            <form onSubmit={onSubmit} className={s.form} aria-label="Request a proposal">
              <fieldset className={s.fs}>
                <legend className={s.q}>What do you need?</legend>
                <div className={s.opts}>
                  {opts.map((label, k) => {
                    const on = !!sel[k];
                    return (
                      <button key={label} className={s.opt} type="button" role="checkbox" aria-checked={on}
                        onClick={() => { touched.current = true; setSel({ ...sel, [k]: !on }); if (!on) setLast(k); }}
                        onMouseEnter={() => { touched.current = true; setPeek(k); }} onFocus={() => { touched.current = true; setPeek(k); }} onMouseLeave={() => setPeek(null)}>
                        <span className={`${s.box} ${on ? s.boxOn : ""}`}>{on && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>}</span>
                        {label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <div className={s.fields}>
                <label className={s.f}>Name *<input name="name" required placeholder="Your full name" autoComplete="name" /></label>
                <label className={s.f}>Organization *<input name="organization" required placeholder="Company or institution" autoComplete="organization" /></label>
                <label className={s.f}>Email *<input name="email" type="email" required placeholder="name@company.com" autoComplete="email" /></label>
                <label className={s.f}>Phone<input name="phone" type="tel" placeholder="+91" autoComplete="tel" /></label>
                <label className={`${s.f} ${s.wide}`}>City and address *<input name="address" required placeholder="Office address and city" autoComplete="street-address" /></label>
                <input name="company_website" tabIndex={-1} autoComplete="off" className={s.hp} aria-hidden="true" />
              </div>
              <div className={s.sub}>
                <button className="btn" type="submit" disabled={status === "sending"} style={{ height: 56, padding: "0 28px", fontSize: 16 }}>
                  {status === "sending" ? "Sending…" : "Request a proposal"}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
                <span role="status" className={s.msg}>
                  {status === "ok" && "Thanks! Our team will get back to you shortly."}
                  {status === "err" && <>Something went wrong. Please call <a href={`tel:${site.phones[0]}`}>{site.phoneDisplay}</a>.</>}
                  {status === "idle" && "We never share your details."}
                </span>
              </div>
            </form>
          </div>
        </div>
        <div className={s.strip}>
          <a className={s.cell} href="https://wa.me/919356080806" target="_blank" rel="noopener"><span>WhatsApp</span><strong>+91 93560 80806</strong></a>
          <a className={s.cell} href={`tel:${site.phones[0]}`}><span>Call</span><strong>{site.phoneDisplay}</strong></a>
          <a className={s.cell} href={`mailto:${site.emails.training}`}><span>Email</span><strong>{site.emails.training}</strong></a>
          <div className={s.cell}><span>Visit</span><strong className={s.addr}>{site.address.street}, {site.address.locality} {site.address.postalCode}</strong></div>
        </div>
        <p className={s.emerg}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
          In a medical emergency, call <strong>112</strong> first, then start CPR.
        </p>
      </div>
    </section>
  );
}
