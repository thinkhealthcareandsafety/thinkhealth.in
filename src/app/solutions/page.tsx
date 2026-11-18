import type { Metadata } from "next";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import Software from "@/components/Software";
import Contact from "@/components/Contact";
import s from "@/components/Page.module.css";

export const metadata: Metadata = pageMeta({
  title: "AI-Powered Safety Software: AEDSmartx, GateSmartX, ActionReadyX",
  description:
    "Software that keeps workplaces emergency-ready: AED tracking with AEDSmartx, free AI AED inspection, GateSmartX visitor management and ActionReadyX ERT readiness.",
  path: "/solutions",
  image: "/img/ai/site-aedsmartx.jpg",
});

const apps = [
  { name: "AEDSmartx", url: site.sister.aedsmartx, d: "AED program management: device, inspection and expiry tracking across sites." },
  { name: "AEDSmartx Inspector", url: site.sister.inspector, d: "Free AI inspection of an AED from a photo, with an emailed report." },
  { name: "GateSmartX", url: site.sister.gatesmartx, d: "Visitor and gate management with WhatsApp approvals." },
];

export default function SolutionsPage() {
  return (
    <div className={s.page}>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Software", path: "/solutions" }]),
          ...apps.map((a) => ({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: a.name,
            url: a.url,
            description: a.d,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            publisher: { "@id": site.url + "/#org" },
          })),
        ]}
      />
      <Software heading="h1" />
      <Contact />
    </div>
  );
}
