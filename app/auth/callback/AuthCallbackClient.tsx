"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AuthCallbackClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [message, setMessage] = useState("Signing you in…");

  useEffect(() => {
    const code = searchParams.get("code");
    const next = searchParams.get("next") ?? "/";

    async function finishSignIn() {
      if (!code) {
        router.replace("/login?error=auth");
        return;
      }

      try {
        const supabase = createClient();
        const { error } = await supabase.auth.exchangeCodeForSession(code);

        if (error) {
          console.error("Auth callback failed:", error.message);
          router.replace("/login?error=auth");
          return;
        }

        router.replace(next);
      } catch (error) {
        console.error("Auth callback error:", error);
        setMessage("Sign-in failed. Redirecting…");
        router.replace("/login?error=auth");
      }
    }

    finishSignIn();
  }, [router, searchParams]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-neutral-400">
      {message}
    </main>
  );
}
