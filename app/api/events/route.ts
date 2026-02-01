/**
 * =========================================================
 * app/api/events/route.ts
 * Server-side event ingest (optional)
 * - Accepts JSON payload: { event_name, properties, session_id }
 * - Uses user's session from cookies for auth.uid in RLS.
 * =========================================================
 */
import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const supabase = supabaseServer();
  const { data } = await supabase.auth.getUser();
  const userId = data.user?.id;

  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const event_name = String(body.event_name ?? "");
  if (!event_name) return NextResponse.json({ error: "event_name required" }, { status: 400 });

  const { error } = await supabase.from("events").insert({
    user_id: userId,
    event_name,
    properties: body.properties ?? {},
    session_id: body.session_id ?? null
  });

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  return NextResponse.json({ ok: true });
}
