import type { Metadata } from "next";
import "./about.css";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { Journey } from "./AboutInteractive";
import { TeamLineup, Count } from "./TeamLineup";
import { TenMinutes } from "./TenMinutes";

export const metadata: Metadata = pageMeta({
  title: "About Us: Our Story, Mission and Team",
  description:
    "Founded in Pune in 2011, Think Health makes India and South Asia emergency-ready with AHA-certified CPR & AED training, original AEDs and readiness software. Meet the team.",
  path: "/about-us",
});


const Star = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" /></svg>
);

const awards: [string, string][] = [
  ["Ritz-Carlton, Bangalore", "First aid & CPR training"],
  ["Courtyard by Marriott", "Mumbai International Airport"],
  ["208 CoBRA battalion", "From officers and other ranks"],
  ["Surakshit Pune Awards 2024", "Gold sponsor"],
  ["OSAC India AGM 2023", "Certificate of appreciation"],
  ["BSNL Executives' Association", "CPR training, Pune"],
  ["Marriott", "With thanks"],
  ["Surakshit Awards Pune 2025", "Gold sponsor"],
  ["Sustainability Innovator Award", "Sumit Shah, New Delhi"],
  ["ICES, Cyber & Electronic Security", "Sumit Shah, speaker"],
  ["Bharat Vikas Parishad", "With honour"],
  ["Edvance Preschools", "First aid training"],
  ["Trauma & AED program", "With thanks, 2018"],
  ["Surakshit Awards Pune 2025", "Certificate of appreciation"],
];

export default function AboutPage() {
  return (
    <div className="abp">
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "About us", path: "/about-us" }]),
          { "@context": "https://schema.org", "@type": "Person", name: "Sumit Shah", jobTitle: "Founder & CEO", worksFor: { "@id": site.url + "/#org" }, image: site.url + "/img/about/sumit-founder.jpg" },
        ]}
      />


      <section className="tm" aria-labelledby="team-h">
        {/* the proof behind the people: years of real work, drifting past in black and white */}
        <div className="tm-wall" aria-hidden="true">
          {[0, 1, 2].map((r) => (
            <div key={r} className={`tm-row r${r}`}>
              {[0, 1].map((dup) => (
                <div key={dup} className="tm-set">
                  {Array.from({ length: 8 }, (_, k) => {
                    const n = String(r * 8 + k).padStart(2, "0");
                    return <img key={n} src={`/img/about/wall/w${n}.jpg`} alt="" width="540" height="360" decoding="async" style={{ animationDelay: `${((r * 8 + k) * 7.3) % 46}s` }} />;
                  })}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="w">
        <div className="tm-hd">
          <h1 id="team-h"><span className="w1">The people behind</span> <span className="w2"><Count to={75000} />+<small> rescuers.</small></span></h1>
        </div>
        <div className="tm-stage"><TeamLineup /></div>
        <p className="tm-proof">Since 2011<i />250+ organisations<i />India, Nepal, Sri Lanka &amp; Maldives<i />{site.google.rating}★ on Google</p>
      </div></section>

      <section className="fn" aria-labelledby="fn-h">
        <img className="fn-cut" src="/img/about/sumit-cutout.webp" alt="Sumit Shah, Founder and CEO of Think Health" loading="lazy" />
        <div className="w fn-g">
          <div className="fn-t">
            <h2 id="fn-h" className="sr-only">A note from our founder</h2>
            <p className="fn-lead">&ldquo;Like most people, I had never even heard of CPR, let alone how to perform it.&rdquo;</p>
            <div className="fn-body">
              <p>In 2006 I saw someone collapse, and I saw everyone around him freeze. Nobody knew what to do, and neither did I. That feeling never left me.</p>
              <p>In 2008 I took my first CPR class. It showed me how much a little knowledge and a little practice can do: ordinary people doing something extraordinary in the minutes before help arrives.</p>
              <p>That is why we started Think Health in 2011. Not just to run classes, but to make readiness complete: people who are trained, equipment that is original and in place, and systems that keep every AED ready to use.</p>
              <p>More than 75,000 people have trained with us since. Every one of them is someone who will not freeze.</p>
            </div>
            <p className="fn-promise">My promise to every organisation we work with is simple. <span>When the moment comes, your people will know what to do.</span></p>
            <div className="fn-sign">
              <img src="/img/about/sumit-signature.png" alt="Signature of Sumit Shah" width="240" height="40" loading="lazy" />
              <div><b>Sumit Shah</b><span>Founder &amp; CEO, Think Health</span></div>
            </div>
          </div>
        </div>
      </section>


      <TenMinutes />

      <Journey />

      <section className="aw" aria-labelledby="aw-h">
        <div className="w"><h2 id="aw-h">Honoured by the people we protect.</h2></div>
        <div className="aw-rail">
          <div className="aw-track">
            {[0, 1].map((dup) => (
              <ul key={dup} className="aw-set" aria-hidden={dup === 1 || undefined}>
                {awards.map(([who, what], k) => (
                  <li key={k}>
                    <span className="aw-ph"><img src={`/img/about/awards/a${String(k).padStart(2, "0")}.jpg`} alt={dup ? "" : `${who}: ${what}`} loading="lazy" decoding="async" /></span>
                    <b>{who}</b>
                    <span>{what}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className="ac2" aria-labelledby="acc-h">
        <div className="w">
          <div className="ac2-h">
            <h2 id="acc-h">Certified by the bodies <span>that set the standard.</span></h2>
            <a className="ac2-g" href="/customer-reviews"><b>{site.google.rating}</b><span className="stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((k) => <Star key={k} />)}</span><span>{site.google.reviews} Google reviews</span></a>
          </div>
          <ul className="ac2-b">
            {[
              ["/img/certs/aha.png", "American Heart Association", "Authorized Training Center"],
              ["/img/certs/iso-9001.png", "ISO 9001:2015", "Certified company"],
              ["/img/certs/msme.png", "MSME", "Recognised by the Govt. of India"],
              ["/img/certs/make-in-india.png", "Make in India", "Proudly aligned"],
            ].map(([src, n, d]) => (
              <li key={n}><span className="ac2-l"><img src={src} alt={n} /></span><b>{n}</b><span>{d}</span></li>
            ))}
          </ul>
        </div>
      </section>

    </div>
  );
}
