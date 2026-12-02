import DailyDrill from "@/components/DailyDrill";
import s from "./Practice.module.css";

// One real emergency a day, answered in 30 seconds, right on the home page.
export default function Practice() {
  return (
    <section className={s.root} aria-labelledby="dd-h">
      <div className={`wrap ${s.grid}`}>
        <div className={s.intro}>
          <h2 id="dd-h" className={s.h2}>Would you know <span>what to do?</span></h2>
          <p className={s.lede}>One real emergency, 30 seconds, every day. Build the reflex before you need it, then challenge your team.</p>
        </div>
        <div className={s.card}><DailyDrill /></div>
      </div>
    </section>
  );
}
