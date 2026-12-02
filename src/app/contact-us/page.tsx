import type { Metadata } from "next";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import Contact from "@/components/Contact";
import s from "@/components/Page.module.css";
import v from "./Visit.module.css";
import OpenNow from "./OpenNow";
import { Inter_Tight } from "next/font/google";

const display = Inter_Tight({ subsets: ["latin"], weight: ["600"], display: "swap" });

export const metadata: Metadata = pageMeta({
  title: "Contact Us: Book CPR, AED & Safety Training",
  description:
    "Talk to Think Health in Pune about CPR & AED training, safety packages or AEDs for your workplace. Call +91 80077 00006 or email sales@thinkhealth.in.",
  path: "/contact-us",
});

const a = site.address;
const fmt = (p: string) => p.replace(/^\+91(\d{5})(\d{5})$/, "+91 $1 $2");

export default function ContactPage() {
  return (
    <div className={s.page}>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact us", path: "/contact-us" }])} />
      <Contact heading="h1" lines={false} />
      <section className={v.visit} aria-labelledby="visit-h">
        <div className={v.map}>
          <iframe title="Think Health head office on Google Maps" src="https://www.google.com/maps?q=Think+Health+CPR+AED+Training+Pimple+Saudagar+Pune&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <span className={v.tint} aria-hidden="true" />
          <span className={v.pin} aria-hidden="true" />
        </div>
        <div className={`wrap ${v.stage}`}>
          <div className={v.card}>
            <div className={v.top}><span className={v.kick}>Head office · Pune</span><OpenNow className={v.open} /></div>
            <h2 id="visit-h" className={`${v.h2} ${display.className}`}>Visit us in Pune. <span>Or we will come to you, anywhere in India.</span></h2>
            <address className={v.addr}>{a.street}, {a.locality},<br />{a.region} {a.postalCode}</address>
            <div className={v.acts}>
              <a className={v.dir} href={site.google.maps} target="_blank" rel="noopener">Get directions <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></a>
              <a className={v.call} href={`tel:${site.phones[0]}`}>Call {fmt(site.phones[0])}</a>
            </div>
            <ul className={v.rows}>
              <li><span className={v.ic}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg></span><span><small>Hours</small>Mon to Fri, 9 am to 6 pm · Sat, 9 am to 4 pm</span></li>
              <li><a href="https://wa.me/919356080806" target="_blank" rel="noopener"><span className={`${v.ic} ${v.wa}`}><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3Z" /></svg></span><span><small>WhatsApp</small>+91 93560 80806</span></a></li>
              <li><a href={`mailto:${site.emails.sales}`}><span className={v.ic}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg></span><span><small>Packages and equipment</small>{site.emails.sales}</span></a></li>
              <li><a href={`mailto:${site.emails.training}`}><span className={v.ic}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg></span><span><small>Training batches</small>{site.emails.training}</span></a></li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
