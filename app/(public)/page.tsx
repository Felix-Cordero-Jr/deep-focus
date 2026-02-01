/**
 * =========================================================
 * app/(public)/page.tsx
 * Landing page (public)
 * =========================================================
 */
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function LandingPage() {
  return (
    <main className="py-10">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold">Deep Focus</h1>
          <p className="mt-3 text-slate-600">
            Build deep focus with modules, single-tasking sessions, distraction logs, and routines.
          </p>
          <div className="mt-6 flex gap-3">
            <Link href="/signup"><Button>Get started</Button></Link>
            <Link href="/pricing"><Button variant="secondary">Pricing</Button></Link>
          </div>
        </div>
        <Card className="w-full max-w-sm">
          <div className="text-sm text-slate-600">What you get</div>
          <ul className="mt-3 list-disc pl-5 text-sm">
            <li>Focus modules + checklists</li>
            <li>Timer-based single-task sessions</li>
            <li>Distraction tracking</li>
            <li>Routine builder</li>
            <li>Admin analytics dashboard</li>
          </ul>
        </Card>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          ["Define priorities", "Lock in what matters, drop the noise."],
          ["Single-tasking", "Train focus by doing one thing on purpose."],
          ["Recover & recharge", "Protect energy so focus is sustainable."]
        ].map(([t, d]) => (
          <Card key={t}>
            <h3 className="font-semibold">{t}</h3>
            <p className="mt-2 text-sm text-slate-600">{d}</p>
          </Card>
        ))}
      </div>

      <footer className="mt-12 text-sm text-slate-500">
        <div className="flex gap-4">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/login">Login</Link>
        </div>
      </footer>
    </main>
  );
}
