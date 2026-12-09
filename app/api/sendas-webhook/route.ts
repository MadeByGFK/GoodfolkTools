import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";

// Stripe webhook for the Gmail Send-as refundable-deposit test
// (sendas.goodfolkdigital.com). On checkout.session.completed for the $5
// deposit payment link, sends the confirmation email via Resend restating
// the not-built-yet disclosure and refund terms.
//
// Required env:
//   STRIPE_SENDAS_WEBHOOK_SECRET - signing secret of the Stripe webhook
//     endpoint (Goodfolk Stripe account) pointing at this route.
//   RESEND_FULL_ACCESS_KEY - already set for /api/subscribe.
// Optional env:
//   SENDAS_PAYMENT_LINK_ID - when set, only sessions from this payment
//     link trigger the email. When unset, sessions are matched on
//     amount_total === 500 (USD) — set the link id once known.

export const runtime = "nodejs";

function verifyStripeSignature(
  payload: string,
  header: string | null,
  secret: string,
): boolean {
  if (!header) return false;
  const parts = new Map(
    header.split(",").map((kv) => {
      const i = kv.indexOf("=");
      return [kv.slice(0, i), kv.slice(i + 1)] as const;
    }),
  );
  const timestamp = parts.get("t");
  const signature = parts.get("v1");
  if (!timestamp || !signature) return false;
  // Reject stale events (5 minute tolerance, Stripe's default).
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const expected = createHmac("sha256", secret)
    .update(`${timestamp}.${payload}`)
    .digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}

const CONFIRMATION_TEXT = `Thanks for your $5 deposit.

To restate plainly what you signed up for: this Chrome extension does not exist yet. We are testing whether enough people want it before we build it.

- We decide whether to build by December 29, 2026, and we'll email you either way.
- Your deposit is fully refundable: cancel any time before launch for a full refund — just reply to this email or write to gfk@goodfolkdigital.com.
- If we don't build, or haven't launched by March 15, 2027, your $5 is refunded automatically. No need to ask.
- If we do launch, your deposit covers your first month (planned price $5 per address per month, desktop Chrome only).

Questions: gfk@goodfolkdigital.com

— Goodfolk Digital
Not affiliated with Google.`;

export async function POST(request: Request) {
  const secret = process.env.STRIPE_SENDAS_WEBHOOK_SECRET;
  const resendKey = process.env.RESEND_FULL_ACCESS_KEY;
  if (!secret || !resendKey) {
    return NextResponse.json({ error: "not configured" }, { status: 503 });
  }

  const payload = await request.text();
  if (
    !verifyStripeSignature(
      payload,
      request.headers.get("stripe-signature"),
      secret,
    )
  ) {
    return NextResponse.json({ error: "bad signature" }, { status: 400 });
  }

  let event: {
    type?: string;
    data?: { object?: Record<string, unknown> };
  };
  try {
    event = JSON.parse(payload);
  } catch {
    return NextResponse.json({ error: "bad json" }, { status: 400 });
  }

  if (event.type !== "checkout.session.completed") {
    return NextResponse.json({ received: true, ignored: event.type });
  }

  const session = event.data?.object ?? {};
  const linkId = process.env.SENDAS_PAYMENT_LINK_ID;
  const matches = linkId
    ? session.payment_link === linkId
    : session.amount_total === 500 && session.currency === "usd";
  if (!matches) {
    return NextResponse.json({ received: true, ignored: "not deposit" });
  }

  const details = session.customer_details as
    | { email?: string }
    | undefined;
  const email = details?.email ?? (session.customer_email as string | undefined);
  if (!email) {
    return NextResponse.json({ received: true, ignored: "no email" });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Goodfolk Digital <gfk@goodfolkdigital.com>",
      to: [email],
      subject:
        "Your $5 refundable deposit — Gmail Send-as replacement (not built yet)",
      text: CONFIRMATION_TEXT,
    }),
  });

  if (!res.ok) {
    // Non-2xx makes Stripe retry, which is what we want if Resend hiccups.
    return NextResponse.json({ error: "email failed" }, { status: 502 });
  }
  return NextResponse.json({ received: true, emailed: true });
}
