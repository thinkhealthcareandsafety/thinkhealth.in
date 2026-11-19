import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./about.css";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { Journey } from "./AboutInteractive";

export const metadata: Metadata = pageMeta({
  title: "About Us: Our Story, Mission and Team",
  description:
    "Founded in Pune in 2011, Think Health makes India and South Asia emergency-ready with AHA-certified CPR & AED training, original AEDs and readiness software. Meet the team.",
  path: "/about-us",
});

const team = [
  { name: "Ashish Dalal", role: "Head of Sales", img: "/img/about/team2-ashish.jpg", bio: "Leads sales with patience and a hunger to keep learning. Government of India experience behind his strategic thinking." },
  { name: "Shikha Dixit", role: "Business Development Head", img: "/img/about/team2-shikha.jpg", bio: "Builds client relationships and partnerships, matching every organisation with the right safety solution." },
  { name: "Nikita Shah", role: "Admin & Accounts Lead", img: "/img/about/team2-nikita.jpg", bio: "Six years in academic administration. Keeps operations and bookkeeping running smoothly." },
  { name: "Arti Sirohi", role: "Customer Relationship Manager", img: "/img/about/team2-arti.jpg", bio: "Leads customer relationships with sharp intuition and a structured, process-driven approach." },
  { name: "Priyanka", role: "AEDSmartx Manager", img: "/img/about/team2-priyanka.jpg", bio: "Runs AEDSmartx for our clients, keeping every AED, inspection and expiry on track across their sites." },
  { name: "Shreya Gajarmal", role: "Head of Digital Marketing", img: "/img/about/team2-shreya.jpg", bio: "Pune-born, pursuing her BBA and CA. Leads social media and design." },
];

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export default function AboutPage() {
  return (
    <div className="abp">
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "About us", path: "/about-us" }]),
          { "@context": "https://schema.org", "@type": "Person", name: "Sumit Shah", jobTitle: "Founder & CEO", worksFor: { "@id": site.url + "/#org" }, image: site.url + "/img/about/sumit-founder.jpg" },
        ]}
      />
      <section className="op" aria-labelledby="ab-h1">
        <Image className="op-img" src="/img/about/about-hero-cpr.jpg" alt="Think Health trainer giving rescue breaths on a CPR manikin" fill priority sizes="100vw" />
        <div className="op-t">
          <h1 id="ab-h1" className="h1"><span>Lives aren&apos;t lost for lack of help.</span><span>They&apos;re lost in the first few minutes.</span></h1>
          <div className="op-sub">
            <p>Most people don&apos;t know what to do when someone&apos;s heart stops. Since 2011, Think Health has been changing that across India and South Asia.</p>
            <Link className="btn" href="/trainings">Train your team <Arrow /></Link>
          </div>
        </div>
      </section>

      <Journey />

      <section className="fn" aria-labelledby="fn-h">
        <img className="fn-cut" src="/img/about/sumit-cutout.webp" alt="Sumit Shah, Founder and CEO of Think Health" loading="lazy" />
        <div className="w fn-g">
          <div className="fn-t">
            <h2 id="fn-h" className="fn-k">A note from our founder</h2>
            <p className="fn-lead">&ldquo;Like most people, I had never even heard of CPR, let alone how to perform it.&rdquo;</p>
            <div className="fn-body">
              <p>In 2006 I saw someone collapse, and I saw everyone around him freeze. Nobody knew what to do, and neither did I. That feeling never left me.</p>
              <p>In 2008 I took my first CPR class. It showed me how much a little knowledge and a little practice can do: ordinary people doing something extraordinary in the minutes before help arrives.</p>
              <p>That is why we started Think Health in 2011. Not just to run classes, but to make readiness complete: people who are trained, equipment that is original and in place, and systems that keep every AED ready to use.</p>
              <p>More than 70,000 people have trained with us since. Every one of them is someone who will not freeze.</p>
            </div>
            <p className="fn-promise">My promise to every organisation we work with is simple. <span>When the moment comes, your people will know what to do.</span></p>
            <div className="fn-sign">
              <img src="/img/about/sumit-signature.png" alt="Signature of Sumit Shah" width="240" height="40" loading="lazy" />
              <div><b>Sumit Shah</b><span>Founder &amp; CEO, Think Health</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="vis" aria-labelledby="vis-h"><div className="w">
        <div className="vis-top">
          <p className="vis-k">Our vision</p>
          <h2 id="vis-h" className="vq">A cardiac-safe <span className="r">India.</span></h2>
          <p className="vis-sub">Where every individual is empowered, every workplace is prepared, and every second truly counts.</p>
        </div>
        <ul className="vals" aria-label="Our values">
          <li><span className="vw">Educate</span><p>Lifesaving skills for individuals and organisations that go beyond compliance.</p></li>
          <li><span className="vw">Innovate</span><p>Modern technology, world-class equipment and smarter systems in every training.</p></li>
          <li><span className="vw">Acknowledge</span><p>Recognising the people, partners and communities who make tomorrow safer.</p></li>
        </ul>
      </div></section>

      <section className="tm" aria-labelledby="team-h"><div className="w">
        <div className="tm-hd">
          <h2 id="team-h">The faces you&apos;ll <span className="r">train with.</span></h2>
          <p>A Pune team of trainers, specialists and operators behind every program.</p>
        </div>
        <ul className="tm-grid">
          <li className="tm-c" tabIndex={0}>
            <div className="tm-ph"><img src="/img/about/team2-sumit.jpg" alt="Sumit Shah, Founder and CEO of Think Health" loading="lazy" />
              <p className="tm-bio">Building India&apos;s emergency readiness since his first CPR class in 2008.</p></div>
            <b>Sumit Shah</b><span>Founder &amp; CEO</span>
          </li>
          {team.map((t) => (
            <li key={t.name} className="tm-c" tabIndex={0}>
              <div className="tm-ph"><img src={t.img} alt={`${t.name}, ${t.role}`} loading="lazy" />
                <p className="tm-bio">{t.bio}</p></div>
              <b>{t.name}</b><span>{t.role}</span>
            </li>
          ))}
          <li className="tm-join">
            <p className="tm-jk">Join us</p>
            <p className="tm-jt">Want to help India get ready?</p>
            <a href="mailto:sales@thinkhealth.in?subject=Careers%20at%20Think%20Health">Send us your CV &rarr;</a>
          </li>
        </ul>
      </div></section>

      <section className="w acc" aria-labelledby="acc-h">
        <div className="acc-row">
          <h2 id="acc-h">Accredited by the bodies <span className="r">that set the standard.</span></h2>
          <div className="badges">
            <div><img src="/img/certs/aha.png" alt="American Heart Association" /><div><b>American Heart Association</b><span>Authorized Training Center</span></div></div>
            <div><img src="/img/certs/iso-9001.png" alt="ISO 9001:2015 certified" /><div><b>ISO 9001:2015</b><span>Certified company</span></div></div>
            <div><img src="/img/certs/msme.png" alt="MSME" /><div><b>MSME</b><span>Recognised by the Govt. of India</span></div></div>
            <div><img src="/img/certs/make-in-india.png" alt="Make in India" /><div><b>Make in India</b><span>Proudly aligned</span></div></div>
          </div>
        </div>
        <div className="logos">
          <p>Trusted by Fortune 500 companies, global airlines, universities, hospitals, hotels and government bodies.</p>
          <div>
            <img src="/img/logos/mercedes-benz.png" alt="Mercedes-Benz" style={{ height: 40 }} />
            <img src="/img/logos/indigo.png" alt="IndiGo" style={{ height: 20 }} />
            <img src="/img/logos/starbucks.png" alt="Starbucks" style={{ height: 38 }} />
            <img src="/img/logos/air-india-express.png" alt="Air India Express" style={{ height: 23 }} />
            <img src="/img/logos/jw-marriott.png" alt="JW Marriott" style={{ height: 31 }} />
          </div>
        </div>
      </section>

      <section className="cl" aria-labelledby="cl-h">
        <img src="/img/about/about-hero-cpr.jpg" alt="" style={{ transform: "scaleX(-1)" }} loading="lazy" />
        <div className="w">
          <h2 id="cl-h">Your team could save the next life.</h2>
          <div className="row">
            <Link className="btn" href="/contact-us">Plan your program <Arrow /></Link>
            <a className="t" href={`tel:${site.phones[0]}`}>{site.phoneDisplay}</a>
            <a className="t" href={`mailto:${site.emails.sales}`}>{site.emails.sales}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
