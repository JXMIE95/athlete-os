/**
 * Finds working YouTube ID casing and replacements for broken exercise videos.
 * Run: npx tsx scripts/fix-youtube-ids.ts
 */
import { EXERCISE_VIDEO_IDS } from "../data/exerciseVideoLibrary";
import { EXERCISE_VIDEO_MAP } from "../data/exerciseVideoMap.generated";
import { writeFileSync } from "fs";

function extractId(url: string): string | null {
  const m = url.match(/(?:v=|youtu\.be\/|embed\/)([\w-]+)/);
  return m?.[1] ?? null;
}

async function resolveId(id: string): Promise<{ ok: boolean; id: string; title?: string }> {
  const variants = [id, id.toLowerCase(), id.toUpperCase()];
  const seen = new Set<string>();
  for (const variant of variants) {
    if (seen.has(variant)) continue;
    seen.add(variant);
    const url = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${variant}&format=json`;
    try {
      const res = await fetch(url);
      if (res.ok) {
        const data = (await res.json()) as { title?: string };
        return { ok: true, id: variant, title: data.title };
      }
    } catch {
      /* continue */
    }
  }
  return { ok: false, id };
}

async function main() {
  const fromMap = Object.values(EXERCISE_VIDEO_MAP).map(extractId).filter(Boolean) as string[];
  const fromCurated = Object.values(EXERCISE_VIDEO_IDS);
  const allIds = [...new Set([...fromMap, ...fromCurated])];

  console.log(`Resolving ${allIds.length} unique YouTube IDs...`);

  const idFixes: Record<string, string> = {};
  const broken: string[] = [];

  for (let i = 0; i < allIds.length; i++) {
    const original = allIds[i];
    const result = await resolveId(original);
    if (result.ok) {
      if (result.id !== original) {
        idFixes[original] = result.id;
        console.log(`CASE  ${original} -> ${result.id}`);
      } else {
        console.log(`OK    ${original}`);
      }
    } else {
      broken.push(original);
      console.log(`BAD   ${original}`);
    }
    if ((i + 1) % 10 === 0) await new Promise((r) => setTimeout(r, 200));
  }

  console.log(`\nCase fixes: ${Object.keys(idFixes).length}`);
  console.log(`Still broken: ${broken.length}`);

  if (broken.length) {
    console.log("\nBroken IDs with exercises:");
    for (const id of broken) {
      const exercises = Object.entries(EXERCISE_VIDEO_IDS)
        .filter(([, v]) => v === id)
        .map(([k]) => k);
      console.log(`  ${id}: ${exercises.join(", ") || "(map fallback only)"}`);
    }
  }

  writeFileSync(
    "scripts/youtube-id-fixes.json",
    JSON.stringify({ idFixes, broken }, null, 2)
  );
  console.log("\nWrote scripts/youtube-id-fixes.json");
}

main();
