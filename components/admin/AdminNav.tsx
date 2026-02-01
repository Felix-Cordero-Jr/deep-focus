/**
 * =========================================================
 * components/admin/AdminNav.tsx
 * Admin nav for dashboard
 * =========================================================
 */
import Link from "next/link";

export function AdminNav() {
  return (
    <nav className="flex items-center justify-between py-4">
      <Link href="/admin" className="font-semibold">Admin</Link>
      <div className="flex gap-4 text-sm">
        <Link href="/admin/users">Users</Link>
        <Link href="/admin/content/modules">Modules</Link>
        <Link href="/admin/analytics">Analytics</Link>
        <Link href="/app">App</Link>
      </div>
    </nav>
  );
}
