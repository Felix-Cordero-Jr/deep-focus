/**
 * =========================================================
 * components/admin/UsersTable.tsx
 * Simple table for admin users list
 * =========================================================
 */
import { Card } from "@/components/ui/Card";

export function UsersTable({
  rows
}: {
  rows: Array<{ user_id: string; name: string | null; role: string; plan: string; last_active_at: string | null }>;
}) {
  return (
    <Card className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-left text-slate-600">
          <tr>
            <th className="py-2 pr-4">User ID</th>
            <th className="py-2 pr-4">Name</th>
            <th className="py-2 pr-4">Role</th>
            <th className="py-2 pr-4">Plan</th>
            <th className="py-2 pr-4">Last active</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.user_id} className="border-t">
              <td className="py-2 pr-4 font-mono text-xs">{r.user_id}</td>
              <td className="py-2 pr-4">{r.name ?? "-"}</td>
              <td className="py-2 pr-4">{r.role}</td>
              <td className="py-2 pr-4">{r.plan}</td>
              <td className="py-2 pr-4">{r.last_active_at ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
