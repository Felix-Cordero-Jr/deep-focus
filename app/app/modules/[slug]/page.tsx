/**
 * =========================================================
 * app/app/modules/[slug]/page.tsx
 * Module detail (server)
 * - Loads module + progress
 * - Enforces paywall via PaywallGate (UI-level)
 * =========================================================
 */
import { getModuleBySlug, getProfile } from "@/app/actions/modules";
import { PaywallGate } from "@/components/app/PaywallGate";
import { Card } from "@/components/ui/Card";
import { ModuleClient } from "./ModuleClient";

export default async function ModuleDetailPage({ params }: { params: { slug: string } }) {
  const profile = await getProfile();
  const res = await getModuleBySlug(params.slug);

  if (!res) return <div className="py-10">Module not found.</div>;

  const { moduleRow, progress } = res;

  return (
    <main>
      <h1 className="text-2xl font-bold">{moduleRow.title}</h1>
      {moduleRow.description ? <p className="mt-2 text-slate-600">{moduleRow.description}</p> : null}

      <PaywallGate isPremiumRequired={moduleRow.is_premium} userPlan={(profile?.plan ?? "free") as "free" | "premium"}>
        <Card className="mt-6">
          <h2 className="font-semibold">Lesson</h2>
          <p className="mt-2 text-sm text-slate-600">
            (Edit this content in Admin → Modules. Stored in modules.content JSON.)
          </p>
          <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-slate-50 p-3 text-xs">
            {JSON.stringify(moduleRow.content ?? {}, null, 2)}
          </pre>
        </Card>

        <ModuleClient moduleId={moduleRow.id} initialProgress={progress} />
      </PaywallGate>
    </main>
  );
}
