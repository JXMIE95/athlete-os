import { Suspense } from "react";
import LoginPageClient from "./LoginPageClient";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-neutral-400">
          Loading…
        </main>
      }
    >
      <LoginPageClient />
    </Suspense>
  );
}
