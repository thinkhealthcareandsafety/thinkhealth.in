"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import { answer, welcome, type Reply } from "@/lib/assistant";
import s from "./Assistant.module.css";

type Msg = { from: "bot" | "me"; r: Reply };
const KEY = "th-assistant";

// Renders **bold**, [label](href) and line breaks from our own answer text.
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, j) => {
            const b = part.match(/^\*\*(.+)\*\*$/);
            if (b) return <strong key={j}>{b[1]}</strong>;
            const l = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
            if (l) {
              const ext = /^https?:/.test(l[2]);
              return <a key={j} href={l[2]} {...(ext ? { target: "_blank", rel: "noopener" } : {})}>{l[1]}</a>;
            }
            return <Fragment key={j}>{part}</Fragment>;
          })}
        </Fragment>
      ))}
    </>
  );
}

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", r: welcome }]);
  const [typing, setTyping] = useState(false);
  const [val, setVal] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(KEY);
      if (saved) setMsgs(JSON.parse(saved));
    } catch {}
  }, []);
  useEffect(() => {
    try { sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-40))); } catch {}
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);
  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = (q: string) => {
    const t = q.trim();
    if (!t || typing) return;
    setVal("");
    setMsgs((m) => [...m, { from: "me", r: { text: t } }]);
    setTyping(true);
    const r = answer(t);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", r }]);
    }, r.tone === "danger" ? 150 : 520);
  };

  const last = msgs[msgs.length - 1];

  return (
    <>
      <button className={`${s.fab} ${open ? s.fabOn : ""}`} type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="th-assistant" aria-label={open ? "Close assistant" : "Ask Think Health"}>
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12Z" /></svg>
        )}
      </button>

      <section id="th-assistant" className={`${s.panel} ${open ? s.open : ""}`} role="dialog" aria-label="Think Health assistant" aria-hidden={!open}>
        <header className={s.hd}>
          <span className={s.mark} aria-hidden="true">th</span>
          <div>
            <b>Think Health</b>
            <small>Instant answers · Sales team Mon–Sat</small>
          </div>
          <button type="button" className={s.x} onClick={() => setOpen(false)} aria-label="Close assistant" tabIndex={open ? 0 : -1}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </header>

        <div className={s.list} ref={list} aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`${s.m} ${m.from === "me" ? s.me : s.bot} ${m.r.tone === "danger" ? s.danger : ""} ${m.r.tone === "warn" ? s.warn : ""}`}>
              <Rich text={m.r.text} />
            </div>
          ))}
          {typing && <div className={`${s.m} ${s.bot} ${s.typing}`} aria-label="Typing"><i /><i /><i /></div>}
          {!typing && last.from === "bot" && last.r.next && (
            <div className={s.next}>
              {last.r.next.map((n) => (
                <button key={n} type="button" onClick={() => ask(n)} tabIndex={open ? 0 : -1}>{n}<span aria-hidden="true">→</span></button>
              ))}
            </div>
          )}
        </div>

        <form className={s.bar} onSubmit={(e) => { e.preventDefault(); ask(val); }}>
          <input ref={input} value={val} onChange={(e) => setVal(e.target.value)} placeholder="Ask about training, AEDs, prices…" aria-label="Your question" maxLength={300} tabIndex={open ? 0 : -1} />
          <button type="submit" aria-label="Send" disabled={!val.trim()} tabIndex={open ? 0 : -1}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </form>
        <p className={s.foot}>Medical emergency? Call <strong>112</strong> first.</p>
      </section>
    </>
  );
}
