import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import DailyDrill from "@/components/DailyDrill";
import PastDrills from "./PastDrills";
import s from "./drill.module.css";

export const metadata: Metadata = pageMeta({
  title: "Daily Drill: A 30-Second Emergency Question Every Day",
  description:
    "Would you know what to do? One real emergency question every day on CPR, AEDs, first aid, fire and EV battery safety. Answer in 30 seconds, build a streak and challenge your team.",
  path: "/daily-drill",
});

export default function DailyDrillPage() {
  return (
    <div className={s.page}>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Daily Drill", path: "/daily-drill" }])]} />
      <div className={`wrap ${s.grid}`}>
        <header className={s.intro}>
          <h1 className={s.h1}>Would you know <span>what to do?</span></h1>
          <p className={s.lede}>One real emergency every day: CPR, AEDs, first aid, fire and EV battery safety. Answer in 30 seconds, keep your streak going and share it with your team.</p>
          <p className={s.note}>Answers follow American Heart Association guidance. A drill is practice, not a substitute for hands-on training.</p>
          <Link className={s.cta} href="/trainings">Train your team hands-on <span aria-hidden="true">→</span></Link>
        </header>
        <div className={s.card}><DailyDrill variant="page" /></div>
      </div>
      <PastDrills />
    </div>
  );
}
