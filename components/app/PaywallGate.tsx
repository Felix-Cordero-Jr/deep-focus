"use client";
/**
 * =========================================================
 * components/app/PaywallGate.tsx
 * Premium gating wrapper
 * - Use to block premium modules/features for free users.
 * =========================================================
 */
import React from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function PaywallGate({
  isPremiumRequired,
  userPlan,
  children
}: {
  isPremiumRequired: boolean;
  userPlan: "free" | "premium";
  children: React.ReactNode;
}) {
  const allowed = !isPremiumRequired || userPlan === "premium";
  if (allowed) return <>{children}</>;

  return (
    <Card className="mt-6">
      <h3 className="text-lg font-semibold">Premium required</h3>
      <p className="mt-2 text-sm text-slate-600">
        Upgrade to unlock this content plus deeper analytics and exports.
      </p>
      <div className="mt-4">
        <Link href="/pricing"><Button>View pricing</Button></Link>
      </div>
    </Card>
  );
}
