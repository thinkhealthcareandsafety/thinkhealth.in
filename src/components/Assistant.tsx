"use client";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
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

// The newest reply appears word by word, like it is being written.
function Stream({ text, live, onTick }: { text: string; live: boolean; onTick: () => void }) {
  const words = text.split(/(\s+)/);
  const [n, setN] = useState(live ? 0 : words.length);
  useEffect(() => {
    if (!live || n >= words.length) return;
    const id = window.setTimeout(() => { setN((x) => Math.min(words.length, x + 2)); onTick(); }, 22);
    return () => window.clearTimeout(id);
  }, [n, live, words.length, onTick]);
  return <Rich text={words.slice(0, n).join("")} />;
}

const hints: Record<string, string> = {
  "Trainings": "CPR, AED, first aid, fire and more",
  "Buy an AED": "Philips, ZOLL, Cardiac Science, Defibtech",
  "Safety packages": "AEDs, kits, training and software",
  "Price": "How pricing works for your team",
  "Contact sales": "Call, WhatsApp or email us",
};

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", r: welcome }]);
  const [typing, setTyping] = useState(false);
  const [val, setVal] = useState("");
  const [ctx, setCtx] = useState<Ctx>({});
  const [nudge, setNudge] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const [fresh, setFresh] = useState(-1); // index of the reply that should stream in
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem(KEY + "-nudge"); } catch {}
    if (seen) return;
    // Say hello once per visit, after the visitor has had time to look around.
    const show = setTimeout(() => { setNudge(true); try { sessionStorage.setItem(KEY + "-nudge", "1"); } catch {} }, 25000);
    const hide = setTimeout(() => setNudge(false), 33000);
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
  // Scrolling over the open chat scrolls the chat, never the page behind it.
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = panel.current;
    if (!open || !el) return;
    const phone = window.matchMedia("(max-width: 600px)").matches;
    const html = document.documentElement;
    if (phone) html.style.overflow = "hidden";
    let ty = 0;
    const blocked = (target: EventTarget | null, dy: number) => {
      const l = list.current;
      if (!l || !(target instanceof Node) || !l.contains(target)) return true;
      if (dy < 0) return l.scrollTop <= 0;
      return l.scrollTop + l.clientHeight >= l.scrollHeight - 1;
    };
    const wheel = (e: WheelEvent) => { if (blocked(e.target, e.deltaY)) e.preventDefault(); };
    const start = (e: TouchEvent) => { ty = e.touches[0].clientY; };
    const move = (e: TouchEvent) => { const dy = ty - e.touches[0].clientY; if (blocked(e.target, dy)) e.preventDefault(); };
    el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchmove", move, { passive: false });
    return () => {
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("touchstart", start);
      el.removeEventListener("touchmove", move);
      if (phone) html.style.overflow = "";
    };
  }, [open]);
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
      setMsgs((m) => { setFresh(m.length); return [...m, { from: "bot", r }]; });
    }, r.tone === "danger" ? 150 : 520);
  };

  const last = msgs[msgs.length - 1];
  const empty = msgs.length === 1;
  const reset = () => { setMsgs([{ from: "bot", r: welcome }]); setCtx({}); setFresh(-1); setVal(""); input.current?.focus(); };
  const follow = useCallback(() => list.current?.scrollTo({ top: list.current.scrollHeight }), []);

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
          <b>Think Health Assistant</b> Questions about training or AEDs? Ask me.
        </button>
      )}

      <section ref={panel} data-lenis-prevent id="th-assistant" className={`${s.panel} ${open ? s.open : ""}`} role="dialog" aria-label="Think Health assistant" aria-hidden={!open}>
        <header className={s.hd}>
          <AshaAvatar size={34} online />
          <div>
            <b>Think Health Assistant</b>
            <small>Replies instantly</small>
          </div>
          {!empty && (
            <button type="button" className={s.icon} onClick={reset} aria-label="Start a new chat" title="New chat" tabIndex={open ? 0 : -1}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
            </button>
          )}
          <button type="button" className={s.icon} onClick={() => setOpen(false)} aria-label="Close assistant" tabIndex={open ? 0 : -1}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </header>

        <div className={s.list} ref={list} aria-live="polite">
          {empty ? (
            <div className={s.hello}>
              <AshaAvatar size={52} />
              <h2>How can I help?</h2>
              <p>Ask about training, AEDs, safety packages or our software.</p>
              <div className={s.cards}>
                {(welcome.next || []).slice(0, 4).map((n) => (
                  <button key={n} type="button" onClick={() => ask(n)} tabIndex={open ? 0 : -1}>
                    <b>{n}</b>
                    {hints[n] && <small>{hints[n]}</small>}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            msgs.map((m, i) => i === 0 ? null : (
              m.from === "me" ? (
                <div key={i} className={s.me}><Rich text={m.r.text} /></div>
              ) : (
                <div key={i} className={s.bot}>
                  <AshaAvatar size={26} />
                  <div className={`${s.txt} ${m.r.tone === "danger" ? s.danger : ""} ${m.r.tone === "warn" ? s.warn : ""}`}>
                    <Stream text={m.r.text} live={i === fresh} onTick={follow} />
                  </div>
                </div>
              )
            ))
          )}
          {typing && <div className={s.bot}><AshaAvatar size={26} /><div className={s.think} aria-label="Assistant is typing"><i /><i /><i /></div></div>}
          {!empty && !typing && last.from === "bot" && last.r.next && (
            <div className={s.next}>
              {last.r.next.map((n) => (
                <button key={n} type="button" onClick={() => ask(n)} tabIndex={open ? 0 : -1}>{n}</button>
              ))}
            </div>
          )}
        </div>

        <form className={s.bar} onSubmit={(e) => { e.preventDefault(); ask(val); }}>
          <div className={s.box}>
            <input ref={input} value={val} onChange={(e) => setVal(e.target.value)} placeholder="Ask about training, AEDs, prices…" aria-label="Your question" maxLength={300} tabIndex={open ? 0 : -1} />
            <button type="submit" aria-label="Send" disabled={!val.trim()} tabIndex={open ? 0 : -1}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
            </button>
          </div>
          <p className={s.foot}>Answers can be incomplete. In a medical emergency, call <strong>112</strong> first.</p>
        </form>
      </section>
    </>
  );
}
