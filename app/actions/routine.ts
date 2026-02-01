/**
 * =========================================================
 * app/actions/routine.ts
 * Server Actions: routine upsert
 * =========================================================
 */
"use server";

import { supabaseServer } from "@/lib/supabase/server";

export async function getRoutine() {
  const supabase = supabaseServer();
  const { data } = await supabase.auth.getUser();
  const userId = data.user?.id;
  if (!userId) throw new Error("Not authenticated");

  const { data: row } = await supabase
    .from("routines")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  return row ?? null;
}

export async function saveRoutine(input: { timezone?: string; blocks: any[]; flexibility_rules: any }) {
  const supabase = supabaseServer();
  const { data } = await supabase.auth.getUser();
  const userId = data.user?.id;
  if (!userId) throw new Error("Not authenticated");

  const payload = {
    user_id: userId,
    timezone: input.timezone ?? "Asia/Manila",
    blocks: input.blocks ?? [],
    flexibility_rules: input.flexibility_rules ?? {}
  };

  const { error } = await supabase
    .from("routines")
    .upsert(payload, { onConflict: "user_id" });

  if (error) throw new Error(error.message);
}
