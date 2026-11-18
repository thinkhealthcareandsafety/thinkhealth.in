import Link from "next/link";
import s from "@/components/Page.module.css";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className={s.nf}>
      <div className="wrap">
        <span className={s.code}>404</span>
        <h1 className={s.h1}>This page <span>isn&apos;t here.</span></h1>
        <p className={s.lead}>It may have moved when we rebuilt the site. These will get you where you need to go.</p>
        <div className={s.links}>
          <Link href="/">Home</Link>
          <Link href="/trainings">Trainings</Link>
          <Link href="/safety-packages">Safety packages</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/contact-us">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
