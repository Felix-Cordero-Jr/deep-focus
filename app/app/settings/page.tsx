/**
 * =========================================================
 * app/app/settings/page.tsx
 * Account settings (MVP)
 * =========================================================
 */
import { Card } from "@/components/ui/Card";
import { getProfile } from "@/app/actions/modules";
import { SignOutButton } from "./SignOutButton";

export default async function SettingsPage() {
  const profile = await getProfile();

  return (
    <main>
      <h1 className="text-2xl font-bold">Settings</h1>
      <Card className="mt-6">
        <div className="text-sm text-slate-600">Profile</div>
        <div className="mt-2 text-sm">
          <div><span className="font-medium">Name:</span> {profile?.name ?? "-"}</div>
          <div><span className="font-medium">Plan:</span> {profile?.plan ?? "free"}</div>
          <div><span className="font-medium">Role:</span> {profile?.role ?? "user_free"}</div>
        </div>
        <div className="mt-4">
          <SignOutButton />
        </div>
      </Card>
    </main>
  );
}
