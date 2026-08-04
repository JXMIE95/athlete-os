import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const entriesDir = path.join(__dirname, "../data/exercises/entries");

const files = [];
function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name.endsWith(".ts")) files.push(p);
  }
}
walk(entriesDir);

const exercises = [];
for (const f of files) {
  const t = fs.readFileSync(f, "utf8");
  const id = t.match(/"id": "([^"]+)"/)?.[1];
  const name = t.match(/"name": "([^"]+)"/)?.[1];
  const pattern = t.match(/"movementPattern": "([^"]+)"/)?.[1];
  const quality = t.match(/"primaryQuality": "([^"]+)"/)?.[1];
  const transfer = Number(t.match(/"transferScore": (\d+)/)?.[1] ?? 0);
  const sports = [...t.matchAll(/"sports": \[([\s\S]*?)\]/g)][0]?.[1]?.match(/"([^"]+)"/g)?.map((s) => s.replace(/"/g, "")) ?? [];
  const genericSetup = /Set up for .* with stable base/.test(t);
  const genericExec = /Execute .* with control and full intent/.test(t);
  const prog = [...t.matchAll(/"progressions": \[([\s\S]*?)\]/g)][0]?.[1]?.match(/"([^"]+)"/g)?.length ?? 0;
  const reg = [...t.matchAll(/"regressions": \[([\s\S]*?)\]/g)][0]?.[1]?.match(/"([^"]+)"/g)?.length ?? 0;
  const alt = [...t.matchAll(/"alternatives": \[([\s\S]*?)\]/g)][0]?.[1]?.match(/"([^"]+)"/g)?.length ?? 0;
  exercises.push({ id, name, pattern, quality, transfer, sports, genericSetup, genericExec, prog, reg, alt, file: f });
}

const byPattern = {}, byQuality = {}, bySport = {};
const names = new Map();
let genericSetup = 0, genericExec = 0;
for (const e of exercises) {
  byPattern[e.pattern] = (byPattern[e.pattern] || 0) + 1;
  byQuality[e.quality] = (byQuality[e.quality] || 0) + 1;
  for (const s of e.sports) bySport[s] = (bySport[s] || 0) + 1;
  const n = e.name?.toLowerCase();
  if (n) { if (!names.has(n)) names.set(n, []); names.get(n).push(e.id); }
  if (e.genericSetup) genericSetup++;
  if (e.genericExec) genericExec++;
}

console.log("TOTAL", exercises.length);
console.log("PATTERNS", JSON.stringify(Object.entries(byPattern).sort((a,b)=>b[1]-a[1])));
console.log("QUALITIES", JSON.stringify(Object.entries(byQuality).sort((a,b)=>b[1]-a[1])));
console.log("SPORTS", JSON.stringify(Object.entries(bySport).sort((a,b)=>b[1]-a[1])));
console.log("GENERIC_SETUP", genericSetup);
console.log("GENERIC_EXEC", genericExec);
console.log("DUP_NAMES", [...names.entries()].filter(([,v])=>v.length>1).map(([n,v])=>`${n}:${v.join(",")}`).join("; "));

// squat family redundancy
const squatIds = exercises.filter(e => e.pattern === "squat").map(e => e.id).sort();
console.log("SQUAT_COUNT", squatIds.length);

// top transfer
const top = [...exercises].sort((a,b)=>b.transfer-a.transfer).slice(0,30).map(e=>`${e.id}:${e.transfer}`);
console.log("TOP_TRANSFER", top.join(", "));
