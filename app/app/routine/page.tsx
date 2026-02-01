/**
 * =========================================================
 * app/app/routine/page.tsx
 * Routine builder (MVP)
 * =========================================================
 */
import { getRoutine } from "@/app/actions/routine";
import { RoutineClient } from "./RoutineClient";

export default async function RoutinePage() {
  const routine = await getRoutine();

  return (
    <main>
      <h1 className="text-2xl font-bold">Routine</h1>
      <p className="mt-2 text-slate-600">Build structure + flexibility.</p>

      <RoutineClient initial={routine} />
    </main>
  );
}
