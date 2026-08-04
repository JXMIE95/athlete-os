const GROUPS: Record<string, string[]> = {
  frontSquat: ["v-mQm_droEb", "m4yB8777ka0", "rrJIyZGlK8c", "MeIiIdhvXT4"],
  wgs: ["FgnMbxqK5RI", "Vb4Pn-zsFGc", "y01ri_43G50", "oaLJzu2UpRQ", "6KfouubppKg"],
  hipCars: ["6KfouubppKg", "Vb4Pn-zsFGc", "y01ri_43G50", "4_BOooC2EFo", "L_xrDAtykMI"],
  catCow: ["kqnnd4CX_C0", "6KfouubppKg", "Vb4Pn-zsFGc", "y01ri_43G50"],
  breathing: ["0f1k8vZqW8Q", "tEmtPoGyY8M", "tybOi09jK7A", "y01ri_43G50"],
  foamRoll: ["u7o14DYGhK0", "y01ri_43G50", "Vb4Pn-zsFGc"],
  legsUp: ["0AI8iMf-u-0", "y01ri_43G50", "oaLJzu2UpRQ"],
  childPose: ["q4Y7vB4oGXE", "y01ri_43G50", "Vb4Pn-zsFGc"],
  sled: ["0BTdphoVya0", "Y6Q1xL7lDpM", "yklSQG1_Ovc", "cnyTQDSE884", "taO8kKsx448"],
  mobilityDefault: ["4pKly2U1GU0", "Vb4Pn-zsFGc", "y01ri_43G50", "FgnMbxqK5RI"],
};

async function ok(id: string): Promise<boolean> {
  const r = await fetch(
    `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`
  );
  return r.ok;
}

async function main() {
  for (const [k, ids] of Object.entries(GROUPS)) {
    const hits: string[] = [];
    for (const id of ids) {
      if (await ok(id)) hits.push(id);
    }
    console.log(`${k}: ${hits.join(", ") || "NONE"}`);
  }
}

main();
