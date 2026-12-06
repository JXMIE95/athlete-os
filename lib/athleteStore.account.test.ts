import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_ATHLETE } from "../data/athlete";

const repository = vi.hoisted(() => ({
  getCurrentUserId: vi.fn(),
  fetchAthlete: vi.fn(),
  fetchAthleteProgress: vi.fn(),
  upsertAthlete: vi.fn(),
  upsertAthleteProgress: vi.fn(),
  saveCompletedSession: vi.fn(),
  deleteAthlete: vi.fn(),
}));
vi.mock("./supabase/athleteRepository", () => repository);

let stored: Map<string, string>;
beforeEach(() => {
  vi.resetModules();
  vi.resetAllMocks();
  stored = new Map();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => { stored.set(key, value); },
    removeItem: (key: string) => { stored.delete(key); },
  });
});
afterEach(() => vi.unstubAllGlobals());

describe("athlete account isolation", () => {
  it("rejects a late profile response after switching accounts", async () => {
    let owner = "a";
    repository.getCurrentUserId.mockImplementation(async () => owner);
    let release!: (athlete: typeof DEFAULT_ATHLETE) => void;
    let started!: () => void;
    const startedFetch = new Promise<void>(resolve => { started = resolve; });
    const slowProfile = new Promise<typeof DEFAULT_ATHLETE>(resolve => { release = resolve; });
    repository.fetchAthlete.mockImplementation(async (id: string) => {
      if (id === "a") { started(); return slowProfile; }
      return { ...DEFAULT_ATHLETE, name: "Account B" };
    });
    const store = await import("./athleteStore");
    const loadingA = store.loadAthlete();
    await startedFetch;
    owner = "b";
    await store.loadAthlete();
    release({ ...DEFAULT_ATHLETE, name: "Account A" });
    await expect(loadingA).rejects.toThrow("Account changed");
    expect(store.getCachedAthlete()?.name).toBe("Account B");
    expect(stored.get("athlete-profile:b")).not.toContain("Account A");
  });

  it("does not write guest state when authentication fails", async () => {
    repository.getCurrentUserId.mockRejectedValue(new Error("Network unavailable"));
    const store = await import("./athleteStore");
    await expect(store.saveAthlete(DEFAULT_ATHLETE)).rejects.toThrow("Network unavailable");
    expect(stored.size).toBe(0);
    expect(repository.upsertAthlete).not.toHaveBeenCalled();
  });

  it("does not overwrite existing progress when editing a profile", async () => {
    repository.getCurrentUserId.mockResolvedValue("a");
    const store = await import("./athleteStore");
    repository.fetchAthleteProgress.mockResolvedValue(store.createInitialProgress());
    repository.upsertAthlete.mockResolvedValue(undefined);
    await store.saveAthlete(DEFAULT_ATHLETE);
    expect(repository.upsertAthlete).toHaveBeenCalledOnce();
    expect(repository.upsertAthleteProgress).not.toHaveBeenCalled();
  });

  it("leaves local progress untouched when a cloud reset fails", async () => {
    repository.getCurrentUserId.mockResolvedValue("a");
    const store = await import("./athleteStore");
    const progress = store.createInitialProgress();
    progress.objectives[0].status = "completed";
    repository.fetchAthleteProgress.mockResolvedValue(progress);
    await store.loadAthleteProgress();
    const previous = stored.get("athlete-progress:a");
    repository.upsertAthleteProgress.mockRejectedValue(new Error("Save failed"));
    await expect(store.resetAthleteProgress()).rejects.toThrow("Save failed");
    expect(stored.get("athlete-progress:a")).toBe(previous);
    expect(store.getCachedProgress().objectives[0].status).toBe("completed");
  });
});
