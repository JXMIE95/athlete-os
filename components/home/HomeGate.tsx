"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Dashboard } from "../dashboard/Dashboard";
import { isOnboardingComplete } from "../../lib/athleteStore";
import { useAuth } from "../../lib/clientState";

export function HomeGate() {
  const router = useRouter();
  const { user, hydrated: authHydrated, loadError: authLoadError } = useAuth();
  const owner = user?.id ?? null;
  const [readyOwner, setReadyOwner] = useState<string | null>(null);
  const [gateError, setGateError] = useState(false);

  useEffect(() => {
    if (!authHydrated || authLoadError) return;
    setReadyOwner(null);
    setGateError(false);
    if (!owner) {
      router.replace("/login");
      return;
    }

    let cancelled = false;
    isOnboardingComplete().then(onboarded => {
      if (cancelled) return;
      if (!onboarded) router.replace("/onboarding");
      else setReadyOwner(owner);
    }).catch(() => {
      if (!cancelled) setGateError(true);
    });

    return () => { cancelled = true; };
  }, [authHydrated, authLoadError, owner, router]);

  if (authLoadError || gateError) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-neutral-950 px-6 text-white">
        <p role="alert">Unable to verify your account or load your athlete profile.</p>
        <button type="button" className="btn-primary" onClick={() => window.location.reload()}>Retry</button>
      </main>
    );
  }

  if (!authHydrated || !owner || readyOwner !== owner) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-neutral-400">
        Loading…
      </main>
    );
  }

  return <Dashboard key={owner} />;
}
