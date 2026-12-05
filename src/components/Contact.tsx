"use client";
import Image from "next/image";
import { useState } from "react";
import { site } from "@/lib/site";
import s from "./Contact.module.css";

// What people ask us for, each shown by the real thing.
const needs = [
  { label: "CPR & AED training", img: "/img/trainings/prog-cpr.png", w: 856, h: 1000, k: "nCpr" },
  { label: "AEDs & accessories", img: "/img/products/aed-philips.png", w: 450, h: 408, k: "nAed" },
  { label: "Fire safety", img: "/img/products/extinguisher.png", w: 305, h: 691, k: "nFire" },
  { label: "Emergency kits", img: "/img/products/trauma-kit-red.png", w: 648, h: 382, k: "nKit" },
  { label: "AEDSmartx software", img: "/img/products/aedsmartx-tile.jpg", w: 608, h: 376, k: "nSoft" },
  { label: "On-site health camp", img: "/img/trainings/prog-healthcamp-ours.png", w: 681, h: 725, k: "nCamp" },
];
const faces = ["tapash", "nisha", "pratyasha", "yoganand"];

const I = {
  call: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />,
  wa: <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.4Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  pin: <><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="10" r="2.5" /></>,
};
const Ico = ({ d }: { d: React.ReactNode }) => (
  <i aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{d}</svg></i>
);
const Star = () => (<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.6l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" /></svg>);
const Check = ({ w = 13 }: { w?: number }) => (<svg width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>);

export default function Contact({ heading = "h2", lines = true }: { heading?: "h1" | "h2"; lines?: boolean }) {
  const H = heading;
  const [sel, setSel] = useState<Record<number, boolean>>({ 0: true });
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [errs, setErrs] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("company_website")) return; // honeypot
    const v = (k: string) => String(fd.get(k) || "").trim();
    const next: Record<string, string> = {};
    if (!v("name")) next.name = "Please add your name.";
    if (!v("organization")) next.organization = "Please add your organisation.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) next.email = "Please add a valid email.";
    if (!v("address")) next.address = "Please add your city.";
    setErrs(next);
    if (Object.keys(next).length) {
      (form.querySelector(`[name="${Object.keys(next)[0]}"]`) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    const body = {
      name: v("name"), organization: v("organization"), email: v("email"), phone: v("phone"), address: v("address"), message: v("message"),
      needs: needs.filter((_, k) => sel[k]).map((n) => n.label),
      page: typeof window !== "undefined" ? window.location.pathname : "",
    };
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      setStatus(r.ok ? "ok" : "err");
      if (r.ok) form.reset();
    } catch {
      setStatus("err");
    }
  }

  const clear = (name: string) => errs[name] && setErrs({ ...errs, [name]: "" });
  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement>, wide = false) => (
    <div className={`${s.f} ${wide ? s.wide : ""}`}>
      <label htmlFor={`ct-${name}`}>{label}</label>
      <input id={`ct-${name}`} name={name} {...props} aria-invalid={!!errs[name]} aria-describedby={errs[name] ? `ct-${name}-e` : undefined} onInput={() => clear(name)} />
      {errs[name] && <span className={s.err} id={`ct-${name}-e`}>{errs[name]}</span>}
    </div>
  );

  return (
    <section id="contact" className={`${s.root} ${heading === "h1" ? s.lead : ""}`} aria-labelledby="contact-h">
      <div className="wrap">
        <div className={`${s.top} ${lines ? s.topWide : ""}`}>
          <H id="contact-h" className={s.h2}>Let&apos;s make your workplace <span>ready.</span></H>
          {lines ? (
            <div className={s.lines}>
              <a href={`tel:${site.phones[0]}`}><Ico d={I.call} /><span><small>Call</small>{site.phoneDisplay}</span></a>
              <a href="https://wa.me/919356080806" target="_blank" rel="noopener"><Ico d={I.wa} /><span><small>WhatsApp</small>+91 93560 80806</span></a>
              <a href={`mailto:${site.emails.sales}`}><Ico d={I.mail} /><span><small>Email</small>{site.emails.sales}</span></a>
              <a href={site.google.maps} target="_blank" rel="noopener"><Ico d={I.pin} /><span><small>Visit</small>{site.address.street}, {site.address.locality}</span></a>
            </div>
          ) : (
            <div className={s.team}>
              <p><b>Your enquiry goes straight to our Pune team.</b> Prefer to speak now?</p>
              <div className={s.quick}>
                <a className={`${s.qb} ${s.qwa}`} href="https://wa.me/919356080806" target="_blank" rel="noopener">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3Z" /></svg>
                  WhatsApp us
                </a>
                <a className={s.qb} href={`tel:${site.phones[0]}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I.call}</svg>
                  {site.phoneDisplay}
                </a>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={onSubmit} className={s.card} aria-label="Request a proposal" noValidate>
          <fieldset className={s.needs}>
            <legend className={s.step}><b>1</b>What do you need?<small>Choose any</small></legend>
            <div className={s.tiles}>
              {needs.map((n, k) => {
                const on = !!sel[k];
                return (
                  <button key={n.label} type="button" className={`${s.tile} ${s[n.k]} ${on ? s.on : ""}`} aria-pressed={on} onClick={() => setSel({ ...sel, [k]: !on })}>
                    <span className={s.tl}>{n.label}</span>
                    <span className={s.ck} aria-hidden="true"><Check /></span>
                    <Image className={s.ti} src={n.img} alt="" width={n.w} height={n.h} sizes="240px" />
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className={s.details}>
            <p className={s.step}><b>2</b>Your details</p>
            {field("name", "Name", { placeholder: "Your full name", autoComplete: "name" })}
            {field("organization", "Organisation", { placeholder: "Company or institution", autoComplete: "organization" })}
            {field("email", "Email", { type: "email", placeholder: "name@company.com", autoComplete: "email" })}
            {field("phone", "Phone", { type: "tel", placeholder: "+91", autoComplete: "tel" })}
            {field("address", "City", { placeholder: "City and office address", autoComplete: "street-address" }, true)}
            <div className={`${s.f} ${s.wide}`}>
              <label htmlFor="ct-message">Anything else? <em>Optional</em></label>
              <textarea id="ct-message" name="message" rows={2} placeholder="Number of people, sites or preferred dates" />
            </div>
            <input name="company_website" tabIndex={-1} autoComplete="off" className={s.hp} aria-hidden="true" />
          </div>

          <div className={s.foot}>
            <a className={s.rate} href="/customer-reviews">
              <span className={s.faces} aria-hidden="true">{faces.map((k) => <Image key={k} src={`/img/reviews/${k}.jpg`} alt="" width={36} height={36} />)}</span>
              <span className={s.rateTx}><span className={s.stars}><Star /><Star /><Star /><Star /><Star /></span><span><b>{site.google.rating}</b> from {site.google.reviews} Google reviews</span></span>
            </a>
            {status === "err" && <p className={s.bad} role="status">Something went wrong. Please call {site.phoneDisplay}.</p>}
            <button className="btn" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Request a proposal"}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>

          {status === "ok" && (
            <div className={s.thanks} role="status">
              <span className={s.tick}><Check w={34} /></span>
              <p className={s.tkH}>Request received.</p>
              <p>Our Pune team will get back to you shortly.</p>
              <button type="button" className={s.again} onClick={() => setStatus("idle")}>Send another request</button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
