import type { Metadata } from "next";
import "./packages.css";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import PackHero from "./PackHero";
import EvFire from "@/components/home/EvFire";
import PricingSection from "@/components/ui/pricing-section";

export const metadata: Metadata = pageMeta({
  title: "Workplace Safety Packages: AEDs, Kits, Training & Software",
  description:
    "Ready-to-deploy safety packages for offices, factories, hotels and campuses: genuine AEDs, first-aid and fire safety kits, AHA-certified training and AEDSmartx software.",
  path: "/safety-packages",
});

export default function PackagesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Safety packages", path: "/safety-packages" }])} />
<PackHero />
<PricingSection />
<EvFire />
<div className="pkp">

<section className="w cmp" aria-labelledby="cmp-h">
<h2 id="cmp-h" className="cmp-h">Compare at a glance</h2>
<div className="tw"><table>
<thead><tr>
<th scope="col" className="corner"><span>What&apos;s included</span></th>
<th scope="col"><b>Essential</b><small>Offices and clinics, up to 50 people</small><a className="cbtn" href="/contact-us">Get a quote</a></th>
<th scope="col" className="hot"><span className="rec">Most chosen</span><b>Workplace Pro</b><small>Factories, IT campuses and warehouses</small><a className="cbtn on" href="/contact-us">Get a quote</a></th>
<th scope="col"><b>Hospitality Premium</b><small>Hotels, malls and large premises</small><a className="cbtn" href="/contact-us">Talk to us</a></th>
</tr></thead>
<tbody>
<tr><th scope="row">Genuine AEDs <small>Philips, ZOLL, Cardiac Science</small></th><td><b className="val">1</b></td><td className="hot"><b className="val">Multiple</b></td><td><b className="val">Multiple</b></td></tr>
<tr><th scope="row">First-aid and trauma kits</th><td><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td><td className="hot"><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td><td><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td></tr>
<tr><th scope="row">Fire extinguishers and blankets</th><td><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td><td className="hot"><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span><span className="plus">+ EV blankets</span></td><td><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td></tr>
<tr><th scope="row">AHA CPR &amp; AED training</th><td><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td><td className="hot"><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td><td><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td></tr>
<tr><th scope="row">First aid, fire and evacuation training</th><td><span className="no" aria-label="Not included">—</span></td><td className="hot"><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td><td><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td></tr>
<tr><th scope="row">Emergency response team training</th><td><span className="no" aria-label="Not included">—</span></td><td className="hot"><span className="no" aria-label="Not included">—</span></td><td><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td></tr>
<tr><th scope="row">AEDSmartx</th><td><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td><td className="hot"><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td><td><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td></tr>
<tr><th scope="row">ActionReadyX and GateSmartX</th><td><span className="no" aria-label="Not included">—</span></td><td className="hot"><span className="no" aria-label="Not included">—</span></td><td><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td></tr>
<tr><th scope="row">Annual readiness audit</th><td><span className="no" aria-label="Not included">—</span></td><td className="hot"><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td><td><span className="ck" aria-label="Included"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></span></td></tr>
</tbody>
</table>
<div className="cmp-ft"><span>Every package includes delivery, installation, signage and training.</span><a href="#quote">Need it customised? <b>Speak to our team</b></a></div>
</div>
</section>

<section className="cus" id="quote" aria-labelledby="cus-h">
<div className="cus-map" aria-hidden="true">
<img src="/img/map/backdrop.svg" alt="" />
{[[24.6,52.4],[30,40],[38,58],[52,46],[44,30],[60,62],[34,70],[48,74],[66,40],[28,62]].map(([x,y],k)=>(<i key={k} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${k*0.35}s` }} />))}
</div>
<div className="w cus-in">
<div className="cus-t">
<p className="cus-k">For campuses, chains and multi-city teams</p>
<h2 id="cus-h">Multiple sites? <span>One package for all of them.</span></h2>
<p>We survey every site, design one plan and run it with a single point of contact.</p>
<div className="row"><a className="btn cus-go" href="/contact-us">Request a free site survey <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a><a className="cus-call" href="tel:+918007700006">+91 80077 00006</a></div>
</div>
<ol className="cus-steps">
<li><em>01</em><b>Free site survey</b><span>AED placement and risk check at every site</span></li>
<li><em>02</em><b>One plan, every site</b><span>Equipment, training and software, sized per site</span></li>
<li><em>03</em><b>Delivered and installed</b><span>Anywhere in India, mounted with signage</span></li>
<li><em>04</em><b>Maintained year-round</b><span>Refresher training, audits and refills, monitored live</span></li>
</ol>
</div>
</section>

</div>
    </>
  );
}
