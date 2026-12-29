import { NextResponse } from "next/server";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const phone = String(body.phone || "").replace(/[\s-]/g, "");
  const email = String(body.email || "").trim();
  const interest = String(body.interest || "").trim();

  if (name.length < 2 || !/^(\+?91)?[6-9]\d{9}$/.test(phone)) {
    return NextResponse.json({ error: "Name or phone is not valid" }, { status: 422 });
  }

  const lead = {
    name,
    phone,
    email,
    interest,
    language: String(body.language || "English"),
    page: String(body.page || ""),
    receivedAt: new Date().toISOString(),
  };

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // ENQUIRY_WEBHOOK_SECRET lets the Google Sheet script reject anything that did not come from this site.
        body: JSON.stringify({ ...lead, token: process.env.ENQUIRY_WEBHOOK_SECRET || "" }),
      });
      if (!res.ok) throw new Error(`Webhook ${res.status}`);
      // A Google Apps Script web app always answers 200, so read its { ok } reply as well.
      const reply = await res.json().catch(() => null);
      if (reply && reply.ok === false) throw new Error(`Webhook said: ${reply.error || "not saved"}`);
    } catch (err) {
      console.error("Enquiry webhook failed:", err);
      return NextResponse.json({ error: "Could not save enquiry" }, { status: 502 });
    }
  } else {
    // No webhook configured yet: the lead is only logged on the server.
    console.log("New enquiry:", lead);
  }

  return NextResponse.json({ ok: true });
}
