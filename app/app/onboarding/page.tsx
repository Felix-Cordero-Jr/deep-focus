"use client";
/**
 * =========================================================
 * app/app/onboarding/page.tsx
 * Onboarding (client)
 * - Collect priorities + distractions + goal minutes
 * - Saves as an event for analytics MVP
 * =========================================================
 */
import React from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { trackEvent } from "@/lib/analytics/track";

export default function OnboardingPage() {
  const [priorities, setPriorities] = React.useState("Business, Health, Family");
  const [distractions, setDistractions] = React.useState("Social media, Notifications");
  const [goalMinutes, setGoalMinutes] = React.useState(60);

  async function finish() {
    await trackEvent({
      event_name: "onboarding_completed",
      properties: { priorities, distractions, goalMinutes }
    });
    window.location.href = "/app";
  }

  return (
    <main>
      <h1 className="text-2xl font-bold">Onboarding</h1>
      <p className="mt-2 text-slate-600">Set your defaults so the app feels personal.</p>

      <Card className="mt-6">
        <div className="grid gap-3">
          <div>
            <label className="text-sm font-medium">Top priorities</label>
            <Input value={priorities} onChange={(e) => setPriorities(e.target.value)} />
          </div>
          <div>
            <label className="text-sm font-medium">Common distractions</label>
            <Input value={distractions} onChange={(e) => setDistractions(e.target.value)} />
          </div>
          <div>
            <label className="text-sm font-medium">Daily focus goal (minutes)</label>
            <Input type="number" min={10} max={600} value={goalMinutes} onChange={(e) => setGoalMinutes(Number(e.target.value))} />
          </div>
          <Button onClick={finish}>Finish</Button>
        </div>
      </Card>
    </main>
  );
}
