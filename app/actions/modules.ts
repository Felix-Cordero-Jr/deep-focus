/**
 * =========================================================
 * app/actions/modules.ts
 * Server Actions: modules + progress
 * =========================================================
 */
"use server";

import { supabaseServer } from "@/lib/supabase/server";

export async function getProfile() {
  // Section: Load logged-in user's profile (plan/role)
  const supabase = supabaseServer();
  const { data: auth } = await supabase.auth.getUser();
  const userId = auth.user?.id;
  if (!userId) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("user_id,name,role,plan,plan_status,timezone,last_active_at")
    .eq("user_id", userId)
    .single();

  return profile ?? null;
}

export async function listModules() {
  // Section: Return active modules (RLS allows read)
  const supabase = supabaseServer();
  const { data: rows } = await supabase
    .from("modules")
    .select("id,slug,title,description,sort_order,is_premium,is_active")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  return rows ?? [];
}

export async function getModuleBySlug(slug: string) {
  const supabase = supabaseServer();

  // Section: Module
  const { data: moduleRow } = await supabase
    .from("modules")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!moduleRow) return null;

  // Section: Progress for current user
  const { data: auth } = await supabase.auth.getUser();
  const userId = auth.user?.id;
  if (!userId) return { moduleRow, progress: null };

  const { data: progress } = await supabase
    .from("module_progress")
    .select("*")
    .eq("user_id", userId)
    .eq("module_id", moduleRow.id)
    .maybeSingle();

  return { moduleRow, progress: progress ?? null };
}

export async function upsertModuleProgress(input: {
  module_id: string;
  status: "not_started" | "in_progress" | "completed";
  checklist_state?: any;
  reflection_text?: string;
}) {
  const supabase = supabaseServer();
  const { data: auth } = await supabase.auth.getUser();
  const userId = auth.user?.id;
  if (!userId) throw new Error("Not authenticated");

  // Section: Upsert progress (unique user_id + module_id)
  const payload: any = {
    user_id: userId,
    module_id: input.module_id,
    status: input.status,
    checklist_state: input.checklist_state ?? {},
    reflection_text: input.reflection_text ?? null
  };

  if (input.status === "completed") payload.completed_at = new Date().toISOString();

  const { error } = await supabase
    .from("module_progress")
    .upsert(payload, { onConflict: "user_id,module_id" });

  if (error) throw new Error(error.message);
}
