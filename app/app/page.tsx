/**
 * =========================================================
 * app/app/page.tsx
 * User dashboard
 * =========================================================
 */
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { StatCard } from "@/components/app/Charts";
import { getProfile } from "@/app/actions/modules";
import { listModules } from "@/app/actions/modules";

export default async function AppDashboard() {
  const profile = await getProfile();
  const modules = await listModules();

  const total = modules.length;
  const premium = modules.filter((m: any) => m.is_premium).length;

  return (
    <main>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-2 text-slate-600">
        Welcome{profile?.name ? `, ${profile.name}` : ""}. Plan: <span className="font-medium">{profile?.plan ?? "free"}</span>
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <StatCard label="Total modules" value={total} />
        <StatCard label="Premium modules" value={premium} />
        <StatCard label="Your plan" value={profile?.plan ?? "free"} />
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="font-semibold">Start here</h2>
          <p className="mt-2 text-sm text-slate-600">
            Complete onboarding, then do one focus session today.
          </p>
          <div className="mt-4 flex gap-3 text-sm">
            <Link className="underline" href="/app/onboarding">Onboarding</Link>
            <Link className="underline" href="/app/focus">Focus session</Link>
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold">Modules</h2>
          <p className="mt-2 text-sm text-slate-600">
            Go through modules in order. Each one saves progress and reflections.
          </p>
          <div className="mt-4">
            <Link className="underline text-sm" href="/app/modules">Open modules</Link>
          </div>
        </Card>
      </div>
    </main>
  );
}
