/**
 * Validates YouTube video IDs used in the exercise library via oEmbed API.
 * Run: npx tsx scripts/validate-youtube-videos.ts
 */
import { EXERCISE_VIDEO_IDS } from "../data/exerciseVideoLibrary";
import { EXERCISE_VIDEO_MAP } from "../data/exerciseVideoMap.generated";

function extractId(url: string): string | null {
  const m = url.match(/(?:v=|youtu\.be\/|embed\/)([\w-]+)/);
  return m?.[1] ?? null;
}

async function checkId(id: string): Promise<{ id: string; ok: boolean; title?: string }> {
  const url = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`;
  try {
    const res = await fetch(url);
    if (!res.ok) return { id, ok: false };
    const data = (await res.json()) as { title?: string };
    return { id, ok: true, title: data.title };
  } catch {
    return { id, ok: false };
  }
}

async function main() {
  const fromMap = new Set(Object.values(EXERCISE_VIDEO_MAP).map(extractId).filter(Boolean) as string[]);
  const fromCurated = new Set(Object.values(EXERCISE_VIDEO_IDS));
  const allIds = new Set([...fromMap, ...fromCurated]);

  console.log(`Checking ${allIds.size} unique YouTube IDs...`);

  const broken: string[] = [];
  const working: string[] = [];
  const ids = [...allIds];

  // Batch in groups of 10 to avoid rate limits
  for (let i = 0; i < ids.length; i += 10) {
    const batch = ids.slice(i, i + 10);
    const results = await Promise.all(batch.map(checkId));
    for (const r of results) {
      if (r.ok) {
        working.push(r.id);
        console.log(`  OK  ${r.id} — ${r.title?.slice(0, 60)}`);
      } else {
        broken.push(r.id);
        console.log(`  BAD ${r.id}`);
      }
    }
    if (i + 10 < ids.length) await new Promise((r) => setTimeout(r, 300));
  }

  console.log(`\nSummary: ${working.length} working, ${broken.length} broken`);
  if (broken.length) {
    console.log("\nBroken IDs:");
    for (const id of broken) {
      const exercises = Object.entries(EXERCISE_VIDEO_IDS)
        .filter(([, v]) => v === id)
        .map(([k]) => k);
      console.log(`  ${id} — curated: ${exercises.join(", ") || "(fallback only)"}`);
    }
  }
}

main();
