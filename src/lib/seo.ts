import type { Metadata } from "next";
import { site } from "./site";

export function pageMeta(opts: { title: string; description: string; path: string; image?: string }): Metadata {
  const url = site.url + opts.path;
  const image = opts.image ?? "/og/default.jpg";
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title: opts.title,
      description: opts.description,
      images: [{ url: image, width: 1200, height: 630, alt: opts.title }],
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [image] },
  };
}

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": site.url + "/#org",
    name: site.legalName,
    alternateName: site.name,
    url: site.url,
    logo: site.url + "/img/logo-onlight.png",
    image: site.url + "/og/default.jpg",
    description: site.description,
    foundingDate: site.founded,
    telephone: site.phones[0],
    email: site.emails.sales,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: ["India", "Nepal", "Sri Lanka", "Bangladesh", "Maldives", "Bhutan"],
    sameAs: [site.sister.shop, site.sister.aedsmartx, site.sister.gatesmartx, ...site.social.map((x) => x.href)],
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": site.url + "/#website",
    url: site.url,
    name: site.name,
    publisher: { "@id": site.url + "/#org" },
    inLanguage: "en-IN",
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: site.url + it.path })),
  };
}

export function courseLd(c: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.name,
    description: c.description,
    url: site.url + c.path,
    provider: { "@id": site.url + "/#org" },
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
