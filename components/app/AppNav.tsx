/**
 * =========================================================
 * components/app/AppNav.tsx
 * Main nav for authenticated area
 * =========================================================
 */
import Link from "next/link";

export function AppNav() {
  return (
    <nav className="flex items-center justify-between py-4">
      <Link href="/app" className="font-semibold">Deep Focus</Link>
      <div className="flex gap-4 text-sm">
        <Link href="/app/modules">Modules</Link>
        <Link href="/app/focus">Focus</Link>
        <Link href="/app/distractions">Distractions</Link>
        <Link href="/app/routine">Routine</Link>
        <Link href="/app/mindfulness">Mindfulness</Link>
        <Link href="/app/recharge">Recharge</Link>
        <Link href="/app/settings">Settings</Link>
      </div>
    </nav>
  );
}
