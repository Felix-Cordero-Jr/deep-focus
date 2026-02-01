"use client";
/**
 * =========================================================
 * components/app/FocusTimer.tsx
 * Simple focus timer (single-tasking)
 * - Starts/stops locally
 * - Calls server actions (start/end) passed as props
 * =========================================================
 */
import React from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function FocusTimer({
  onStart,
  onEnd
}: {
  onStart: (taskTitle: string) => Promise<{ sessionId: string } | null>;
  onEnd: (sessionId: string, rating: number, notes: string) => Promise<void>;
}) {
  const [task, setTask] = React.useState("");
  const [running, setRunning] = React.useState(false);
  const [seconds, setSeconds] = React.useState(0);
  const [sessionId, setSessionId] = React.useState<string | null>(null);
  const [rating, setRating] = React.useState(5);
  const [notes, setNotes] = React.useState("");

  // Section: Timer tick
  React.useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  async function handleStart() {
    if (!task.trim()) return;
    const res = await onStart(task.trim());
    if (!res) return;
    setSessionId(res.sessionId);
    setSeconds(0);
    setRunning(true);
  }

  async function handleEnd() {
    if (!sessionId) return;
    setRunning(false);
    await onEnd(sessionId, rating, notes);
    setSessionId(null);
    setTask("");
    setNotes("");
    setSeconds(0);
  }

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 p-5">
      <h2 className="text-lg font-semibold">Focus session</h2>

      {/* Section: Task input */}
      <div className="mt-3 grid gap-2">
        <label className="text-sm font-medium">Single task</label>
        <Input value={task} onChange={(e) => setTask(e.target.value)} placeholder="e.g., Build module page UI" disabled={running} />
      </div>

      {/* Section: Timer display */}
      <div className="mt-5 text-4xl font-bold tabular-nums">{mm}:{ss}</div>

      {/* Section: Controls */}
      <div className="mt-4 flex gap-2">
        {!running ? (
          <Button onClick={handleStart} disabled={!task.trim()}>Start</Button>
        ) : (
          <Button variant="secondary" onClick={handleEnd}>End</Button>
        )}
      </div>

      {/* Section: End-of-session inputs */}
      <div className="mt-6 grid gap-2">
        <label className="text-sm font-medium">Rating (1–5)</label>
        <Input
          type="number"
          min={1}
          max={5}
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          disabled={!running && !sessionId}
        />
        <label className="text-sm font-medium">Notes</label>
        <Input
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="What distracted you? What worked?"
          disabled={!running && !sessionId}
        />
      </div>
    </div>
  );
}
