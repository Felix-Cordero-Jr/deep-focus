/**
 * =========================================================
 * app/(public)/pricing/page.tsx
 * Pricing page (public)
 * =========================================================
 */
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function PricingPage() {
  return (
    <main className="py-10">
      <h1 className="text-3xl font-bold">Pricing</h1>
      <p className="mt-2 text-slate-600">Start free. Upgrade when you want deeper analytics and premium modules.</p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold">Free</h2>
          <p className="mt-2 text-sm text-slate-600">Core modules + basic tracking.</p>
          <div className="mt-4 text-3xl font-bold">$0</div>
          <ul className="mt-4 list-disc pl-5 text-sm">
            <li>Limited modules</li>
            <li>Focus sessions</li>
            <li>Distraction log</li>
          </ul>
          <div className="mt-6">
            <Link href="/signup"><Button>Start free</Button></Link>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold">Premium</h2>
          <p className="mt-2 text-sm text-slate-600">All modules + exports + richer analytics.</p>
          <div className="mt-4 text-3xl font-bold">$9/mo</div>
          <ul className="mt-4 list-disc pl-5 text-sm">
            <li>All modules</li>
            <li>Advanced analytics</li>
            <li>Exports (CSV)</li>
          </ul>
          <div className="mt-6 flex gap-3">
            <Link href="/login"><Button>Upgrade (requires login)</Button></Link>
            <Link href="/"><Button variant="secondary">Back</Button></Link>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Stripe checkout endpoints are included; connect your Stripe keys to activate.
          </p>
        </Card>
      </div>
    </main>
  );
}
