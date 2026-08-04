"use client";

import { useSearchParams } from "next/navigation";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPageClient() {
  const searchParams = useSearchParams();
  const authError = searchParams.get("error");

  return (
    <main className="min-h-screen bg-neutral-950 px-5 py-8 text-white">
      <div className="mx-auto w-full max-w-lg">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
          Athlete OS
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight">Sign in</h1>
        <p className="mt-2 text-neutral-400">
          Use your email to access your coach profile and training history.
        </p>

        {authError && (
          <p className="mt-4 rounded-2xl border border-rose-900 bg-rose-950/40 px-4 py-3 text-sm text-rose-300">
            Sign-in failed. Request a new magic link and try again.
          </p>
        )}

        <div className="mt-8 rounded-3xl border border-neutral-800 bg-neutral-900 p-6">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
