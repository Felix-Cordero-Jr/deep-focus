"use client";
/**
 * =========================================================
 * ModuleClient.tsx
 * Client portion for checklist + reflection saving
 * =========================================================
 */
import React from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { upsertModuleProgress } from "@/app/actions/modules";
import { trackEvent } from "@/lib/analytics/track";

export function ModuleClient({
  moduleId,
  initialProgress
}: {
  moduleId: string;
  initialProgress: any | null;
}) {
  const [reflection, setReflection] = React.useState(initialProgress?.reflection_text ?? "");
  const [status, setStatus] = React.useState<"not_started" | "in_progress" | "completed">(initialProgress?.status ?? "not_started");

  async function save(newStatus: typeof status) {
    setStatus(newStatus);
    await upsertModuleProgress({
      module_id: moduleId,
      status: newStatus,
      checklist_state: initialProgress?.checklist_state ?? {},
      reflection_text: reflection
    });
    await trackEvent({ event_name: "module_progress_saved", properties: { moduleId, status: newStatus } });
  }

  return (
    <div className="mt-6 grid gap-4">
      <Card>
        <h3 className="font-semibold">Reflection</h3>
        <p className="mt-1 text-sm text-slate-600">Write 1–2 lines. Keep it real.</p>
        <div className="mt-3">
          <Input value={reflection} onChange={(e) => setReflection(e.target.value)} placeholder="What will you do differently today?" />
        </div>
        <div className="mt-4 flex gap-2">
          <Button variant="secondary" onClick={() => save("in_progress")}>Save</Button>
          <Button onClick={() => save("completed")}>Complete</Button>
        </div>
        <p className="mt-3 text-xs text-slate-500">Current status: {status}</p>
      </Card>
    </div>
  );
}
