/**
 * =========================================================
 * app/api/stripe/checkout/route.ts
 * Create Stripe checkout session (subscription)
 * - Requires user logged in (cookie session)
 * - TODO: Set your Stripe price ID in env: NEXT_PUBLIC_STRIPE_PRICE_ID
 * =========================================================
 */
import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
import { stripeServer } from "@/lib/stripe/stripe";

export async function POST() {
  const supabase = supabaseServer();
  const { data } = await supabase.auth.getUser();
  const user = data.user;
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const priceId = process.env.NEXT_PUBLIC_STRIPE_PRICE_ID;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  if (!priceId || !process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 501 });
  }

  const stripe = stripeServer();

  // Section: Create checkout session
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${appUrl}/app?upgraded=1`,
    cancel_url: `${appUrl}/pricing`,
    customer_email: user.email ?? undefined,
    metadata: { user_id: user.id }
  });

  return NextResponse.json({ url: session.url });
}
