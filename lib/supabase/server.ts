/**
 * =========================================================
 * lib/supabase/server.ts
 * Server Supabase Client
 * - Use in Server Components, Server Actions, Route Handlers.
 * - Uses cookies to read the logged-in session.
 * =========================================================
 */
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

export function supabaseServer() {
  const cookieStore = cookies();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  if (!url || !anonKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY");
  }

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll() {
        // NOTE:
        // In Next.js Server Components, cookies are read-only.
        // You set cookies in Route Handlers or Middleware if needed.
      }
    }
  });
}
