import type { Metadata } from "next";
import Image from "next/image";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import InspectorScan from "./InspectorScan";
import s from "./solutions.module.css";

export const metadata: Metadata = pageMeta({
  title: "AI-Powered Safety Software: AEDSmartx, GateSmartX, ActionReadyX",
  description:
    "Software that keeps workplaces emergency-ready: AED tracking with AEDSmartx, free AI AED inspection, GateSmartX visitor management and ActionReadyX ERT readiness.",
  path: "/solutions",
  image: "/img/products/aedsmartx-dashboard.png",
});

const Arrow = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
);

const products = [
  {
    id: "aedsmartx", name: "AEDSmartx", tag: "AED program management", url: site.sister.aedsmartx, domain: "aedsmartx.com",
    line: "Every AED, every site, always ready.",
    desc: "One dashboard for every defibrillator you own: where it is, when it was last inspected, and what expires next. Alerts arrive before anything lapses, so no AED fails when it matters.",
    points: ["Device, site and placement records", "Inspection history with pass and fail", "Expiry alerts for pads and batteries"],
    cta: "Start a free trial", img: "/img/products/aedsmartx-detail.jpg", w: 1657, h: 604, alt: "AEDSmartx showing 17 of 17 AEDs ready and the devices that need an inspection",
  },
  {
    id: "inspector", name: "AEDSmartx Inspector", tag: "Free AI inspection", url: site.sister.inspector, domain: "inspector.aedsmartx.com", badge: "Free",
    line: "Is your AED ready to save a life?",
    desc: "Photograph six things on any defibrillator. Our AI reads every label and tells you whether the device would work in an emergency, then emails a PDF report in about three minutes.",
    points: ["No charge, no app to install", "Six photos, about three minutes", "PDF report to your inbox"],
    cta: "Inspect an AED free", img: "/img/ai/inspector-shot.jpg", w: 840, h: 550, alt: "AEDSmartx Inspector asking for six photos of an AED", dark: true,
  },
  {
    id: "gatesmartx", name: "GateSmartX", tag: "Visitor and gate management", url: site.sister.gatesmartx, domain: "gatesmartx.com",
    line: "Every gate. One calm system.",
    desc: "Visitors, events, material and couriers, approved on WhatsApp in one tap and visible live at every gate. Your security desk always knows who is on the premises.",
    points: ["One-tap approvals on WhatsApp", "Live headcount at every gate", "Visitors, events, material and couriers"],
    cta: "Book a demo", img: "/img/ai/gatesmartx-ui.jpg", w: 1200, h: 358, alt: "GateSmartX main gate screen with a visitor and the people on premises",
  },
  {
    id: "actionreadyx", name: "ActionReadyX", tag: "Emergency response", url: "/contact-us", domain: "by GateSmartX", badge: "New",
    line: "Who can respond right now?",
    desc: "A live board of your emergency response team, one-tap evacuation alerts and a live muster count. Built for hotels, malls and large campuses.",
    points: ["Live ERT board", "One-tap evacuation", "Every person accounted for"],
    cta: "Request a demo", img: "/img/ai/actionreadyx.jpg", w: 1600, h: 900, alt: "ActionReadyX muster board showing 48 of 52 people safe and an evacuate-now alert",
  },
];

export default function SolutionsPage() {
  return (
    <div className={s.page}>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Software", path: "/solutions" }]),
          ...products.map((p) => ({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: p.name,
            url: p.url.startsWith("http") ? p.url : `${site.url}/solutions#${p.id}`,
            description: p.desc,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            publisher: { "@id": site.url + "/#org" },
          })),
        ]}
      />

      <section className={s.hero} aria-labelledby="sw-h1">
        <h1 id="sw-h1" className="sr-only">Think Health software: AEDSmartx, AEDSmartx Inspector, GateSmartX and ActionReadyX</h1>
        <div className={s.stage}>
          <p className={s.word} aria-hidden="true">SOFTWARE</p>
          <div className={s.heroShot}>
            <Image src="/img/products/aedsmartx-dashboard.png" alt="AEDSmartx dashboard showing AED readiness, overdue inspections and quick actions" width={1919} height={946} priority sizes="(max-width: 900px) 92vw, 900px" style={{ width: "100%", height: "auto" }} />
          </div>
        </div>
      </section>

      {products.map((p, i) => (
        <section key={p.id} id={p.id} className={`${s.ch} ${i % 2 ? s.flip : ""}`} aria-labelledby={`${p.id}-h`}>
          <div className={`wrap ${s.chIn}`}>
            <div className={s.txt}>
              <p className={s.tag}>{p.tag}{p.badge && <b>{p.badge}</b>}</p>
              <h2 id={`${p.id}-h`}>{p.name}</h2>
              <p className={s.line}>{p.line}</p>
              <p className={s.desc}>{p.desc}</p>
              <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className={s.ctas}>
                <a className="btn" href={p.url} {...(p.url.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{p.cta} <Arrow /></a>
                <span>{p.domain}</span>
              </div>
            </div>
            {p.id === "inspector" ? (
              <InspectorScan />
            ) : (
              <div className={`${s.shot} ${p.dark ? s.shotDark : ""}`}>
                <Image src={p.img} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 900px) 92vw, 680px" style={{ width: "100%", height: "auto" }} />
              </div>
            )}
          </div>
        </section>
      ))}

    </div>
  );
}
