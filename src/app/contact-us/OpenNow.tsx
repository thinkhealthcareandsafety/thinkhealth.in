"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

// "Open now" / "Closed" badge, worked out in India time on the visitor's device.
export default function OpenNow({ className }: { className?: string }) {
  const [label, setLabel] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    const calc = () => {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "long", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      const get = (t: string) => parts.find((p) => p.type === t)?.value || "";
      const day = get("weekday"), now = `${get("hour")}:${get("minute")}`;
      const slot = site.hours.find((h) => h.days.includes(day));
      const fmt = (t: string) => { const [h, m] = t.split(":").map(Number); return `${((h + 11) % 12) + 1}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`; };
      if (slot && now >= slot.opens && now < slot.closes) setLabel({ open: true, text: `Open now · until ${fmt(slot.closes)}` });
      else setLabel({ open: false, text: "Closed now · WhatsApp us anytime" });
    };
    calc();
    const id = window.setInterval(calc, 60000);
    return () => window.clearInterval(id);
  }, []);
  if (!label) return null;
  return <span className={className} data-open={label.open}><i />{label.text}</span>;
}
