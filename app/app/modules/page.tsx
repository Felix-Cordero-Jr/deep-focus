/**
 * =========================================================
 * app/app/modules/page.tsx
 * Modules list
 * =========================================================
 */
import { listModules, getProfile } from "@/app/actions/modules";
import { ModuleCard } from "@/components/app/ModuleCard";
import { Card } from "@/components/ui/Card";

export default async function ModulesPage() {
  const profile = await getProfile();
  const modules = await listModules();

  return (
    <main>
      <h1 className="text-2xl font-bold">Modules</h1>
      <Card className="mt-4">
        <p className="text-sm text-slate-600">
          Plan: <span className="font-medium">{profile?.plan ?? "free"}</span>. Premium modules are labeled.
        </p>
      </Card>

      <div className="mt-6 grid gap-4">
        {modules.map((m: any) => (
          <ModuleCard key={m.id} slug={m.slug} title={m.title} description={m.description} isPremium={m.is_premium} />
        ))}
      </div>
    </main>
  );
}
