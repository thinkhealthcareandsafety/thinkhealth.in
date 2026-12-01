import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta, breadcrumbLd, faqLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { cities } from "@/lib/cities";
import { programs } from "@/lib/programs";
import JsonLd from "@/components/JsonLd";
import Contact from "@/components/Contact";
import s from "@/components/Page.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return cities.map((c) => ({ slug: c.slug }));
}

const local = (slug: string) => slug === "pune" || slug === "pimpri-chinchwad";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = cities.find((x) => x.slug === slug);
  if (!c) return {};
  return pageMeta({
    title: `CPR & AED Training in ${c.name}: AHA-Certified, Onsite`,
    description: `AHA-certified CPR, AED and first aid training in ${c.name}, ${c.state}. Onsite sessions for offices, hotels, schools and plants by Think Health, trusted by 250+ organisations.`,
    path: `/cpr-training/${c.slug}`,
  });
}

export default async function CityPage({ params }: Props) {
  const { slug } = await params;
  const c = cities.find((x) => x.slug === slug);
  if (!c) notFound();
  const path = `/cpr-training/${c.slug}`;
  const faqs = [
    { q: `Do you run CPR training in ${c.name}?`, a: local(c.slug) ? `Yes. Our head office is in Pimple Saudagar, so we run both open batches and onsite sessions across ${c.name}.` : `Yes. Our trainers travel to your office, hotel, school or site in ${c.name} and train your team onsite, with all manikins and AED trainers brought along.` },
    { q: "Is the certification recognised?", a: "Yes. We are an American Heart Association Authorized Training Center, and participants who complete the course receive AHA certification." },
    { q: "How many people can you train in one session?", a: "Sessions are sized for hands-on practice, with enough manikins for everyone to practise compressions and AED use. For larger teams we run several batches on the same day." },
    { q: "Can you also supply AEDs and safety kits?", a: "Yes. We supply original AEDs from Philips, ZOLL and Cardiac Science, plus first-aid, trauma and fire safety kits, as part of our safety packages." },
  ];
  return (
    <div className={s.page}>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Trainings", path: "/trainings" }, { name: `CPR training in ${c.name}`, path }]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `CPR & AED training in ${c.name}`,
            serviceType: "CPR and AED training",
            url: site.url + path,
            provider: { "@id": site.url + "/#org" },
            areaServed: { "@type": "City", name: c.name, containedInPlace: { "@type": "State", name: c.state } },
          },
          faqLd(faqs),
        ]}
      />
      <div className="wrap">
        <header className={s.top}>
          <p className={s.crumb}><Link href="/">Home</Link> / <Link href="/trainings">Trainings</Link> / {c.name}</p>
          <h1 className={s.h1}>CPR &amp; AED training in <span>{c.name}.</span></h1>
          <p className={s.lead}>{c.note} AHA-certified instructors, hands-on practice for every participant, and certification on completion.</p>
        </header>

        <div className={s.rows}>
          <section className={s.row} aria-labelledby="pr-h">
            <h2 id="pr-h">Programs we run in {c.name}</h2>
            <ul>
              {programs.map((p) => <li key={p.slug}><b>{p.name}</b>{p.desc.split(". ")[0].replace(/\.+$/, "")}.</li>)}
            </ul>
          </section>
          <section className={s.row} aria-labelledby="how-h">
            <h2 id="how-h">How it works</h2>
            <div>
              <p>Tell us your team size, location and dates. We confirm a program and bring every manikin, AED trainer and kit needed to your venue{local(c.slug) ? ", or you can join an open batch at our Pimple Saudagar office" : ""}.</p>
              <p><Link href="/contact-us">Get a quote for {c.name}</Link></p>
            </div>
          </section>
          <section className={s.row} aria-labelledby="eq-h">
            <h2 id="eq-h">Equipment too</h2>
            <div>
              <p>Original AEDs, first-aid and fire safety kits, installed and tracked with AEDSmartx.</p>
              <p><Link href="/safety-packages">See safety packages</Link></p>
            </div>
          </section>
        </div>

        <section className={s.faq} aria-labelledby="faq-h">
          <h2 id="faq-h">Questions from {c.name}</h2>
          {faqs.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </section>

        <nav className={s.cities} aria-label="Other cities">
          {cities.map((x) => (
            <Link key={x.slug} href={`/cpr-training/${x.slug}`} aria-current={x.slug === c.slug ? "page" : undefined}>CPR training in {x.name}</Link>
          ))}
        </nav>
      </div>
      <Contact />
    </div>
  );
}
