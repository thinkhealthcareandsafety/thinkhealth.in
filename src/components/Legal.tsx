import Link from "next/link";
import { legal, type Block } from "@/lib/legal";
import { breadcrumbLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import s from "./Page.module.css";

type Node = { t: "h"; v: string } | { t: "p"; v: string } | { t: "ul"; v: string[] };

// Groups consecutive list items into one <ul>.
function group(blocks: Block[]): Node[] {
  const out: Node[] = [];
  for (const [t, v] of blocks) {
    const last = out[out.length - 1];
    if (t === "li") {
      if (last?.t === "ul") last.v.push(v);
      else out.push({ t: "ul", v: [v] });
    } else out.push(t === "h" ? { t: "h", v } : { t: "p", v });
  }
  return out;
}

export default function Legal({ k, path }: { k: string; path: string }) {
  const doc = legal[k];
  return (
    <div className={s.page}>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: doc.title, path }])} />
      <div className="wrap">
        <header className={s.top}>
          <p className={s.crumb}><Link href="/">Home</Link> / {doc.title}</p>
          <h1 className={s.h1}>{doc.title}</h1>
          <p className={s.meta}>Think Health Care and Safety, Pune. Questions? Email <a href="mailto:sales@thinkhealth.in">sales@thinkhealth.in</a></p>
        </header>
        <article className={s.prose}>
          {group(doc.blocks).map((n, i) =>
            n.t === "h" ? <h2 key={i}>{n.v}</h2> : n.t === "p" ? <p key={i}>{n.v}</p> : <ul key={i}>{n.v.map((x, j) => <li key={j}>{x}</li>)}</ul>
          )}
        </article>
      </div>
    </div>
  );
}
