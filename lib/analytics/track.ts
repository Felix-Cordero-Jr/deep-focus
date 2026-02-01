/**
 * =========================================================
 * lib/analytics/track.ts
 * Client-side analytics tracking
 * - Inserts to public.events with RLS (user can insert own rows).
 * - For stronger abuse protection, switch to POST /api/events
 *   (included) and rate-limit it on the edge later.
 * =========================================================
 */
"use client";

import { supabaseBrowser } from "@/lib/supabase/client";

export type TrackEventInput = {
  event_name: string;
  properties?: Record<string, unknown>;
  session_id?: string;
};

export async function trackEvent(input: TrackEventInput) {
  const supabase = supabaseBrowser();
  const { data } = await supabase.auth.getUser();
  const userId = data.user?.id;
  if (!userId) return;

  await supabase.from("events").insert({
    user_id: userId,
    event_name: input.event_name,
    properties: input.properties ?? {},
    session_id: input.session_id ?? null
  });
}
