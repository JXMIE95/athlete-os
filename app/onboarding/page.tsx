"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { OnboardingFlow } from "../../components/onboarding/OnboardingFlow";
import { isOnboardingComplete } from "../../lib/athleteStore";
import { useAuth } from "../../lib/clientState";

export default function OnboardingPage() {
  const router = useRouter();
  const { user, hydrated } = useAuth();

  useEffect(() => {
    if (!hydrated) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    isOnboardingComplete().then((complete) => {
      if (complete) router.replace("/");
    });
  }, [hydrated, user, router]);

  if (!hydrated || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-neutral-400">
        Loading…
      </main>
    );
  }

  return <OnboardingFlow />;
}
