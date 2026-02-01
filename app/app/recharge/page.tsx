/**
 * =========================================================
 * app/app/recharge/page.tsx
 * Recharge tools (MVP)
 * =========================================================
 */
import { Card } from "@/components/ui/Card";

export default function RechargePage() {
  return (
    <main>
      <h1 className="text-2xl font-bold">Recharge</h1>
      <p className="mt-2 text-slate-600">Recover energy so focus stays strong.</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="font-semibold">Quick break</h2>
          <ul className="mt-3 list-disc pl-5 text-sm text-slate-700">
            <li>Stand up + walk 2 minutes</li>
            <li>Drink water</li>
            <li>Look at something far away</li>
          </ul>
        </Card>
        <Card>
          <h2 className="font-semibold">End-of-day shutdown</h2>
          <ul className="mt-3 list-disc pl-5 text-sm text-slate-700">
            <li>Write tomorrow’s #1 priority</li>
            <li>Clear workspace</li>
            <li>Set “no-scroll” time</li>
          </ul>
        </Card>
      </div>
    </main>
  );
}
