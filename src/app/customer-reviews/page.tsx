import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import s from "@/components/Page.module.css";

export const metadata: Metadata = pageMeta({
  title: "Customer Reviews: Rated 5.0 on Google",
  description:
    "Think Health is rated 5.0 on Google from 945 reviews by people and organisations trained in CPR, AED and first aid. Read them or leave yours.",
  path: "/customer-reviews",
});

const Star = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" /></svg>
);

const pics = [
  { src: "/img/gallery/cpr-456.jpg", alt: "Hands-on CPR training at a corporate office in Pune" },
  { src: "/img/gallery/aed-198.jpg", alt: "AED rescue scenario with hotel staff" },
  { src: "/img/gallery/site-09.jpg", alt: "Students learning CPR at a school in Pune" },
  { src: "/img/gallery/teams-137.jpg", alt: "A certified team after training" },
];

export default function ReviewsPage() {
  return (
    <div className={s.page}>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Customer reviews", path: "/customer-reviews" }])} />
      <div className="wrap">
        <header className={s.top}>
          <p className={s.crumb}><Link href="/">Home</Link> / Customer reviews</p>
          <h1 className={s.h1}>Rated by the people <span>we trained.</span></h1>
          <p className={s.lead}>Every review comes from someone who trained with us. Read them all, unedited, on Google.</p>
        </header>
        <section className={s.rate} aria-label="Google rating">
          <div className={s.big}>{site.google.rating}</div>
          <div>
            <div className={s.stars} role="img" aria-label="5 out of 5 stars"><Star /><Star /><Star /><Star /><Star /></div>
            <p><b>{site.google.reviews} reviews on Google.</b> From participants at offices, hotels, schools, factories and our open batches in Pune.</p>
            <a className="btn" href={site.google.maps} target="_blank" rel="noopener">Read reviews on Google</a>
          </div>
        </section>
        <div className={s.rows}>
          <div className={s.row}>
            <h2>Trained with us?</h2>
            <div>
              <p>Your review helps another team decide to get ready. It takes a minute.</p>
              <p><a href={site.google.maps} target="_blank" rel="noopener">Write a review on Google</a></p>
            </div>
          </div>
          <div className={s.row}>
            <h2>Planning a session?</h2>
            <div>
              <p>Ask us for references from organisations in your industry.</p>
              <p><Link href="/contact-us">Talk to our team</Link></p>
            </div>
          </div>
        </div>
        <div className={s.photos}>
          {pics.map((p) => <img key={p.src} src={p.src} alt={p.alt} loading="lazy" />)}
        </div>
      </div>
    </div>
  );
}
