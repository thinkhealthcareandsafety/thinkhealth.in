"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import s from "./Finder.module.css";

export type FindItem = { label: string; d?: string; href: string; group: string; ext?: boolean };

// Quick find: type a word, jump straight there. Opens from the header or with Ctrl/Cmd + K.
export default function Finder({ items, open, onClose }: { items: FindItem[]; open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const router = useRouter();

  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return items;
    const words = t.split(/\s+/);
    return items.filter((it) => {
      const hay = `${it.label} ${it.d ?? ""} ${it.group}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [q, items]);

  useEffect(() => {
    if (!open) return;
    setQ("");
    setI(0);
    const id = window.setTimeout(() => input.current?.focus(), 30);
    const h = document.documentElement;
    h.style.overflow = "hidden";
    return () => { window.clearTimeout(id); h.style.overflow = ""; };
  }, [open]);

  useEffect(() => setI(0), [q]);
  useEffect(() => {
    (list.current?.querySelector(`[data-k="${i}"]`) as HTMLElement | null)?.scrollIntoView({ block: "nearest" });
  }, [i]);

  if (!open) return null;

  const go = (it: FindItem) => {
    onClose();
    if (it.ext) window.open(it.href, "_blank", "noopener");
    else if (/^(tel:|mailto:|https?:)/.test(it.href)) window.location.href = it.href;
    else router.push(it.href);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setI((v) => Math.min(hits.length - 1, v + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setI((v) => Math.max(0, v - 1)); }
    else if (e.key === "Enter" && hits[i]) { e.preventDefault(); go(hits[i]); }
    else if (e.key === "Escape") { e.preventDefault(); onClose(); }
  };

  let last = "";
  return (
    <div className={s.wrap} data-lenis-prevent role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={s.box} role="dialog" aria-modal="true" aria-label="Find anything" onKeyDown={onKey}>
        <div className={s.bar}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a training, AED, kit or page" aria-label="Search" aria-controls="finder-list" aria-activedescendant={hits[i] ? `fd-${i}` : undefined} />
          <kbd onClick={onClose}>Esc</kbd>
        </div>
        <ul ref={list} id="finder-list" className={s.list} role="listbox">
          {hits.length === 0 && <li className={s.none}>No match. Try “CPR”, “AED” or “fire”.</li>}
          {hits.map((it, k) => {
            const head = it.group !== last ? it.group : null;
            last = it.group;
            return (
              <li key={it.group + it.label} role="none">
                {head && <p className={s.grp}>{head}</p>}
                <button type="button" id={`fd-${k}`} data-k={k} role="option" aria-selected={k === i} className={`${s.it} ${k === i ? s.on : ""}`} onMouseMove={() => setI(k)} onClick={() => go(it)}>
                  <span className={s.tx}><b>{it.label}</b>{it.d && <small>{it.d}</small>}</span>
                  <span className={s.go} aria-hidden="true">{it.ext ? "↗" : "↵"}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className={s.foot}><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span></div>
      </div>
    </div>
  );
}
