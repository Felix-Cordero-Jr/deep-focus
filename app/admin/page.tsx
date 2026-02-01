/**
 * =========================================================
 * app/admin/page.tsx
 * Admin overview
 * =========================================================
 */
import { Card } from "@/components/ui/Card";
import { StatCard } from "@/components/app/Charts";
import { adminAnalyticsSummary } from "@/app/actions/admin";

export default async function AdminHome() {
  const summary = await adminAnalyticsSummary();

  return (
    <main>
      <h1 className="text-2xl font-bold">Admin overview</h1>
      <Card className="mt-4">
        <p className="text-sm text-slate-600">Quick health metrics for the app.</p>
      </Card>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <StatCard label="Users" value={summary.users} />
        <StatCard label="Events" value={summary.events} />
        <StatCard label="Focus sessions" value={summary.focus_sessions} />
      </div>
    </main>
  );
}
