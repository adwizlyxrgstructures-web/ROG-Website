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
        body: JSON.stringify(lead),
      });
      if (!res.ok) throw new Error(`Webhook ${res.status}`);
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
