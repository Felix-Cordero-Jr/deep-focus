"use client";
/**
 * =========================================================
 * app/(public)/login/page.tsx
 * Login page
 * =========================================================
 */
import React from "react";
import Link from "next/link";
import { supabaseBrowser } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

export default function LoginPage() {
  const supabase = supabaseBrowser();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [msg, setMsg] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return setMsg(error.message);

    // Section: Redirect (client-side)
    window.location.href = "/app";
  }

  return (
    <main className="py-10">
      <Card className="mx-auto max-w-md">
        <h1 className="text-2xl font-bold">Login</h1>
        <form className="mt-6 grid gap-3" onSubmit={onSubmit}>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" required />
          <Input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" required />
          <Button type="submit">Login</Button>
        </form>
        {msg ? <p className="mt-3 text-sm text-red-600">{msg}</p> : null}
        <p className="mt-4 text-sm text-slate-600">
          No account? <Link className="underline" href="/signup">Sign up</Link>
        </p>
      </Card>
    </main>
  );
}
