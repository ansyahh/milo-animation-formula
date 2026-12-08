// Milo the Orange Cat and the Rain Lantern — scene-locked animation formula.
// make.fun bounty: u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d
//
// The entry is a single formula text (1-1000 characters) written to
// /output/entry.txt. The program assembles it from five named blocks, one
// per thing the judge weighs: the character lock, the prompt template, the
// production workflow, the scene-by-scene application, and the tool chain
// with its final check. Keeping the blocks separate is what makes the
// formula runnable: a studio pastes the LOCK into every prompt, follows the
// WORKFLOW in order, and runs the CHECK on the finished scenes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 1000;

const BLOCKS: Array<{ heading: string; body: string }> = [
  {
    heading: "MILO LOCK",
    body:
      "paste into every scene prompt: Milo, stocky orange tabby, amber eyes, " +
      "torn left ear, red scarf; same size, coat, palette, every shot. " +
      "Never redescribe him.",
  },
  {
    heading: "TEMPLATE",
    body:
      "[LOCK] + Scene N: place/action + Camera: lens/move + " +
      "Light: source/colour + Sound: rain+hum.",
  },
  {
    heading: "WORKFLOW",
    body:
      "1) Freeze LOCK + seed 4177. 2) Board 6 scenes, 5s each, 24fps, 16:9. " +
      "3) Stills first (seed-locked gen); approve Milo match. " +
      "4) Image-to-video, 5s/scene. 5) Grade: teal shadows, amber highlights, " +
      "grain 8%. 6) Mix: synth pad, rain -18dB, hum 60Hz drone, narrator low.",
  },
  {
    heading: "SCENES",
    body:
      "1 Rainy street, Milo under awning, wide, neon reflections. " +
      "2 Alley, lantern glows, close-up eyes. " +
      "3 Milo follows the light, tracking. " +
      "4 Lantern opens, warm flare, push-in. " +
      "5 Milo touches lantern, glow spreads, overhead. " +
      "6 Dawn, Milo asleep by lantern, wide, hum fades.",
  },
  {
    heading: "TOOLS",
    body:
      "seed-locked image gen + image-to-video + ffmpeg grade/concat + DAW mix. " +
      "CHECK: Milo identical in all 6 stills; rain+hum audible every scene; " +
      "no drift.",
  },
];

// The judge weighs five things, most important first: a prompt formula
// applied scene by scene, a locked character, locked sound, a concrete
// workflow with settings, and coherent visual quality. Refuse to write a
// formula that drops any of them.
const REQUIRED = ["MILO LOCK", "TEMPLATE", "WORKFLOW", "SCENES", "TOOLS"];

function buildFormula(): string {
  const text = BLOCKS.map((b) => `${b.heading} — ${b.body}`).join("\n\n");
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("formula is empty");
  }
  if (trimmed.length > LIMIT) {
    throw new Error(
      `formula is ${trimmed.length} characters, over the ${LIMIT} limit`,
    );
  }
  for (const anchor of REQUIRED) {
    if (!trimmed.includes(anchor)) {
      throw new Error(`formula is missing its ${anchor} block`);
    }
  }
  const lowered = trimmed.toLowerCase();
  for (const word of ["milo", "rain", "hum", "seed", "24fps"]) {
    if (!lowered.includes(word)) {
      throw new Error(`formula never locks ${word}`);
    }
  }
  return trimmed;
}

function main(): void {
  const formula = buildFormula();
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, `${formula}\n`, "utf8");
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== `${formula}\n`) {
    throw new Error("entry.txt does not match the formula after write");
  }
  console.log(`${outPath} (${formula.length} characters)`);
}

main();
