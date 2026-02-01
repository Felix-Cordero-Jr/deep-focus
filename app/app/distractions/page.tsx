/**
 * =========================================================
 * app/app/distractions/page.tsx
 * Distraction log page
 * =========================================================
 */
import { Card } from "@/components/ui/Card";
import { listDistractions } from "@/app/actions/distractions";
import { DistractionClient } from "./DistractionClient";

export default async function DistractionsPage() {
  const rows = await listDistractions(50);

  return (
    <main>
      <h1 className="text-2xl font-bold">Distractions</h1>
      <p className="mt-2 text-slate-600">Log distractions fast. Review patterns weekly.</p>

      <Card className="mt-6">
        <h2 className="font-semibold">Quick add</h2>
        <DistractionClient />
      </Card>

      <Card className="mt-6">
        <h2 className="font-semibold">Recent</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {rows.map((d: any) => (
            <li key={d.id} className="border-t pt-2">
              <div className="flex justify-between">
                <span className="font-medium">{d.category}</span>
                <span className="text-slate-500">{new Date(d.occurred_at).toLocaleString()}</span>
              </div>
              {d.note ? <div className="text-slate-600">{d.note}</div> : null}
            </li>
          ))}
          {rows.length === 0 ? <li className="text-slate-500">No distractions logged yet.</li> : null}
        </ul>
      </Card>
    </main>
  );
}
