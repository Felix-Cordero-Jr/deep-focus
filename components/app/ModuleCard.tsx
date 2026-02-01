/**
 * =========================================================
 * components/app/ModuleCard.tsx
 * Card for module listing
 * =========================================================
 */
import Link from "next/link";
import { Card } from "@/components/ui/Card";

export function ModuleCard({
  slug,
  title,
  description,
  isPremium
}: {
  slug: string;
  title: string;
  description?: string | null;
  isPremium: boolean;
}) {
  return (
    <Link href={`/app/modules/${slug}`}>
      <Card className="hover:shadow-md transition">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold">{title}</h3>
            {description ? <p className="mt-1 text-sm text-slate-600">{description}</p> : null}
          </div>
          {isPremium ? (
            <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-800">Premium</span>
          ) : (
            <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-800">Free</span>
          )}
        </div>
      </Card>
    </Link>
  );
}
