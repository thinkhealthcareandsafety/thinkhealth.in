"use client";
import { useEffect, useState } from "react";
import { dayIndex, drillFor, tipFor } from "@/lib/drills";
import s from "./drill.module.css";

// The last six days, with their answers, so nobody misses a lesson.
export default function PastDrills() {
  const [day, setDay] = useState<number | null>(null);
  useEffect(() => setDay(dayIndex()), []);
  if (day === null) return null;
  const past = [1, 2, 3, 4, 5, 6].map((k) => ({ k, d: drillFor(day - k), date: new Date((day - k) * 86400000).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" }) }));
  return (
    <section className={`wrap ${s.past}`} aria-labelledby="pd-h">
      <div className={s.pastHd}>
        <h2 id="pd-h">Past drills</h2>
        <p className={s.tip}><b>Tip of the day</b>{tipFor(day)}</p>
      </div>
      <ol className={s.list}>
        {past.map(({ k, d, date }) => (
          <li key={k}>
            <small>{date} · {d.tag}</small>
            <b>{d.q}</b>
            <p><span>Answer:</span> {d.a[d.ok]}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
