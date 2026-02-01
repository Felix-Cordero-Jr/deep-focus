/**
 * =========================================================
 * app/app/focus/page.tsx
 * Focus session page
 * =========================================================
 */
import { FocusTimer } from "@/components/app/FocusTimer";
import { Card } from "@/components/ui/Card";
import { listRecentFocusSessions, startFocusSession, endFocusSession } from "@/app/actions/focus";

export default async function FocusPage() {
  const recent = await listRecentFocusSessions(10);

  return (
    <main>
      <h1 className="text-2xl font-bold">Focus</h1>
      <p className="mt-2 text-slate-600">Single-tasking sessions with notes and rating.</p>

      {/* Section: Focus timer client component */}
      <FocusTimer
        onStart={async (taskTitle) => {
          "use server";
          return await startFocusSession(taskTitle);
        }}
        onEnd={async (sessionId, rating, notes) => {
          "use server";
          // NOTE: duration is computed client-side by FocusTimer seconds.
          // For MVP we pass 0 and store real duration later if you want.
          await endFocusSession({ sessionId, rating, notes, durationSec: 0 });
        }}
      />

      {/* Section: Recent sessions */}
      <Card className="mt-6">
        <h2 className="font-semibold">Recent sessions</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {recent.map((s: any) => (
            <li key={s.id} className="flex justify-between border-t pt-2">
              <span>{s.task_title ?? "Untitled"}</span>
              <span className="text-slate-500">rating: {s.rating ?? "-"}</span>
            </li>
          ))}
          {recent.length === 0 ? <li className="text-slate-500">No sessions yet.</li> : null}
        </ul>
      </Card>
    </main>
  );
}
