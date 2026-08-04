/**
 * Verified embeddable YouTube IDs (checked via oEmbed).
 * Use these constants everywhere — do not reference raw IDs in fallbacks.
 */
export const YT = {
  /** Goblet squat */
  gobletSquat: "MeIiIdhvXT4",
  /** Barbell back squat */
  backSquat: "rrJIyZGlK8c",
  /** Front squat — no stable dedicated tutorial; back squat form reference */
  frontSquat: "rrJIyZGlK8c",
  /** Bodyweight squat */
  bodyweightSquat: "MeIiIdhvXT4",
  /** Conventional / trap / sumo deadlift */
  deadlift: "op9kVnSso6Q",
  /** Romanian / single-leg RDL */
  rdl: "Zfr6wizR8rs",
  /** Bench press */
  benchPress: "gRVjAtPip0Y",
  /** Push-up */
  pushUp: "-Mbr55h3BeQ",
  /** Overhead / push press */
  overheadPress: "yklSQG1_Ovc",
  /** Landmine press */
  landminePress: "7vhuahWr6Lc",
  /** Pull-up (Calisthenicmovement) */
  pullUp: "eGo4IYlbE5g",
  /** Chin-up / lat pulldown */
  latPulldown: "CAwf7n6Luuc",
  /** Row variations */
  row: "2Synad5Yo-g",
  /** Incline DB press */
  inclinePress: "8iPEnn-ltC8",
  /** Hip thrust / glute bridge */
  hipThrust: "SEdqd1n0cvg",
  /** Lunge / step-up / split squat */
  lunge: "wrwwXE_x-pQ",
  /** Bulgarian / ATG split squat */
  splitSquat: "2C-uNgKwPLE",
  atgSplitSquat: "Vb4Pn-zsFGc",
  /** Good morning / jefferson */
  goodMorning: "nWyx81AfTos",
  /** Speed / acceleration drills */
  speedDrill: "6owoviIEAM0",
  /** B-skip / marching */
  skipDrill: "S4z_yVcwhzA",
  /** Agility / COD */
  agility: "fZoJVVuqY3U",
  /** Jump / plyometrics */
  jump: "09yR5a4u-6A",
  /** Mobility flow / stretch default */
  mobility: "Vb4Pn-zsFGc",
  /** Hip CARs */
  hipCars: "L_xrDAtykMI",
  /** Calf / ankle / lower-leg */
  calfAnkle: "y01ri_43G50",
  /** Zone 2 cardio */
  zone2: "taO8kKsx448",
  /** Rower / ski erg */
  rower: "GZbfZ033f74",
  /** Plank / RKC */
  plank: "6TKktamzq4o",
  /** Side plank / Copenhagen */
  sidePlank: "K2VljzCC16g",
  copenhagen: "YRRnnZsRs9U",
  /** Bird dog / dead bug */
  birdDog: "oaLJzu2UpRQ",
  /** Ab wheel */
  abWheel: "rqiTPdK1c_I",
  /** Spanish squat / knee prehab */
  spanishSquat: "3igyh6eqGvc",
  /** TKE */
  tke: "W7n9dUiEbLM",
  /** Face pull / band work */
  facePull: "HSoHeSjvIdY",
  /** Med ball / conditioning */
  medBall: "cnyTQDSE884",
  /** Hip hinge drill */
  hipHinge: "FnCmf-bXCGM",
  /** Olympic hang clean */
  hangClean: "uUeV3LwisDI",
  /** KB swing */
  kbSwing: "YSxHifyI6s8",
  /** Turkish get-up / carries */
  getUp: "0bWRPC49-KI",
  /** Nordic curl */
  nordic: "_e9vFU9-tkc",
  assistedNordic: "RS9yc3i69M8",
  /** Leg extension */
  legExtension: "YyvSfVjQeL0",
  /** Sled / loaded carry substitute */
  sledCarry: "yklSQG1_Ovc",
  /** Breathing / recovery default */
  recovery: "y01ri_43G50",
} as const;

export type YoutubeVideoKey = keyof typeof YT;

export function youtubeWatchUrl(id: string): string {
  return `https://www.youtube.com/watch?v=${id}`;
}

export function youtubeEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`;
}

export function extractYoutubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube(?:-nocookie)?\.com\/embed\/)([\w-]+)/
  );
  return match?.[1] ?? null;
}
