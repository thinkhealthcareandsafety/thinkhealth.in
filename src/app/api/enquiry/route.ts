import { NextResponse } from "next/server";

// Receives the contact / booking forms and forwards them to the team.
// Set ENQUIRY_WEBHOOK_URL (e.g. a Zoho Flow / Zoho CRM webform / Make webhook) in the hosting env.
export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid body" }, { status: 400 });
  }
  const str = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const lead = {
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
  const hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (hook) {
    const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) });
    if (!r.ok) return NextResponse.json({ ok: false }, { status: 502 });
  } else {
    console.log("[enquiry]", lead);
  }
  return NextResponse.json({ ok: true });
}
