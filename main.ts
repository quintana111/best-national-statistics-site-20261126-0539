// Nihon in Numbers — hand-in program (Node 22, standard library only).
//
// What it does, in order:
//   1. works out where it lives (the repository root) from its own file URL,
//      never from the working directory, so it runs the same from anywhere;
//   2. copies app/ and screenshots/ into the output directory
//      (MAKEFUN_OUTPUT_DIR when set, otherwise /output);
//   3. writes dossier.json there with buildDossier from the vendored
//      make.fun library, so the dossier is byte-for-byte the scorer's own.
//
// The run is deterministic: it copies exactly the files in the repository
// and writes exactly what buildDossier returns, so two runs produce
// identical bytes. Nothing here touches the network.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function freshDir(path) {
  rmSync(path, { recursive: true, force: true });
  mkdirSync(path, { recursive: true });
}

function copyTree(name) {
  const from = join(repoRoot, name);
  if (!existsSync(from)) return;
  cpSync(from, join(outputDir, name), { recursive: true });
}

// Validate the inputs before touching the output directory: the first test
// run wiped /tmp/bns-out-a and only then failed on the empty screenshots/
// folder, so check first and fail with a clear message instead.
for (const name of ["app", "screenshots"]) {
  if (!existsSync(join(repoRoot, name))) {
    throw new Error(`main.ts: missing ${join(repoRoot, name)} — nothing to hand in`);
  }
}

freshDir(outputDir);
copyTree("app");
copyTree("screenshots");

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log(`wrote ${outputDir}/dossier.json (${dossier.length} bytes)`);
