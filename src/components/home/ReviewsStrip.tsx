import Image from "next/image";
import Link from "next/link";
import { faces, reviews, type Review } from "@/lib/reviews";
import { site } from "@/lib/site";
import s from "./ReviewsStrip.module.css";

const Star = ({ z = 16 }: { z?: number }) => (<svg width={z} height={z} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.6l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" /></svg>);
const Stars = ({ z }: { z?: number }) => (<span className={s.stars} role="img" aria-label="5 out of 5 stars"><Star z={z} /><Star z={z} /><Star z={z} /><Star z={z} /><Star z={z} /></span>);
const G = ({ z = 20 }: { z?: number }) => (
  <svg width={z} height={z} viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

const half = Math.ceil(reviews.length / 2);
const lanes = [reviews.slice(0, half), reviews.slice(half)];

function Card({ r, hidden }: { r: Review; hidden: boolean }) {
  return (
    <li className={s.card} aria-hidden={hidden || undefined}>
      <div className={s.top}>
        <Image src={r.img} alt="" width={44} height={44} className={s.av} />
        <span className={s.who}><b>{r.name}</b>{r.at && <small>{r.at}</small>}</span>
        <G z={20} />
      </div>
      <Stars z={14} />
      <p>{r.text}</p>
    </li>
  );
}

// Real Google reviews on two slanted lanes that glide in opposite directions, forever.
// Hover a lane to pause it; the card under the pointer lifts, the rest step back.
export default function ReviewsStrip() {
  return (
    <section className={s.root} aria-labelledby="rs-h">
      <div className={`wrap ${s.hd}`}>
        <h2 id="rs-h" className={s.h2}>Rated <em>{site.google.rating}</em> by the people we train.</h2>
        <div className={s.proof}>
          <span className={s.faces} aria-hidden="true">
            {faces.slice(0, 5).map((f) => <Image key={f} src={f} alt="" width={40} height={40} />)}
          </span>
          <Stars z={18} />
          <span className={s.from}><G z={16} />{site.google.reviews} Google reviews</span>
          <Link href="/customer-reviews" className={s.all}>Read all reviews <span aria-hidden="true">→</span></Link>
        </div>
      </div>

      <div className={s.band}>
        {lanes.map((lane, n) => (
          <div key={n} className={`${s.lane} ${n ? s.rev : ""}`}>
            <ul className={s.track}>
              {[...lane, ...lane].map((r, k) => <Card key={k} r={r} hidden={k >= lane.length} />)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
