import Image from "next/image";
import { photos, thumb } from "@/lib/gallery";
import { site } from "@/lib/site";
import s from "./Social.module.css";

const IG = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>;
const IN = <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm7 0h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z" /></svg>;
const FB = <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.46A21 21 0 0 0 14.3 4.3c-2.3 0-3.8 1.4-3.8 3.96v2.24H8v3h2.5V21h3Z" /></svg>;
const YT = <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" /></svg>;

const ICON: Record<string, React.ReactNode> = { Instagram: IG, LinkedIn: IN, Facebook: FB, YouTube: YT };
const shots = photos.slice(0, 10);

// Our week in the field, and where to follow it.
export default function Social() {
  const ig = site.social.find((x) => x.name === "Instagram")?.href ?? "#";
  return (
    <section className={s.root} aria-labelledby="so-h">
      <div className="wrap">
        <div className={s.hd}>
          <div>
            <h2 id="so-h" className={s.h2}>Every week, <span>in the field.</span></h2>
            <p className={s.sub}>Training sessions, drills and events with teams across India. Follow along.</p>
          </div>
          <ul className={s.follow}>
            {site.social.map((x) => (
              <li key={x.name}><a href={x.href} target="_blank" rel="noopener">{ICON[x.name]}<span>{x.name}</span><small>{x.handle}</small></a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className={s.strip}>
        <div className={s.track}>
          {[...shots, ...shots].map((p, k) => (
            <a key={k} href={ig} target="_blank" rel="noopener" className={s.tile} aria-hidden={k >= shots.length} tabIndex={k >= shots.length ? -1 : 0} aria-label={`${p.cap}, on Instagram`}>
              <Image src={thumb(p.src)} alt="" width={480} height={600} sizes="260px" />
              <span className={s.cap}>{IG}<b>{p.cap}</b></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
