/**
 * =========================================================
 * app/actions/distractions.ts
 * Server Actions: distractions CRUD
 * =========================================================
 */
"use server";

import { supabaseServer } from "@/lib/supabase/server";

export async function addDistraction(input: { category: string; note?: string; linked_session_id?: string | null }) {
  const supabase = supabaseServer();
  const { data: auth } = await supabase.auth.getUser();
  const userId = auth.user?.id;
  if (!userId) throw new Error("Not authenticated");

  const { error } = await supabase.from("distractions").insert({
    user_id: userId,
    category: input.category,
    note: input.note ?? null,
    linked_session_id: input.linked_session_id ?? null,
    occurred_at: new Date().toISOString()
  });

  if (error) throw new Error(error.message);
}

export async function listDistractions(limit = 50) {
  const supabase = supabaseServer();
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("Not authenticated");

  const { data: rows } = await supabase
    .from("distractions")
    .select("id,category,note,occurred_at,linked_session_id")
    .order("occurred_at", { ascending: false })
    .limit(limit);

  return rows ?? [];
}
