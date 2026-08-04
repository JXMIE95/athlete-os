"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Dashboard } from "../dashboard/Dashboard";
import { isOnboardingComplete } from "../../lib/athleteStore";
import { useAuth } from "../../lib/clientState";

export function HomeGate() {
  const router = useRouter();
  const { user, hydrated: authHydrated } = useAuth();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!authHydrated) return;

    async function gate() {
      if (!user) {
        router.replace("/login");
        return;
      }

      const onboarded = await isOnboardingComplete();
      if (!onboarded) {
        router.replace("/onboarding");
        return;
      }

      setReady(true);
    }

    gate();
  }, [authHydrated, user, router]);

  if (!authHydrated || !ready) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-neutral-400">
        Loading…
      </main>
    );
  }

  return <Dashboard />;
}
