/**
 * Verify candidate YouTube IDs for broken exercise videos.
 * Run: npx tsx scripts/verify-candidate-videos.ts
 */

const CANDIDATES: Record<string, string[]> = {
  "ultWZbUMHl8": ["rrJIyZGlK8c", "ultWZbUMHl8"],
  "uYumuL_N_Bk": ["v-mQm_droEb", "m4yB8777ka0", "uYumuL_N_Bk"],
  "FZ6dJk_K5p0": ["DLHX-N26A8U", "Mx8mx8YCmSg", "op9kVnSso6Q"],
  "3f_qhVLWo5I": ["op9kVnSso6Q", "3f_qhVLWo5I"],
  "JCXuyAyRCtY": ["Zfr6wizR8rs", "1EdgCTHTU2o", "jEy_czb3RKA"],
  "2yjwINFZQIo": ["yklSQG1_Ovc", "2yjwINFZQIo"],
  "eGo4IYlbE5G": ["eGo4IYlbE5g", "eGo4IYlbE5G"],
  "9efgcAjQe7g": ["9auKCw5X_eE", "roCP6wGvPQI", "2Synad5Yo-g"],
  "Q0Rwv0rW2ps": ["2C-uNgKwPLE", "Vb4Pn-zsFGc"],
  "dQqLswaQXAw": ["wrwwXE_x-pQ", "dQqLswaQXAw"],
  "w3UlqHZXsWU": ["6owoviIEAM0", "S4z_yVcwhzA", "fZoJVVuqY3U"],
  "7ZtCySHW6Q8": ["09yR5a4u-6A", "7ZtCySHW6Q8"],
  "VLhvXHlHc90": ["09yR5a4u-6A", "NBY2_mOveGY"],
  "gwLzBJpmKZQ": ["y01ri_43G50", "f_f_kBuO7d8"],
  "NBY2_mOveGY": ["09yR5a4u-6A"],
  "FgnMbxqK5RI": ["4pKly2U1GU0", "FgnMbxqK5RI"],
  "6KfouubppKg": ["4pKly2U1GU0", "6KfouubppKg"],
  "X0Exl5LKwQY": ["HSoHeSjvIdY", "m4y5y9Y_ZqE"],
  "25-CaInuLc0": ["8pvOZFvK9Ek", "y01ri_43G50"],
  "rXsDPoJMUvY": ["4pKly2U1GU0", "Vb4Pn-zsFGc"],
  "kqnnd4CX_C0": ["4pKly2U1GU0", "kqnnd4CX_C0"],
  "mlSyvCj3odI": ["4pKly2U1GU0", "nWyx81AfTos"],
  "8pvOZFvK9Ek": ["y01ri_43G50", "4pKly2U1GU0"],
  "m4y5y9Y_ZqE": ["HSoHeSjvIdY", "m4y5y9Y_ZqE"],
  "ml6nwH0h5l8": ["taO8kKsx448", "GZbfZ033f74"],
  "Fw8iIYQRbrc": ["taO8kKsx448"],
  "0BTdphoVya0": ["Fkzk_Rm4eak", "0BTdphoVya0"],
  "Y6Q1xL7lDpM": ["0BTdphoVya0", "Fkzk_Rm4eak"],
  "Fkzk_Rm4eak": ["ttKWZ0o0BuQ", "yklSQG1_Ovc"],
  "Ak9nGjYmCbg": ["ttKWZ0o0BuQ", "7vhuahWr6Lc"],
  "nBiTrW074lY": ["ttKWZ0o0BuQ", "0bWRPC49-KI"],
  "I5xbsA71vyE": ["oaLJzu2UpRQ", "6TKktamzq4o"],
  "pSHjTRD2AWs": ["6TKktamzq4o", "B296F7AUP9I", "pSHjTRD2AWs"],
  "AH_QZd00APs": ["YRRnnZsRs9U", "ir0HG1ij9w0"],
  "ir0HG1ij9w0": ["YRRnnZsRs9U", "FnCmf-bXCGM"],
  "Iu2JoaCoxWQ": ["y01ri_43G50", "W7n9dUiEbLM"],
  "tLqePkH0zho": ["y01ri_43G50"],
  "iF3X-mUy0cw": ["y01ri_43G50", "W7n9dUiEbLM"],
  "5jIEg62b0j0": ["3igyh6eqGvc", "W7n9dUiEbLM"],
  "1X0PjKO1GQE": ["CAwf7n6Luuc", "2Synad5Yo-g"],
  "DWGFzFiRps4": ["Vb4Pn-zsFGc", "Zfr6wizR8rs"],
  "KHrL9DbT0Vs": ["uUeV3LwisDI", "YSxHifyI6s8"],
  "V0cATzZVs5k": ["cnyTQDSE884"],
  "SlZZFOPq_Y8": ["MeIiIdhvXT4", "rrJIyZGlK8c"],
  "wPM8icV6Fbs": ["SEdqd1n0cvg"],
  "b-ztMQZ08qQ": ["CAwf7n6Luuc", "eGo4IYlbE5g"],
  "roCP6wGvPQI": ["2Synad5Yo-g", "9auKCw5X_eE"],
  "UE3sUJeGr4s": ["4pKly2U1GU0", "y01ri_43G50"],
  "brFhyzZyPqg": ["taO8kKsx448"],
  "rwLKcqF_wYw": ["y01ri_43G50"],
  "0f1k8vZqW8Q": ["0f1k8vZqW8Q", "4pKly2U1GU0"],
  "u7o14DYGhK0": ["4pKly2U1GU0"],
  "0AI8iMf-u-0": ["4pKly2U1GU0"],
  "1NE6P5FfE10": ["4pKly2U1GU0", "y01ri_43G50"],
  "aclHk0akN70": ["MeIiIdhvXT4", "rrJIyZGlK8c"],
  "6ar3XNwXeiE": ["wrwwXE_x-pQ", "W7n9dUiEbLM"],
  "OqQXrUV6pVM": ["taO8kKsx448", "ttKWZ0o0BuQ"],
  "pF1pdgnxT1I": ["taO8kKsx448"],
  "q4Y7vB4oGXE": ["4pKly2U1GU0"],
  "QE8mxL-gAMQ": ["wrwwXE_x-pQ"],
  "w8Yv2g1R9EM": ["cnyTQDSE884", "YSxHifyI6s8"],
  "1Tq3Qd7uark": ["_e9vFU9-tkc", "RS9yc3i69M8"],
  "uHnQcDHRPAY": ["4pKly2U1GU0", "y01ri_43G50"],
  "PWd4Iyqw2Cc": ["uUeV3LwisDI", "YSxHifyI6s8"],
  "4pKly2U1GU0": ["4pKly2U1GU0"],
};

async function checkId(id: string): Promise<boolean> {
  const url = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`;
  try {
    const res = await fetch(url);
    return res.ok;
  } catch {
    return false;
  }
}

async function main() {
  const replacements: Record<string, string> = {};
  const stillBroken: string[] = [];

  for (const [broken, candidates] of Object.entries(CANDIDATES)) {
    let found = false;
    for (const id of candidates) {
      if (await checkId(id)) {
        replacements[broken] = id;
        console.log(`${broken} -> ${id}`);
        found = true;
        break;
      }
    }
    if (!found) {
      stillBroken.push(broken);
      console.log(`${broken} -> NO REPLACEMENT`);
    }
    await new Promise((r) => setTimeout(r, 100));
  }

  console.log("\nStill broken:", stillBroken.length);
  console.log(JSON.stringify(replacements, null, 2));
}

main();
