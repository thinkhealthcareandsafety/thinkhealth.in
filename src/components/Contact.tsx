"use client";
import Image from "next/image";
import { useState } from "react";
import { site } from "@/lib/site";
import s from "./Contact.module.css";

const opts = ["CPR & AED Training", "AEDs & accessories", "Fire safety", "Emergency kits", "AEDSmartx software", "Onsite health camp"];
export default function Contact({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const H = heading;
  const [sel, setSel] = useState<Record<number, boolean>>({ 0: true });
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");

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
          <aside className={s.fig}>
            <Image src="/img/gallery/aed-198.jpg" alt="Think Health trainers running a CPR and AED rescue drill with hotel staff" fill sizes="(max-width: 960px) 100vw, 46vw" style={{ objectFit: "cover", objectPosition: "38% 50%" }} />
            <div className={s.figShade} />
            <div className={s.figIn}>
              <p className={s.rate}><b>{site.google.rating}</b><span><span className={s.stars} aria-hidden="true">★★★★★</span>{site.google.reviews} Google reviews</span></p>
              <dl className={s.lines}>
                <div><dt>Call</dt><dd><a href={`tel:${site.phones[0]}`}>{site.phoneDisplay}</a></dd></div>
                <div><dt>WhatsApp</dt><dd><a href="https://wa.me/919356080806" target="_blank" rel="noopener">+91 93560 80806</a></dd></div>
                <div><dt>Email</dt><dd><a href={`mailto:${site.emails.sales}`}>{site.emails.sales}</a></dd></div>
                <div><dt>Visit</dt><dd>{site.address.street}, {site.address.locality} {site.address.postalCode}</dd></div>
              </dl>
            </div>
          </aside>
          <div className={s.right}>
            <div className={s.intro}>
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
                        onClick={() => setSel({ ...sel, [k]: !on })}>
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
        <p className={s.emerg}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
          In a medical emergency, call <strong>112</strong> first, then start CPR.
        </p>
      </div>
    </section>
  );
}
