import type { Metadata } from "next";
import Image from "next/image";
import "./trainings.css";
import { pageMeta, breadcrumbLd, courseLd, faqLd } from "@/lib/seo";
import { programs } from "@/lib/programs";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { BookingForm, Clock, PickProvider, ProgramPosters, WhyTrain } from "./TrainingsInteractive";

export const metadata: Metadata = pageMeta({
  title: "Workplace CPR, AED, First Aid & Fire Safety Training",
  description:
    "AHA-certified CPR & AED, first aid, trauma & triage, fire safety and self-defense training delivered at your site across India. Book a training for your team today.",
  path: "/trainings",
});

const faqs = [
  { q: "Are your CPR & AED courses certified?", a: "Yes. Our CPR & AED courses follow the latest American Heart Association (AHA) guidelines and are delivered by AHA-certified instructors." },
  { q: "Do you train at our office or site?", a: "Yes. We deliver hands-on training onsite at offices, plants, hotels, campuses and field sites across India and South Asia." },
  { q: "How many people can attend one session?", a: "We size batches so everyone gets hands-on practice on feedback manikins and AED trainers. Tell us your team size and we will plan the right number of batches." },
  { q: "Do participants get a certificate?", a: "Yes. Participants who complete the program receive a certificate, and AHA courses carry the recognised AHA certification." },
];

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export default function TrainingsPage() {
  return (
    <div className="trp">
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Trainings", path: "/trainings" }]), ...programs.map((p) => courseLd({ name: p.name, description: p.desc, path: `/trainings#${p.slug}` })), faqLd(faqs)]} />

      <section className="hero dk" aria-labelledby="tr-h1">
        <span className="floor" />
        <Image className="team" src="/img/trainings/trainings-hero-team.png" alt="Think Health instructor teaching a group CPR on a manikin" width={1400} height={789} priority />
        <div className="hero-t">
          <h1 id="tr-h1" className="h1"><span>Make your</span><span>workplace</span><span>rescue-ready.</span></h1>
          <p className="lead">Certified, hands-on programs from CPR &amp; AED to fire safety and trauma response, delivered at your site by Think Health instructors.</p>
          <div className="ctas"><a className="btn" href="#book">Book a training <Arrow /></a><a className="lnk" href="#programs">Explore programs</a></div>
        </div>
        <div className="facts">
          <div><b>70,000+</b>people trained</div>
          <div><b>200+</b>organisations</div>
          <div><b>AHA</b>certified courses</div>
        </div>
      </section>

      <section className="clk" aria-labelledby="clk-h"><div className="w">
        <div className="clk-h"><h2 id="clk-h">In cardiac arrest,<br /><span>the clock decides.</span></h2><p>4 in 5 cardiac arrests happen outside a hospital. Every minute without CPR cuts the chance of survival by about 10%. Watch what ten minutes of waiting does.</p></div>
        <Clock />
      </div></section>

      <PickProvider>
        <section className="pg" id="programs" aria-labelledby="pg-h"><div className="w">
          <div className="pg-h"><h2 id="pg-h">Six programs. <span className="r">One ready workplace.</span></h2><p>Certified instructors, hands-on simulation and globally approved guidelines, tailored to your industry.</p></div>
          <ProgramPosters />
        </div></section>

        <section className="why" aria-labelledby="why-h"><div className="w">
          <div className="why-h"><h2 id="why-h">Why India&apos;s best teams <span>train with us.</span></h2><p>Anyone can run a CPR class. We make sure your people can actually save a life, on the day it matters.</p></div>
          <WhyTrain />
          <div className="why-ft">
            <div><b>70,000+</b>people trained</div>
            <div><b>200+</b>corporates and government bodies</div>
            <div><b>Since 2011</b>making India emergency-ready</div>
            <div><b>AHA</b>certified courses and instructors</div>
          </div>
        </div></section>

        <section className="faq w" aria-labelledby="faq-h">
          <h2 id="faq-h">Questions, answered.</h2>
          <div className="faq-l">
            {faqs.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </section>

        <section className="bk" id="book" aria-labelledby="bk-h"><div className="w">
          <div className="side">
            <h2 id="bk-h">Book a training <span className="r">for your team.</span></h2>
            <p>Tell us about your team and we&apos;ll recommend the right program, schedule and format.</p>
            <div className="ct">
              <a href={`tel:${site.phones[0]}`}><span>Call</span>{site.phoneDisplay}</a>
              <a href={`mailto:${site.emails.training}`}><span>Email</span>{site.emails.training}</a>
              <div><span>Visit</span>{site.address.street}, {site.address.locality} {site.address.postalCode}</div>
            </div>
          </div>
          <BookingForm />
        </div></section>
      </PickProvider>
    </div>
  );
}
