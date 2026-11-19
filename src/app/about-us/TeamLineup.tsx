"use client";
import { useEffect, useRef, useState } from "react";
import s from "./TeamLineup.module.css";

// Group-photo order: founder in the centre.
const people = [
  { id: "arti", name: "Arti Sirohi", role: "Customer Relationship Manager", bio: "Leads customer relationships with sharp intuition and a structured, process-driven approach." },
  { id: "shikha", name: "Shikha Dixit", role: "Business Development Head", bio: "Builds client relationships and partnerships, matching every organisation with the right safety solution." },
  { id: "ashish", name: "Ashish Dalal", role: "Head of Sales", bio: "Leads sales with patience and a hunger to keep learning. Government of India experience behind his strategic thinking." },
  { id: "sumit", name: "Sumit Shah", role: "Founder & CEO", bio: "Building India's emergency readiness since his first CPR class in 2008." },
  { id: "nikita", name: "Nikita Shah", role: "Admin & Accounts Lead", bio: "Six years in academic administration. Keeps operations and bookkeeping running smoothly." },
  { id: "priyanka", name: "Priyanka", role: "AEDSmartx Manager", bio: "Runs AEDSmartx for our clients, keeping every AED, inspection and expiry on track across their sites." },
  { id: "shreya", name: "Shreya Gajarmal", role: "Head of Digital Marketing", bio: "Pune-born, pursuing her BBA and CA. Leads social media and design." },
];
const FOUNDER = 3;

export function TeamLineup() {
  const [on, setOn] = useState<number | null>(null);
  const line = useRef<HTMLDivElement>(null);

  // On phones the row scrolls: open it centred on the founder, matching the card below.
  useEffect(() => {
    const el = line.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const f = el.children[FOUNDER] as HTMLElement;
    el.scrollLeft = f.offsetLeft + f.offsetWidth / 2 - el.clientWidth / 2;
  }, []);
  const cur = people[on ?? FOUNDER];

  return (
    <div className={s.wrap} onMouseLeave={() => setOn(null)}>
      <div ref={line} className={`${s.line} ${on !== null ? s.focus : ""}`}>
        {people.map((p, k) => (
          <button
            key={p.id}
            type="button"
            className={`${s.p} ${k === on ? s.on : ""} ${k === FOUNDER ? s.lead : ""}`}
            style={{ zIndex: k === on ? 10 : 7 - Math.abs(k - FOUNDER) }}
            onMouseEnter={() => setOn(k)}
            onFocus={() => setOn(k)}
            onClick={() => setOn(k)}
            aria-label={`${p.name}, ${p.role}`}
            aria-pressed={k === on}
          >
            <img src={`/img/about/team/cut-${p.id}.webp`} alt={`${p.name}, ${p.role} at Think Health`} loading="lazy" draggable={false} />
            <span className={s.nm}>{p.name.split(" ")[0]}</span>
          </button>
        ))}
        <span className={s.floor} aria-hidden="true" />
      </div>

      <div className={s.card} aria-live="polite">
        <div key={cur.id} className={s.cardIn}>
          <b>{cur.name}</b>
          <span>{cur.role}</span>
          <p>{cur.bio}</p>
        </div>
      </div>
    </div>
  );
}
