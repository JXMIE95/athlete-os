import { YT } from "../lib/youtubeVideos";
import { EXERCISE_VIDEO_MAP } from "../data/exerciseVideoMap.generated";

async function checkId(id: string): Promise<boolean> {
  const url = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`;
  const res = await fetch(url);
  return res.ok;
}

async function main() {
  const fromMap = Object.values(EXERCISE_VIDEO_MAP)
    .map((url) => url.match(/v=([\w-]+)/)?.[1])
    .filter(Boolean) as string[];
  const fromYt = Object.values(YT);
  const all = [...new Set([...fromMap, ...fromYt])];

  let ok = 0;
  let bad = 0;
  const broken: string[] = [];

  for (const id of all) {
    if (await checkId(id)) {
      ok += 1;
    } else {
      bad += 1;
      broken.push(id);
    }
  }

  console.log(`Checked ${all.length} unique IDs: ${ok} OK, ${bad} broken`);
  if (broken.length) {
    console.log("Broken:", broken.join(", "));
    process.exit(1);
  }
}

main();
