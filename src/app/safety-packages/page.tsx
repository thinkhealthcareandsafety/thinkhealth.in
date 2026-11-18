import type { Metadata } from "next";
import "./packages.css";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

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
<div className="pkp">

<div className="w">

<section className="hero" aria-label="Safety packages">
<div>
<h1 className="h1" id="pk-h1">Everything to be ready. <span className="b">In one package.</span></h1>
<p className="lead">AEDs, first-aid and fire safety equipment, certified training and readiness software, bundled for your workplace and installed by our team.</p>
<div className="row"><a className="btn" href="#packages">Compare packages <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a><a className="lnk" href="/contact-us">Talk to an expert</a></div>
</div>
<div className="stage" aria-hidden="true">
<span className="floor"></span>
<img src="/img/products/trauma-bag-blue.webp" alt="" style={{ left: "2%", bottom: "40px", width: "40%" }} />
<img src="/img/trainings/prog-fire.webp" alt="" style={{ right: "1%", bottom: "40px", width: "34%" }} />
<img src="/img/products/aed-philips.webp" alt="" style={{ left: "34%", bottom: "46px", width: "22%", zIndex: "2" }} />
<img src="/img/products/aed-cardiac-science.webp" alt="" style={{ left: "47%", bottom: "40px", width: "24%", zIndex: "3" }} />
</div>
</section>
</div>

<section className="w tiers" id="packages" aria-label="Packages">
<div className="sec-h"><h2>Pick a package. <span className="b">We do the rest.</span></h2><p>Each package includes delivery, installation, signage and training. Sizes can be adjusted to your team and sites.</p></div>
<div className="tg">

<article className="t">
<h3>Essential</h3>
<div className="for">Offices and clinics, up to 50 people</div>
<div className="pics"><img src="/img/products/aed-philips.webp" alt="" style={{ left: "18%", width: "30%" }} /><img src="/img/products/trauma-bag-blue.webp" alt="" style={{ right: "10%", width: "44%" }} /></div>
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
<div className="pics"><img src="/img/products/aed-zoll.webp" alt="" style={{ left: "6%", width: "27%" }} /><img src="/img/products/aed-cardiac-science.webp" alt="" style={{ left: "28%", width: "28%", zIndex: "2" }} /><img src="/img/products/trauma-kit-red.webp" alt="" style={{ right: "4%", width: "40%" }} /></div>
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
<div className="pics"><img src="/img/products/aed-philips.webp" alt="" style={{ left: "6%", width: "26%" }} /><img src="/img/products/aed-zoll.webp" alt="" style={{ left: "30%", width: "26%", zIndex: "2" }} /><img src="/img/trainings/prog-fire.webp" alt="" style={{ right: "4%", width: "38%" }} /></div>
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

<section className="w cmp" aria-label="Compare packages">
<h3>Compare at a glance</h3>
<div className="tw"><table>
<thead><tr><th scope="col"></th><th scope="col">Essential</th><th scope="col" className="hot">Workplace Pro</th><th scope="col">Hospitality Premium</th></tr></thead>
<tbody>
<tr><td>Original AEDs (Philips, ZOLL, Cardiac Science)</td><td className="y">1</td><td className="y hot">Multiple</td><td className="y">Multiple</td></tr>
<tr><td>First-aid and trauma kits</td><td className="y">✓</td><td className="y hot">✓</td><td className="y">✓</td></tr>
<tr><td>Fire extinguishers and blankets</td><td className="y">✓</td><td className="y hot">✓ + EV blankets</td><td className="y">✓</td></tr>
<tr><td>AHA CPR &amp; AED training</td><td className="y">✓</td><td className="y hot">✓</td><td className="y">✓</td></tr>
<tr><td>First aid, fire and evacuation training</td><td className="n">–</td><td className="y hot">✓</td><td className="y">✓</td></tr>
<tr><td>Emergency Response Team training</td><td className="n">–</td><td className="n hot">–</td><td className="y">✓</td></tr>
<tr><td>AEDSmartx</td><td className="y">✓</td><td className="y hot">✓</td><td className="y">✓</td></tr>
<tr><td>ActionReadyX and GateSmartX</td><td className="n">–</td><td className="n hot">–</td><td className="y">✓</td></tr>
<tr><td>Annual readiness audit</td><td className="n">–</td><td className="y hot">✓</td><td className="y">✓</td></tr>
</tbody>
</table></div>
</section>

<section className="cus" id="quote" aria-label="Custom packages"><div className="w">
<div>
<h2>Multiple sites? <span>We'll build your package.</span></h2>
<p>For campuses, chains and multi-city teams, we survey your sites and design one package that covers everything, with one point of contact.</p>
<div className="row"><a className="btn lt" href="/contact-us">Request a site survey</a><a className="btn" href="tel:+918007700006" style={{ background: "transparent", border: "1px solid rgba(255,255,255,.3)" }}>+91 80077 00006</a></div>
</div>
<ul>
<li>Free site survey <span>AED placement and risk check</span></li>
<li>Delivery and installation <span>Across India</span></li>
<li>Training at your site <span>AHA-certified instructors</span></li>
<li>Ongoing readiness <span>Software, audits and refills</span></li>
</ul>
</div></section>

</div>
    </>
  );
}
