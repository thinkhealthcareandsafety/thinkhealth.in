import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { faces, reviews, type Review } from "@/lib/reviews";
import JsonLd from "@/components/JsonLd";
import s from "./Reviews.module.css";

export const metadata: Metadata = pageMeta({
  title: "Customer Reviews: Rated 5.0 on Google",
  description:
    "Think Health is rated 5.0 on Google from 945 reviews by people and organisations trained in CPR, AED and first aid. Read what they say, or leave yours.",
  path: "/customer-reviews",
});

const Star = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.6l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" /></svg>
);
const Stars = ({ size }: { size?: number }) => (
  <span className={s.stars} role="img" aria-label="5 out of 5 stars"><Star size={size} /><Star size={size} /><Star size={size} /><Star size={size} /><Star size={size} /></span>
);
const G = () => (
  <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);
const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
);

function Card({ r }: { r: Review }) {
  return (
    <figure className={s.card}>
      <div className={s.cardTop}><Stars size={14} /><G /></div>
      <blockquote>{r.text}</blockquote>
      <figcaption>
        <Image className={s.av} src={r.img} alt="" width={40} height={40} />
        <span><b>{r.name}</b>{r.at && <small>{r.at}</small>}</span>
      </figcaption>
    </figure>
  );
}

// Three rows, each a different slice, scrolling in alternate directions.
const rows = [reviews.filter((_, k) => k % 3 === 0), reviews.filter((_, k) => k % 3 === 1), reviews.filter((_, k) => k % 3 === 2)];

export default function ReviewsPage() {
  return (
    <div className={s.page}>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Customer reviews", path: "/customer-reviews" }])} />

      <section className={s.top} aria-labelledby="rv-h1">
        <Image className={s.topBg} src="/img/gallery/teams-137.jpg" alt="" fill priority sizes="100vw" />
        <div className={`wrap ${s.topIn}`}>
          <div className={s.topL}>
            <p className={s.crumb}><Link href="/">Home</Link> / Customer reviews</p>
            <h1 id="rv-h1" className={s.h1}>Rated by the people <span>we trained.</span></h1>
            <p className={s.lead}>Hotel teams, plant floors, schools and offices across India. Every word on this page is a real Google review from someone who trained with us or bought from us.</p>
            <div className={s.social}>
              <div className={s.faces} aria-hidden="true">
                {faces.slice(0, 7).map((f) => <Image key={f} src={f} alt="" width={52} height={52} />)}
                <span>+{Number(site.google.reviews) - 7}</span>
              </div>
              <div className={s.socialTx}>
                <div className={s.socialRate}><b>{site.google.rating}</b><Stars size={18} /></div>
                <span><G /> {site.google.reviews} Google reviews</span>
              </div>
            </div>
            <div className={s.topBtns}>
              <a className="btn" href={site.google.maps} target="_blank" rel="noopener">Read all on Google <Arrow /></a>
              <a className={s.ghost} href={site.google.maps} target="_blank" rel="noopener">Write a review</a>
            </div>
          </div>

          <div className={s.topR} aria-hidden="true">
            <figure className={`${s.float} ${s.f2}`}>
              <div className={s.fHd}><Image src="/img/reviews/nisha.jpg" alt="" width={40} height={40} /><span><b>Nisha</b><small>Google review</small></span><G /></div>
              <Stars size={13} />
              <p>If any emergency occurred I can be able to help out.</p>
            </figure>
            <figure className={`${s.float} ${s.f1}`}>
              <div className={s.fHd}><Image src="/img/reviews/tapash.jpg" alt="" width={40} height={40} /><span><b>Tapash M.</b><small>JW Marriott Mumbai Sahar</small></span><G /></div>
              <Stars size={13} />
              <p>They were very friendly and professional at the same time.</p>
            </figure>
          </div>
        </div>
      </section>

      <section className={s.wall} aria-label="Customer reviews">
        {rows.map((row, k) => (
          <div key={k} className={`${s.lane} ${k % 2 ? s.rev : ""}`} style={{ ["--dur" as string]: `${70 + k * 12}s` }}>
            <div className={s.track}>
              {row.map((r) => <Card key={r.name} r={r} />)}
              {row.map((r) => <div key={`d-${r.name}`} aria-hidden="true" className={s.dup}><Card r={r} /></div>)}
            </div>
          </div>
        ))}
      </section>

    </div>
  );
}
