/**
 * =========================================================
 * components/app/Charts.tsx
 * Placeholder charts component
 * - Keep simple for MVP: show numbers, not heavy chart libs.
 * =========================================================
 */
import { Card } from "@/components/ui/Card";

export function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <Card>
      <div className="text-sm text-slate-600">{label}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
    </Card>
  );
}
