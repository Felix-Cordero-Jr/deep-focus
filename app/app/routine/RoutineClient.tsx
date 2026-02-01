"use client";
/**
 * =========================================================
 * RoutineClient.tsx
 * Client editor for routine blocks
 * - Stores blocks as JSON (simple MVP)
 * =========================================================
 */
import React from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { saveRoutine } from "@/app/actions/routine";

export function RoutineClient({ initial }: { initial: any | null }) {
  const [blocksJson, setBlocksJson] = React.useState(JSON.stringify(initial?.blocks ?? [], null, 2));
  const [rulesJson, setRulesJson] = React.useState(JSON.stringify(initial?.flexibility_rules ?? {}, null, 2));

  async function save() {
    const blocks = JSON.parse(blocksJson);
    const flexibility_rules = JSON.parse(rulesJson);
    await saveRoutine({ blocks, flexibility_rules });
    window.location.reload();
  }

  return (
    <Card className="mt-6">
      <h2 className="font-semibold">Routine blocks (JSON)</h2>
      <p className="mt-2 text-sm text-slate-600">
        MVP format. Later you can build a nice UI editor.
      </p>

      <textarea
        className="mt-4 min-h-[180px] w-full rounded-xl border border-slate-200 p-3 font-mono text-xs outline-none focus:ring-2 focus:ring-slate-300"
        value={blocksJson}
        onChange={(e) => setBlocksJson(e.target.value)}
      />

      <h3 className="mt-6 font-semibold">Flexibility rules (JSON)</h3>
      <textarea
        className="mt-4 min-h-[140px] w-full rounded-xl border border-slate-200 p-3 font-mono text-xs outline-none focus:ring-2 focus:ring-slate-300"
        value={rulesJson}
        onChange={(e) => setRulesJson(e.target.value)}
      />

      <div className="mt-4">
        <Button onClick={save}>Save routine</Button>
      </div>
    </Card>
  );
}
