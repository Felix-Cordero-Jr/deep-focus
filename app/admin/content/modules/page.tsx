/**
 * =========================================================
 * app/admin/content/modules/page.tsx
 * Admin CMS for modules
 * =========================================================
 */
import { adminListModules, adminUpdateModule } from "@/app/actions/admin";
import { Card } from "@/components/ui/Card";
import { ModuleEditor } from "@/components/admin/ModuleEditor";

export default async function AdminModulesPage() {
  const modules = await adminListModules();

  return (
    <main>
      <h1 className="text-2xl font-bold">Modules CMS</h1>
      <p className="mt-2 text-slate-600">Edit module content and premium flags.</p>

      <div className="mt-6 grid gap-4">
        {modules.map((m: any) => (
          <Card key={m.id}>
            <div className="flex items-start justify-between">
              <div>
                <div className="font-semibold">{m.title}</div>
                <div className="text-xs text-slate-500">slug: {m.slug}</div>
              </div>
              <div className="text-xs text-slate-500">premium: {String(m.is_premium)}</div>
            </div>

            <ModuleEditor
              moduleRow={m}
              onSave={async (updates) => {
                "use server";
                await adminUpdateModule(m.id, updates);
              }}
            />
          </Card>
        ))}
      </div>
    </main>
  );
}
