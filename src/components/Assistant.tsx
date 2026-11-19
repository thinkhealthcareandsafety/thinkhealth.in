"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import { answer, welcome, type Ctx, type Reply } from "@/lib/assistant";
import AshaAvatar from "./AshaAvatar";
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
  const [ctx, setCtx] = useState<Ctx>({});
  const [nudge, setNudge] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem(KEY + "-nudge"); } catch {}
    if (seen) return;
    const show = setTimeout(() => setNudge(true), 7000);
    const hide = setTimeout(() => setNudge(false), 16000);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, []);
  useEffect(() => {
    if (!open) return;
    setNudge(false);
    try { sessionStorage.setItem(KEY + "-nudge", "1"); } catch {}
  }, [open]);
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
    const out = answer(t, ctx);
    const r = out.reply;
    setCtx(out.ctx);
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
          <>
            <span className={s.beat} aria-hidden="true" />
            <AshaAvatar size={60} />
          </>
        )}
      </button>
      {nudge && !open && (
        <button type="button" className={s.nudge} onClick={() => setOpen(true)}>
          <b>Hi, I&apos;m Asha.</b> Questions about training or AEDs? Ask me.
        </button>
      )}

      <section id="th-assistant" className={`${s.panel} ${open ? s.open : ""}`} role="dialog" aria-label="Think Health assistant" aria-hidden={!open}>
        <header className={s.hd}>
          <AshaAvatar size={40} online />
          <div>
            <b>Asha · Think Health</b>
            <small>Replies instantly · Sales team Mon–Sat</small>
          </div>
          <button type="button" className={s.x} onClick={() => setOpen(false)} aria-label="Close assistant" tabIndex={open ? 0 : -1}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </header>

        <div className={s.list} ref={list} aria-live="polite">
          {msgs.map((m, i) => {
            const first = m.from === "bot" && msgs[i - 1]?.from !== "bot";
            return (
              <div key={i} className={m.from === "bot" ? s.row : s.rowMe}>
                {m.from === "bot" && (first ? <AshaAvatar size={28} /> : <span className={s.gap} />)}
                <div className={`${s.m} ${m.from === "me" ? s.me : s.bot} ${m.r.tone === "danger" ? s.danger : ""} ${m.r.tone === "warn" ? s.warn : ""}`}>
                  <Rich text={m.r.text} />
                </div>
              </div>
            );
          })}
          {typing && <div className={s.row}><span className={s.gap} /><div className={`${s.m} ${s.bot} ${s.typing}`} aria-label="Asha is typing"><i /><i /><i /></div></div>}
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
