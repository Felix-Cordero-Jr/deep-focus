/**
 * =========================================================
 * app/actions/auth.ts
 * Optional auth-related server actions
 * =========================================================
 */
"use server";

import { supabaseServer } from "@/lib/supabase/server";

export async function signOut() {
  const supabase = supabaseServer();
  await supabase.auth.signOut();
}
