import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

// Receives the contact and booking forms and sends each lead to:
//  1. the sales inbox by email (Zoho Mail SMTP)      -> SMTP_USER, SMTP_PASS [, SMTP_HOST, ENQUIRY_TO]
//  2. Zoho CRM as a new Lead (OAuth refresh token)    -> ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN [, ZOHO_ACCOUNTS_URL, ZOHO_API_URL]
//  3. optionally any webhook                          -> ENQUIRY_WEBHOOK_URL
// Each channel runs only when its settings exist. The visitor sees success if at least one channel took the lead.

type Lead = {
  name: string; organization: string; email: string; phone: string; address: string;
  message: string; needs: string[]; page: string; received: string;
};

const esc = (v: string) => v.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string);

async function sendMail(lead: Lead) {
  const user = process.env.SMTP_USER, pass = process.env.SMTP_PASS;
  if (!user || !pass) return "off";
  const t = nodemailer.createTransport({ host: process.env.SMTP_HOST || "smtp.zoho.in", port: 465, secure: true, auth: { user, pass } });
  const rows: [string, string][] = [
    ["Name", lead.name], ["Organisation", lead.organization], ["Email", lead.email], ["Phone", lead.phone],
    ["City / address", lead.address], ["Interested in", lead.needs.join(", ")], ["Message", lead.message], ["Page", lead.page],
  ];
  await t.sendMail({
    from: `"Think Health website" <${user}>`,
    to: process.env.ENQUIRY_TO || "sales@thinkhealth.in",
    replyTo: lead.email,
    subject: `New enquiry: ${lead.organization || lead.name}${lead.needs.length ? ` (${lead.needs.join(", ")})` : ""}`,
    text: rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
      .filter(([, v]) => v)
      .map(([k, v]) => `<tr><td style="color:#5e6470;vertical-align:top"><b>${k}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
      .join("")}</table>`,
  });
  return "sent";
}

let token: { v: string; until: number } | null = null;
async function zohoToken() {
  if (token && token.until > Date.now()) return token.v;
  const q = new URLSearchParams({
    refresh_token: process.env.ZOHO_REFRESH_TOKEN!, client_id: process.env.ZOHO_CLIENT_ID!,
    client_secret: process.env.ZOHO_CLIENT_SECRET!, grant_type: "refresh_token",
  });
  const r = await fetch(`${process.env.ZOHO_ACCOUNTS_URL || "https://accounts.zoho.in"}/oauth/v2/token?${q}`, { method: "POST" });
  const j = (await r.json()) as { access_token?: string; expires_in?: number; error?: string };
  if (!j.access_token) throw new Error(`Zoho token: ${j.error || r.status}`);
  token = { v: j.access_token, until: Date.now() + ((j.expires_in || 3600) - 120) * 1000 };
  return token.v;
}

async function sendCrm(lead: Lead) {
  if (!process.env.ZOHO_CLIENT_ID || !process.env.ZOHO_CLIENT_SECRET || !process.env.ZOHO_REFRESH_TOKEN) return "off";
  const parts = lead.name.split(/\s+/);
  const first = parts.length > 1 ? parts.slice(0, -1).join(" ") : "";
  const last = parts.length > 1 ? parts[parts.length - 1] : lead.name;
  const body = {
    data: [{
      First_Name: first || undefined,
      Last_Name: last,
      Company: lead.organization || lead.name,
      Email: lead.email,
      Phone: lead.phone || undefined,
      City: lead.address || undefined,
      Lead_Source: "Website",
      Description: [lead.needs.length ? `Interested in: ${lead.needs.join(", ")}` : "", lead.message, `Page: ${lead.page}`].filter(Boolean).join("\n"),
    }],
    trigger: ["workflow", "approval"],
  };
  const r = await fetch(`${process.env.ZOHO_API_URL || "https://www.zohoapis.in"}/crm/v2/Leads`, {
    method: "POST",
    headers: { Authorization: `Zoho-oauthtoken ${await zohoToken()}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`Zoho CRM ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return "sent";
}

async function sendHook(lead: Lead) {
  const hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!hook) return "off";
  const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) });
  if (!r.ok) throw new Error(`Webhook ${r.status}`);
  return "sent";
}

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid body" }, { status: 400 });
  }
  const str = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const lead: Lead = {
    name: str(data.name, 120),
    organization: str(data.organization, 160),
    email: str(data.email, 160),
    phone: str(data.phone, 40),
    address: str(data.address, 300),
    message: str(data.message, 2000),
    needs: Array.isArray(data.needs) ? data.needs.slice(0, 10).map((x) => str(x, 60)) : [],
    page: str(data.page, 120),
    received: new Date().toISOString(),
  };
  if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ ok: false, error: "Name and a valid email are required" }, { status: 422 });
  }

  const res = await Promise.allSettled([sendMail(lead), sendCrm(lead), sendHook(lead)]);
  const names = ["email", "crm", "webhook"];
  res.forEach((r, k) => r.status === "rejected" && console.error(`[enquiry] ${names[k]} failed:`, r.reason));
  const sent = res.some((r) => r.status === "fulfilled" && r.value === "sent");
  const anyOn = res.some((r) => !(r.status === "fulfilled" && r.value === "off"));
  if (!anyOn) {
    console.log("[enquiry] no channel configured", lead);
    return NextResponse.json({ ok: true });
  }
  // Channel status helps diagnose delivery; error text never contains credentials.
  const status = Object.fromEntries(res.map((r, k) => [names[k], r.status === "fulfilled" ? r.value : String(r.reason).slice(0, 200)]));
  return sent ? NextResponse.json({ ok: true, ...(data.debug === "th-check" ? { status } : {}) }) : NextResponse.json({ ok: false }, { status: 502 });
}
