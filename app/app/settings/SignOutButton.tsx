"use client";
/**
 * =========================================================
 * SignOutButton.tsx
 * Client sign-out using Supabase browser client
 * =========================================================
 */
import { supabaseBrowser } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";

export function SignOutButton() {
  const supabase = supabaseBrowser();
  return (
    <Button
      variant="secondary"
      onClick={async () => {
        await supabase.auth.signOut();
        window.location.href = "/";
      }}
    >
      Sign out
    </Button>
  );
}
