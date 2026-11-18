import type { Metadata } from "next";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import Contact from "@/components/Contact";
import s from "@/components/Page.module.css";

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
      <Contact heading="h1" />
      <section className="wrap" aria-labelledby="visit-h">
        <h2 id="visit-h" className="sr-only">Visit or call us</h2>
        <div className={s.rows}>
          <div className={s.row}>
            <h3>Head office</h3>
            <div>
              <p>{a.street}, {a.locality}, {a.region} {a.postalCode}</p>
              <p><a href={site.google.maps} target="_blank" rel="noopener">Get directions</a></p>
            </div>
          </div>
          <div className={s.row}>
            <h3>Opening hours</h3>
            <div><p>Monday to Friday, 9 am to 6 pm</p><p>Saturday, 9 am to 4 pm</p></div>
          </div>
          <div className={s.row}>
            <h3>Phone</h3>
            <div><p>{site.phones.map((p, i) => <span key={p}>{i > 0 && " · "}<a href={`tel:${p}`}>{fmt(p)}</a></span>)}</p></div>
          </div>
          <div className={s.row}>
            <h3>Email</h3>
            <div>
              <p><a href={`mailto:${site.emails.sales}`}>{site.emails.sales}</a> for packages and equipment</p>
              <p><a href={`mailto:${site.emails.training}`}>{site.emails.training}</a> for training batches</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
