"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { dayIndex, drillFor, tipFor } from "@/lib/drills";
import s from "./DailyDrill.module.css";

type Saved = { streak: number; last: number; best: number; picks: Record<string, number> };
const KEY = "th-daily-drill";
const read = (): Saved => {
  try { return { streak: 0, last: -1, best: 0, picks: {}, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return { streak: 0, last: -1, best: 0, picks: {} }; }
};
const write = (v: Saved) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} };
const L = ["A", "B", "C", "D"];

// Options rotate by day so the right answer isn't always in the same place.
function shaped(day: number) {
  const d = drillFor(day);
  const r = ((day % d.a.length) + d.a.length) % d.a.length;
  const a = d.a.map((_, i) => d.a[(i + r) % d.a.length]);
  return { ...d, a, ok: (d.ok - r + d.a.length) % d.a.length };
}

function useCountdown() {
  const [left, setLeft] = useState("");
  useEffect(() => {
    const tick = () => {
      const now = Date.now() + 5.5 * 3600 * 1000;
      const ms = 86400000 - (now % 86400000);
      const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000);
      setLeft(`${h}h ${String(m).padStart(2, "0")}m`);
    };
    tick();
    const t = window.setInterval(tick, 30000);
    return () => window.clearInterval(t);
  }, []);
  return left;
}

export default function DailyDrill({ variant = "home" }: { variant?: "home" | "page" }) {
  const [day, setDay] = useState<number | null>(null);
  const [saved, setSaved] = useState<Saved | null>(null);
  const left = useCountdown();

  useEffect(() => { setDay(dayIndex()); setSaved(read()); }, []);
  const d = useMemo(() => (day === null ? null : shaped(day)), [day]);
  const pick = day !== null && saved ? saved.picks[String(day)] : undefined;
  const answered = pick !== undefined;

  const choose = (k: number) => {
    if (day === null || !saved || answered) return;
    const streak = saved.last === day - 1 ? saved.streak + 1 : saved.last === day ? saved.streak : 1;
    const picks = Object.fromEntries(Object.entries({ ...saved.picks, [String(day)]: k }).slice(-30));
    const next = { streak, last: day, best: Math.max(saved.best, streak), picks };
    setSaved(next);
    write(next);
  };

  const share = d ? `https://wa.me/?text=${encodeURIComponent(`Think Health Daily Drill: ${d.q} Could you answer in 30 seconds? https://www.thinkhealth.in/daily-drill`)}` : "#";
  const date = day === null ? "" : new Date(day * 86400000).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
  const streak = saved && saved.last >= (day ?? 0) - 1 ? saved.streak : 0;

  return (
    <div className={`${s.drill} ${variant === "page" ? s.page : ""}`}>
      <div className={s.head}>
        <span className={s.badge}><span className={s.pulse} />Daily Drill</span>
        <span className={s.date}>{date || " "}</span>
        {streak > 0 && <span className={s.streak} title="Days in a row">🔥 {streak}-day streak</span>}
      </div>

      {!d ? (
        <div className={s.skel} aria-hidden="true"><i /><i /><i /><i /></div>
      ) : (
        <>
          <p className={s.tag}>{d.tag} · 30 seconds</p>
          <h3 className={s.q}>{d.q}</h3>
          <ol className={s.opts}>
            {d.a.map((x, k) => {
              const state = !answered ? "" : k === d.ok ? s.right : k === pick ? s.wrong : s.dim;
              return (
                <li key={x}>
                  <button type="button" className={`${s.opt} ${state}`} onClick={() => choose(k)} disabled={answered} aria-pressed={pick === k}>
                    <span className={s.l}>{L[k]}</span>
                    <span>{x}</span>
                    {answered && k === d.ok && <span className={s.mark} aria-label="Correct answer">✓</span>}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className={s.result} aria-live="polite">
            {answered && (
              <>
                <p className={s.verdict}>{pick === d.ok ? "Correct. You'd know what to do." : "Not quite. Here's what to do."}</p>
                <p className={s.why}>{d.why}</p>
                <div className={s.after}>
                  <a className={s.wa} href={share} target="_blank" rel="noopener">Challenge your team on WhatsApp</a>
                  <span className={s.next}>Next drill in {left}</span>
                </div>
              </>
            )}
          </div>
        </>
      )}

      {variant === "home" && (
        <div className={s.foot}>
          <p className={s.tip}><b>Tip of the day</b>{day === null ? " " : tipFor(day)}</p>
          <Link className={s.more} href="/daily-drill">Your streak and past drills <span aria-hidden="true">→</span></Link>
        </div>
      )}
    </div>
  );
}
