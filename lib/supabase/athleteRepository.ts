import type { Athlete } from "@/types/athlete";
import type { AthleteProgress } from "@/types/athleteProgress";
import type { CompletedSessionResult } from "@/types/sessionResult";
import type { AthleteState } from "@/types/state";
import { createClient } from "@/lib/supabase/client";

export async function getCurrentUserId(): Promise<string | null> {
  const supabase = createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  // A missing session is a legitimate guest state. Network or auth failures
  // must never silently redirect signed-in writes into guest storage.
  if (error && error.name !== "AuthSessionMissingError") throw error;
  return user?.id ?? null;
}

export async function fetchAthlete(userId: string): Promise<Athlete | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("athletes")
    .select("data")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;
  return (data?.data as Athlete | undefined) ?? null;
}

export async function upsertAthlete(
  userId: string,
  athlete: Athlete
): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from("athletes").upsert({
    user_id: userId,
    data: athlete,
    updated_at: new Date().toISOString(),
  });

  if (error) throw error;

  await supabase
    .from("profiles")
    .update({ name: athlete.name })
    .eq("id", userId);
}

export async function fetchAthleteProgress(
  userId: string
): Promise<AthleteProgress | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("athlete_progress")
    .select("data")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;
  return (data?.data as AthleteProgress | undefined) ?? null;
}

export async function upsertAthleteProgress(
  userId: string,
  progress: AthleteProgress
): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from("athlete_progress").upsert({
    user_id: userId,
    data: progress,
    updated_at: new Date().toISOString(),
  });

  if (error) throw error;
}

export async function insertSessionResult(
  userId: string,
  result: CompletedSessionResult
): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from("session_results").insert({
    user_id: userId,
    data: result,
    completed_at: result.completedAt,
  });

  if (error) throw error;
}

export async function deleteAthlete(userId: string): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from("athletes").delete().eq("user_id", userId);
  if (error) throw error;
}

export async function insertCheckIn(
  userId: string,
  checkIn: AthleteState
): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from("check_ins").insert({
    user_id: userId,
    data: checkIn,
  });

  if (error) throw error;
}

export async function saveCompletedSession(result: CompletedSessionResult, progress: AthleteProgress, expectedProgress: AthleteProgress): Promise<boolean> {
  const supabase = createClient();
  const { data, error } = await supabase.rpc("save_completed_session", { p_result: result, p_progress: progress, p_expected_progress: expectedProgress });
  if (error) throw error;
  return data === true;
}
