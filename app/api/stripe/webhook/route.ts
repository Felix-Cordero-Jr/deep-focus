/**
 * =========================================================
 * app/api/stripe/webhook/route.ts
 * Stripe webhook -> update subscriptions + profiles
 * - Requires STRIPE_WEBHOOK_SECRET
 * - Uses Supabase service role key on server (NOT included here)
 *   For production: add SUPABASE_SERVICE_ROLE_KEY and use it ONLY here.
 * =========================================================
 */
import { NextResponse } from "next/server";
import Stripe from "stripe";

// IMPORTANT:
// This webhook needs privileged DB writes (admin-only).
// Best practice: use SUPABASE_SERVICE_ROLE_KEY here.
// For MVP, we return 501 unless you configure it.

export async function POST(req: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const stripeKey = process.env.STRIPE_SECRET_KEY;

  if (!webhookSecret || !stripeKey) {
    return NextResponse.json({ error: "Stripe webhook not configured" }, { status: 501 });
  }

  const stripe = new Stripe(stripeKey, { apiVersion: "2024-06-20" });

  const sig = req.headers.get("stripe-signature");
  if (!sig) return NextResponse.json({ error: "missing signature" }, { status: 400 });

  const rawBody = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }

  // TODO:
  // - Use service role key to upsert subscriptions table
  // - Update profiles.plan to 'premium' when subscription active
  // - Downgrade when canceled
  // For now we acknowledge the event.

  return NextResponse.json({ received: true, type: event.type });
}
