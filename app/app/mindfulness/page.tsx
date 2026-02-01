/**
 * =========================================================
 * app/app/mindfulness/page.tsx
 * Mindfulness tools (MVP)
 * =========================================================
 */
import { Card } from "@/components/ui/Card";

export default function MindfulnessPage() {
  return (
    <main>
      <h1 className="text-2xl font-bold">Mindfulness</h1>
      <p className="mt-2 text-slate-600">Train attention. Small reps daily.</p>

      <Card className="mt-6">
        <h2 className="font-semibold">1-minute reset</h2>
        <ol className="mt-3 list-decimal pl-5 text-sm text-slate-700">
          <li>Inhale 4 seconds</li>
          <li>Hold 2 seconds</li>
          <li>Exhale 6 seconds</li>
          <li>Repeat 5 times</li>
        </ol>
      </Card>
    </main>
  );
}
