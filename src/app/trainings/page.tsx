import type { Metadata } from "next";
import Image from "next/image";
import "./trainings.css";
import { pageMeta, breadcrumbLd, courseLd, faqLd } from "@/lib/seo";
import { programs } from "@/lib/programs";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { BookingForm, Faq, PickProvider, ProgramChapters, WhyTrain } from "./TrainingsInteractive";

export const metadata: Metadata = pageMeta({
  title: "Workplace CPR, AED, First Aid & Fire Safety Training",
  description:
    "AHA-certified CPR & AED, first aid, trauma & triage, fire safety and self-defence training delivered at your site across India. Book a training for your team today.",
  path: "/trainings",
});

const faqs = [
  { q: "Are your CPR & AED courses certified?", a: "Yes. Our CPR & AED courses follow the latest American Heart Association (AHA) guidelines and are delivered by AHA-certified instructors." },
  { q: "Do you train at our office or site?", a: "Yes. We deliver hands-on training on-site at offices, plants, hotels, campuses and field sites across India and South Asia." },
  { q: "How many people can attend one session?", a: "We size batches so everyone gets hands-on practice on feedback manikins and AED trainers. Tell us your team size and we will plan the right number of batches." },
  { q: "Do participants get a certificate?", a: "Yes. Participants who complete the program receive a certificate, and AHA courses carry the recognised AHA certification." },
  { q: "Can you also supply the AEDs and kits?", a: "Yes. Through our own store, BuyAEDIndia, we supply genuine Philips, ZOLL, Cardiac Science and Defibtech AEDs, plus first-aid, trauma and fire safety kits, installed with cabinets and signage." },
  { q: "Which places do you cover?", a: "We train across India, and have run programs in Nepal, Sri Lanka and the Maldives. Our head office is in Pimple Saudagar, Pune." },
];

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export default function TrainingsPage() {
  return (
    <div className="trp">
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Training", path: "/trainings" }]), ...programs.map((p) => courseLd({ name: p.name, description: p.desc, path: `/trainings#${p.slug}` })), faqLd(faqs)]} />

      <section className="th2" aria-labelledby="tr-h1">
        <div className="th2-bg" aria-hidden="true">
          {["/img/gallery/cpr-456.jpg", "/img/gallery/aed-198.jpg", "/img/gallery/cpr-26.jpg"].map((src, i) => (
            <Image key={src} src={src} alt="" fill priority={i === 0} sizes="100vw" className="th2-s" style={{ animationDelay: `${i * 6}s` }} />
          ))}
        </div>
        <div className="th2-in">
          <h1 id="tr-h1" className="th2-h1">Make your workplace <span>rescue&#8209;ready.</span></h1>
          <p className="th2-lead">AHA-certified CPR, AED, first aid, fire and trauma training, run at your site.</p>
          <div className="th2-ctas">
            <a className="btn" href="#book">Book a training <Arrow /></a>
            <a className="th2-lnk" href="#programs">Explore programs</a>
          </div>
        </div>
        <nav className="th2-rail" aria-label="Programs">
          <ol>
            {programs.map((p, k) => (
              <li key={p.slug}><a href={`#${p.slug}`}><em>0{k + 1}</em>{p.short}</a></li>
            ))}
          </ol>
        </nav>
      </section>

      <PickProvider>
        <section className="pg" id="programs" aria-labelledby="pg-h"><div className="w">
          <div className="pg-h"><h2 id="pg-h">Six programs, run at your site.</h2><p>Certified instructors, hands-on simulation and globally recognised guidelines, tailored to your industry.</p></div>
          <ProgramChapters />
        </div></section>

        <section className="why" aria-labelledby="why-h">
          <WhyTrain />
        </section>

        <section className="fq" aria-labelledby="faq-h"><div className="w fq-in">
          <div className="fq-side">
            <h2 id="faq-h">Before you book.</h2>
            <div className="fq-ask">
              <b>Still have a question?</b>
              <p>Talk to a trainer on WhatsApp or give us a call.</p>
              <div className="fq-btns">
                <a className="fq-wa" href="https://wa.me/919356080806" target="_blank" rel="noopener">WhatsApp us</a>
                <a className="fq-call" href={`tel:${site.phones[0]}`}>Call {site.phoneDisplay}</a>
              </div>
            </div>
          </div>
          <Faq items={faqs} />
        </div></section>

        <section className="bk" id="book" aria-labelledby="bk-h"><div className="w">
          <div className="side">
            <Image className="side-bg" src="/img/gallery/cpr-456.jpg" alt="" fill sizes="(max-width: 960px) 100vw, 480px" />
            <div className="side-in">
              <h2 id="bk-h">Book a training.</h2>
              <p>Tell us about your team. We plan it with you and train on site.</p>
              <ol className="steps">
                <li><b>Tell us about your team</b><span>Programs, headcount and city.</span></li>
                <li><b>We plan it with you</b><span>Dates, batches and venue, confirmed with your quote.</span></li>
                <li><b>We train on site</b><span>Hands-on, with every manikin and AED trainer brought to you.</span></li>
              </ol>
              <div className="ct">
                <a href={`tel:${site.phones[0]}`}><i aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg></i><span><small>Call</small>{site.phoneDisplay}</span></a>
                <a href="https://wa.me/919356080806" target="_blank" rel="noopener"><i aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.4Z" /></svg></i><span><small>WhatsApp</small>+91 93560 80806</span></a>
                <a href={`mailto:${site.emails.training}`}><i aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg></i><span><small>Email</small>{site.emails.training}</span></a>
              </div>
              <a className="rate" href="/customer-reviews">
                <span className="rate-f" aria-hidden="true">{["tapash", "nisha", "pratyasha", "yoganand"].map((k) => <Image key={k} src={`/img/reviews/${k}.jpg`} alt="" width={36} height={36} />)}</span>
                <span><b>{site.google.rating} on Google</b> from {site.google.reviews} reviews</span>
              </a>
            </div>
          </div>
          <BookingForm />
        </div></section>
      </PickProvider>
    </div>
  );
}
