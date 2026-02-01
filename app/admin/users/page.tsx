/**
 * =========================================================
 * app/admin/users/page.tsx
 * Admin users list
 * =========================================================
 */
import { adminListUsers } from "@/app/actions/admin";
import { UsersTable } from "@/components/admin/UsersTable";

export default async function AdminUsersPage() {
  const rows = await adminListUsers(200);
  return (
    <main>
      <h1 className="text-2xl font-bold">Users</h1>
      <div className="mt-6">
        <UsersTable rows={rows as any} />
      </div>
    </main>
  );
}
