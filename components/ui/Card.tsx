/**
 * =========================================================
 * components/ui/Card.tsx
 * Minimal card primitives
 * =========================================================
 */
import React from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-2xl border border-slate-200 bg-white p-5 shadow-sm", className)} {...props} />;
}
