"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { albums, full, photos, thumb } from "@/lib/gallery";

export default function GalleryClient() {
  const [f, setF] = useState("all");
  const [open, setOpen] = useState(-1);
  const list = useMemo(() => (f === "all" ? photos : photos.filter((p) => p.a === f)), [f]);
  const name = Object.fromEntries(albums);
  const cur = open >= 0 ? list[open] : null;
  const [hover, setHover] = useState(-1);
  // Editorial rhythm: feature left, three across, feature right, two across, repeat.
  const mods = useMemo(() => {
    const plan: [string, number][] = [["fl", 3], ["tri", 3], ["fr", 3], ["duo", 2]];
    const out: { type: string; idx: number[] }[] = [];
    let k = 0, s = 0;
    while (k < list.length) {
      const [type, n] = plan[s % plan.length];
      const left = list.length - k;
      const take = left < n ? left : n;
      out.push({ type: left < n ? (take === 1 ? "one" : "duo") : type, idx: Array.from({ length: take }, (_, j) => k + j) });
      k += take; s++;
    }
    return out;
  }, [list]);
  const go = useCallback((d: number) => setOpen((o) => (o + d + list.length) % list.length), [list.length]);

  useEffect(() => {
    if (open < 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Escape") setOpen(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  return (
    <>
      <div className="bar"><div className="w">
        <div className="chips" role="tablist" aria-label="Albums">
          {albums.map(([k, label]) => {
            const n = k === "all" ? photos.length : photos.filter((p) => p.a === k).length;
            return (
              <button key={k} className={f === k ? "chip on" : "chip"} role="tab" aria-selected={f === k} onClick={() => { setF(k); setOpen(-1); }}>
                {label} <small>{n}</small>
              </button>
            );
          })}
        </div>
        <span className="count">{list.length} photos</span>
      </div></div>

      <section className="gw" aria-label="Photos" onContextMenu={(e) => e.preventDefault()}>
        <div className={`mag ${hover >= 0 ? "hov" : ""}`} onMouseLeave={() => setHover(-1)}>
          {mods.map((m, mi) => (
            <div key={mi} className={`md md-${m.type}`}>
              {m.idx.map((k, j) => {
                const p = list[k];
                const big = (m.type === "fl" || m.type === "fr") && j === 0;
                return (
                  <button key={p.src} className={`t ${big ? "big" : ""} ${hover === k ? "on" : ""}`} type="button" onClick={() => setOpen(k)} onMouseEnter={() => setHover(k)} aria-label={`Open photo: ${p.cap}, ${p.place}`}>
                    <img src={big ? full(p.src) : thumb(p.src)} draggable={false} alt={`${p.cap}, ${p.place}`} loading={mi < 1 ? "eager" : "lazy"} decoding="async" />
                    <span className="cp"><b>{p.cap}</b><span>{p.place}</span></span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {cur && (
        <div className="lbx" role="dialog" aria-modal="true" aria-label="Photo viewer" onContextMenu={(e) => e.preventDefault()} onClick={(e) => { if (e.target === e.currentTarget) setOpen(-1); }}>
          <div className="lb-top"><span>{open + 1} / {list.length}</span>
            <button className="ib" type="button" onClick={() => setOpen(-1)} aria-label="Close viewer" autoFocus>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <div className="lb-stage">
            <button className="ib pv" type="button" onClick={() => go(-1)} aria-label="Previous photo"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></button>
            <img key={cur.src} src={full(cur.src)} draggable={false} alt={`${cur.cap}, ${cur.place}`} />
            <button className="ib nx" type="button" onClick={() => go(1)} aria-label="Next photo"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
          </div>
          <div className="lb-ft">
            <div className="lb-cap"><b>{cur.cap}</b><span>{cur.place} · {name[cur.a]}</span></div>
            <div className="strip">
              {[-3, -2, -1, 0, 1, 2, 3].map((d) => {
                const j = (open + d + list.length) % list.length;
                return <button key={d} className={d === 0 ? "on" : ""} type="button" onClick={() => setOpen(j)} aria-label={`Go to photo ${j + 1}`}><img src={thumb(list[j].src)} alt="" /></button>;
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
