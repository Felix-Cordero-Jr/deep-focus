/**
 * =========================================================
 * app/admin/layout.tsx
 * Admin layout + role guard
 * =========================================================
 */
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import { AdminNav } from "@/components/admin/AdminNav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = supabaseServer();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("user_id", data.user.id)
    .single();

  if (profile?.role !== "admin") {
    return (
      <div className="py-10">
        <h1 className="text-2xl font-bold">Not authorized</h1>
        <p className="mt-2 text-slate-600">This area is for admins only.</p>
      </div>
    );
  }

  return (
    <div className="py-6">
      <AdminNav />
      <div className="mt-4">{children}</div>
    </div>
  );
}
