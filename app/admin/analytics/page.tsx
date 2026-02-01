/**
 * =========================================================
 * app/admin/analytics/page.tsx
 * Basic analytics from events table (MVP)
 * =========================================================
 */
import { Card } from "@/components/ui/Card";
import { adminAnalyticsSummary } from "@/app/actions/admin";

export default async function AdminAnalyticsPage() {
  const summary = await adminAnalyticsSummary();

  return (
    <main>
      <h1 className="text-2xl font-bold">Analytics</h1>
      <p className="mt-2 text-slate-600">MVP analytics. Expand with charts later.</p>

      <Card className="mt-6">
        <pre className="text-xs whitespace-pre-wrap">
          {JSON.stringify(summary, null, 2)}
        </pre>
      </Card>
    </main>
  );
}
