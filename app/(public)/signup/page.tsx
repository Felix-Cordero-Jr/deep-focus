"use client";
/**
 * =========================================================
 * app/(public)/signup/page.tsx
 * Signup page
 * =========================================================
 */
import React from "react";
import Link from "next/link";
import { supabaseBrowser } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

export default function SignupPage() {
  const supabase = supabaseBrowser();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [msg, setMsg] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);

    const { error } = await supabase.auth.signUp({
  email,
  password,
  options: {
    data: { name },
    emailRedirectTo: `${window.location.origin}/login`
  }
});

    if (error) return setMsg(error.message);

    // Section: Simple redirect (user may need email confirm depending on Supabase settings)
    window.location.href = "/app/onboarding";
  }

  return (
    <main className="py-10">
      <Card className="mx-auto max-w-md">
        <h1 className="text-2xl font-bold">Create account</h1>
        <form className="mt-6 grid gap-3" onSubmit={onSubmit}>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
          <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" required />
          <Input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" required />
          <Button type="submit">Sign up</Button>
        </form>
        {msg ? <p className="mt-3 text-sm text-red-600">{msg}</p> : null}
        <p className="mt-4 text-sm text-slate-600">
          Already have an account? <Link className="underline" href="/login">Login</Link>
        </p>
      </Card>
    </main>
  );
}
