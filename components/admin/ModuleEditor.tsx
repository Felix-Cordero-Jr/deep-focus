"use client";
/**
 * =========================================================
 * components/admin/ModuleEditor.tsx
 * Minimal module editor (admin CMS)
 * - Edits title/description/content JSON/premium flag
 * - Calls server action passed as prop
 * =========================================================
 */
import React from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

export function ModuleEditor({
  moduleRow,
  onSave
}: {
  moduleRow: any;
  onSave: (updates: any) => Promise<void>;
}) {
  const [title, setTitle] = React.useState(moduleRow.title ?? "");
  const [description, setDescription] = React.useState(moduleRow.description ?? "");
  const [isPremium, setIsPremium] = React.useState(Boolean(moduleRow.is_premium));
  const [content, setContent] = React.useState(JSON.stringify(moduleRow.content ?? {}, null, 2));

  return (
    <Card className="mt-4">
      <div className="grid gap-3">
        <div className="grid gap-1">
          <label className="text-sm font-medium">Title</label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Description</label>
          <Input value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" checked={isPremium} onChange={(e) => setIsPremium(e.target.checked)} />
          <span className="text-sm">Premium module</span>
        </div>
        <div className="grid gap-1">
          <label className="text-sm font-medium">Content (JSON)</label>
          <textarea
            className="min-h-[180px] w-full rounded-xl border border-slate-200 p-3 font-mono text-xs outline-none focus:ring-2 focus:ring-slate-300"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>
        <Button
          onClick={async () => {
            const parsed = JSON.parse(content);
            await onSave({ title, description, is_premium: isPremium, content: parsed });
          }}
        >
          Save
        </Button>
      </div>
    </Card>
  );
}
