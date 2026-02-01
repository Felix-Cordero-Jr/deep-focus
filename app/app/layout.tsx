/**
 * =========================================================
 * app/app/layout.tsx
 * Authenticated layout (nav + auth guard)
 * - Redirects to /login if not authenticated.
 * =========================================================
 */
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import { AppNav } from "@/components/app/AppNav";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = supabaseServer();

  // Section: Require auth
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");

  return (
    <div className="py-6">
      <AppNav />
      <div className="mt-4">{children}</div>
    </div>
  );
}
