"use client";
/**
 * =========================================================
 * DistractionClient.tsx
 * Client form to add distractions
 * =========================================================
 */
import React from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { addDistraction } from "@/app/actions/distractions";
import { trackEvent } from "@/lib/analytics/track";

export function DistractionClient() {
  const [category, setCategory] = React.useState("Social media");
  const [note, setNote] = React.useState("");

  async function submit() {
    await addDistraction({ category, note });
    await trackEvent({ event_name: "distraction_logged", properties: { category } });
    window.location.reload();
  }

  return (
    <div className="mt-4 flex flex-col gap-2 md:flex-row">
      <Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" />
      <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note (optional)" />
      <Button onClick={submit}>Add</Button>
    </div>
  );
}
