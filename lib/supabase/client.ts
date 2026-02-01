/**
 * =========================================================
 * lib/supabase/client.ts
 * Browser Supabase Client
 * - Use inside Client Components only.
 * - Never expose service role keys to the browser.
 * =========================================================
 */
import { createClient } from "@supabase/supabase-js";

export function supabaseBrowser() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  if (!url || !anonKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY");
  }
  return createClient(url, anonKey, {
    auth: { persistSession: true, autoRefreshToken: true }
  });
}
