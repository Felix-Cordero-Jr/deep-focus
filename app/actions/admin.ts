/**
 * =========================================================
 * app/actions/admin.ts
 * Server Actions: admin queries (requires admin role)
 * =========================================================
 */
"use server";

import { supabaseServer } from "@/lib/supabase/server";

async function requireAdmin() {
  const supabase = supabaseServer();
  const { data } = await supabase.auth.getUser();
  const userId = data.user?.id;
  if (!userId) throw new Error("Not authenticated");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("user_id", userId)
    .single();

  if (profile?.role !== "admin") throw new Error("Not authorized");
  return supabase;
}

export async function adminListUsers(limit = 100) {
  const supabase = await requireAdmin();
  const { data: rows } = await supabase
    .from("profiles")
    .select("user_id,name,role,plan,last_active_at")
    .order("created_at", { ascending: false })
    .limit(limit);

  return rows ?? [];
}

export async function adminListModules() {
  const supabase = await requireAdmin();
  const { data: rows } = await supabase
    .from("modules")
    .select("*")
    .order("sort_order", { ascending: true });
  return rows ?? [];
}

export async function adminUpdateModule(moduleId: string, updates: any) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("modules").update(updates).eq("id", moduleId);
  if (error) throw new Error(error.message);
}

export async function adminAnalyticsSummary() {
  const supabase = await requireAdmin();

  // Section: Basic counts (keep it simple for MVP)
  const [{ count: userCount }, { count: eventCount }, { count: sessionCount }] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase.from("events").select("*", { count: "exact", head: true }),
    supabase.from("focus_sessions").select("*", { count: "exact", head: true }),
  ]);

  return {
    users: userCount ?? 0,
    events: eventCount ?? 0,
    focus_sessions: sessionCount ?? 0
  };
}
