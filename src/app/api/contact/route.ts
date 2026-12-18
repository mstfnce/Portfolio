import { NextRequest, NextResponse } from "next/server";
import { SOCIAL_LINKS } from "@/data/portfolio";

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 3;

const ipBuckets = new Map<string, number[]>();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(input: string): string {
  return input.replace(/[&<>"']/g, (char) => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[char] || char;
  });
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipBuckets.get(ip) || []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipBuckets.set(ip, timestamps);

  if (ipBuckets.size > 500) {
    for (const [key, list] of ipBuckets.entries()) {
      if (list.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        ipBuckets.delete(key);
      }
    }
  }

  return false;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, code: "RATE_LIMIT" },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, code: "VALIDATION" },
      { status: 400 }
    );
  }

  // Honeypot check: bots filling hidden "website" field are silently accepted without sending
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, mode: "filtered" });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (
    name.length < 2 ||
    name.length > 80 ||
    email.length > 120 ||
    !EMAIL_REGEX.test(email) ||
    message.length < 10 ||
    message.length > 2000
  ) {
    return NextResponse.json(
      { ok: false, code: "VALIDATION" },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
  const telegramChatId = process.env.TELEGRAM_CHAT_ID;
  const toEmail = process.env.CONTACT_TO_EMAIL || SOCIAL_LINKS.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  let delivered = false;

  if (resendKey) {
    const htmlContent = `
      <div style="font-family:system-ui,-apple-system,sans-serif;line-height:1.6;color:#111">
        <h2 style="margin:0 0 12px">Yeni Portfolyo Mesajı</h2>
        <p style="margin:0 0 6px"><strong>Gönderen:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
        <hr style="border:0;border-top:1px solid #ddd;margin:14px 0" />
        <p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>
      </div>
    `;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolyo] ${name} yeni bir mesaj gönderdi`,
        html: htmlContent,
      }),
    });

    if (resendRes.ok) {
      delivered = true;
    }
  }

  if (telegramToken && telegramChatId) {
    const text = `📬 Yeni Portfolyo Mesajı\n\n👤 ${name}\n✉️ ${email}\n\n${message}`;
    const tgRes = await fetch(
      `https://api.telegram.org/bot${telegramToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: telegramChatId,
          text,
        }),
      }
    );
    if (tgRes.ok) {
      delivered = true;
    }
  }

  if (delivered) {
    return NextResponse.json({ ok: true, mode: "live" });
  }

  if (process.env.NODE_ENV === "development") {
    console.info("\n[DEV /api/contact] Yeni iletişim formu mesajı:", {
      name,
      email,
      message,
    });
    return NextResponse.json({ ok: true, mode: "dev" });
  }

  return NextResponse.json(
    { ok: false, code: "DELIVERY_UNAVAILABLE" },
    { status: 503 }
  );
}
