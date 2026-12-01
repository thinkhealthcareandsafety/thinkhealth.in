import type { Metadata } from "next";
import "./packages.css";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import PackHero from "./PackHero";

export const metadata: Metadata = pageMeta({
  title: "Workplace Safety Packages: AEDs, Kits, Training & Software",
  description:
    "Ready-to-deploy safety packages for offices, factories, hotels and campuses: original AEDs, first-aid and fire safety kits, AHA-certified training and AEDSmartx software.",
  path: "/safety-packages",
});

export default function PackagesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Safety packages", path: "/safety-packages" }])} />
<PackHero />
<div className="pkp">

<section className="w tiers" id="packages" aria-label="Packages">
<div className="sec-h"><h2>Pick a package. We do the rest.</h2><p>Each package includes delivery, installation, signage and training. Sizes can be adjusted to your team and sites.</p></div>
<div className="tg">

<article className="t">
<h3>Essential</h3>
<div className="for">Offices and clinics, up to 50 people</div>
<div className="pics"><img src="/img/products/aed-philips.webp" alt="" style={{ left: "16%", height: "62%", zIndex: 2 }} /><img src="/img/products/trauma-bag-blue.webp" alt="" style={{ left: "46%", height: "92%" }} /></div>
<div className="grp"><b>Equipment</b><ul>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>1 AED with wall cabinet and signage</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>First-aid kit</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Fire extinguisher and fire blanket</li>
</ul></div>
<div className="grp"><b>Training</b><ul>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>AHA CPR &amp; AED training for your team</li>
</ul></div>
<div className="grp"><b>Software</b><ul>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>AEDSmartx tracking</li>
</ul></div>
<span className="sp"></span>
<a className="btn" href="/contact-us">Get a quote</a>
</article>

<article className="t hot">
<span className="badge">MOST CHOSEN</span>
<h3>Workplace Pro</h3>
<div className="for">Factories, IT campuses and warehouses</div>
<div className="pics"><img src="/img/products/aed-zoll.webp" alt="" style={{ left: "6%", height: "46%", zIndex: 2 }} /><img src="/img/products/aed-cardiac-science.webp" alt="" style={{ left: "33%", height: "88%", zIndex: 1 }} /><img src="/img/products/trauma-kit-red.webp" alt="" style={{ left: "58%", height: "50%", zIndex: 2 }} /></div>
<div className="grp"><b>Equipment</b><ul>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Multiple AEDs, placed by site survey</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Trauma bag and first-aid stations</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Fire extinguishers, fire and EV blankets</li>
</ul></div>
<div className="grp"><b>Training</b><ul>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>CPR, AED and First Aid training</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Fire safety and evacuation drill</li>
</ul></div>
<div className="grp"><b>Software</b><ul>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>AEDSmartx with inspection reminders</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Annual readiness audit</li>
</ul></div>
<span className="sp"></span>
<a className="btn lt" href="/contact-us">Get a quote</a>
</article>

<article className="t">
<h3>Hospitality Premium</h3>
<div className="for">Hotels, malls and large premises</div>
<div className="pics"><img src="/img/products/aed-philips.webp" alt="" style={{ left: "4%", height: "54%", zIndex: 2 }} /><img src="/img/products/aed-zoll.webp" alt="" style={{ left: "32%", height: "42%", zIndex: 3 }} /><img src="/img/trainings/prog-fire.webp" alt="" style={{ left: "58%", height: "100%", zIndex: 1 }} /></div>
<div className="grp"><b>Equipment</b><ul>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>AEDs across floors and public areas</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Trauma, first-aid and fire safety kits</li>
</ul></div>
<div className="grp"><b>Training</b><ul>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Emergency Response Team (ERT) training</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Guest-emergency and evacuation drills</li>
</ul></div>
<div className="grp"><b>Software</b><ul>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>ActionReadyX: ERT readiness, live</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>AEDSmartx and GateSmartX</li>
</ul></div>
<span className="sp"></span>
<a className="btn" href="/contact-us">Get a quote</a>
</article>

</div>
<p className="note">Quantities and models are finalised after a free site survey. Prices on request.</p>
</section>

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
<tr><th scope="row">Original AEDs <small>Philips, ZOLL, Cardiac Science</small></th><td><b className="val">1</b></td><td className="hot"><b className="val">Multiple</b></td><td><b className="val">Multiple</b></td></tr>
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
<div className="cmp-ft"><span>Every package includes delivery, installation, signage and training.</span><a href="#quote">Need it customised? <b>Talk to our team</b></a></div>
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
<li><em>03</em><b>Delivered and installed</b><span>Across India, mounted and signed</span></li>
<li><em>04</em><b>Kept ready</b><span>Training refreshers, audits and refills, tracked live</span></li>
</ol>
</div>
</section>

</div>
    </>
  );
}
