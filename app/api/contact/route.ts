import { NextResponse } from "next/server";

// Sends contact-form messages through Resend (https://resend.com).
// Set RESEND_API_KEY in Vercel. Optional: CONTACT_TO (defaults to Andrei's address)
// and CONTACT_FROM (defaults to Resend's shared sender, which needs no domain setup).
const to = process.env.CONTACT_TO || "andreinavrotskii101@gmail.com";
const from = process.env.CONTACT_FROM || "andreinavrotskii.com <onboarding@resend.dev>";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try { data = await request.json(); } catch { return NextResponse.json({ error: "invalid" }, { status: 400 }); }

  // Spam traps: a hidden field people never fill, and a minimum time on the page.
  if (clean(data.website, 200) || Date.now() - Number(data.started || 0) < 3000) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(data.name, 120);
  const email = clean(data.email, 200);
  const subject = clean(data.subject, 200);
  const message = clean(data.message, 5000);
  if (!name || !emailPattern.test(email) || message.length < 2) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "unconfigured" }, { status: 503 });

  const site = clean(data.site, 40) || "andreinavrotskii.com";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({
      from, to: [to], reply_to: email,
      subject: "[" + site + "] " + (subject || "Message from " + name),
      text: "From: " + name + " <" + email + ">\nSite: " + site + "\n\n" + message,
    }),
  });
  if (!response.ok) return NextResponse.json({ error: "send" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
