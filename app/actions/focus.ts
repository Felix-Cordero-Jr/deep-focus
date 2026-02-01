/**
 * =========================================================
 * app/actions/focus.ts
 * Server Actions: focus sessions
 * =========================================================
 */
"use server";

import { supabaseServer } from "@/lib/supabase/server";

export async function startFocusSession(taskTitle: string) {
  const supabase = supabaseServer();
  const { data: auth } = await supabase.auth.getUser();
  const userId = auth.user?.id;
  if (!userId) throw new Error("Not authenticated");

  // Section: Create focus session row
  const { data, error } = await supabase
    .from("focus_sessions")
    .insert({ user_id: userId, task_title: taskTitle, started_at: new Date().toISOString() })
    .select("id")
    .single();

  if (error) throw new Error(error.message);
  return { sessionId: data.id as string };
}

export async function endFocusSession(input: {
  sessionId: string;
  rating: number;
  notes: string;
  durationSec: number;
}) {
  const supabase = supabaseServer();
  const { data: auth } = await supabase.auth.getUser();
  const userId = auth.user?.id;
  if (!userId) throw new Error("Not authenticated");

  // Section: Update session row (RLS ensures only own rows)
  const { error } = await supabase
    .from("focus_sessions")
    .update({
      ended_at: new Date().toISOString(),
      duration_sec: input.durationSec,
      rating: input.rating,
      notes: input.notes
    })
    .eq("id", input.sessionId)
    .eq("user_id", userId);

  if (error) throw new Error(error.message);
}

export async function listRecentFocusSessions(limit = 20) {
  const supabase = supabaseServer();
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("Not authenticated");

  const { data: rows } = await supabase
    .from("focus_sessions")
    .select("id,task_title,started_at,ended_at,duration_sec,rating")
    .order("started_at", { ascending: false })
    .limit(limit);

  return rows ?? [];
}
