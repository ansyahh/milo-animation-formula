[![Scene-Locked: The Milo Animation Formula](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/ansyahh/milo-animation-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/ansyahh/milo-animation-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

# milo-animation-formula

A scene-locked animation formula for Milo the Orange Cat and the Rain Lantern, for the [make.fun bounty "Scene-Locked: The Milo Animation Formula"](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d).

## The formula

`main.ts` writes the formula to `/output/entry.txt` (989 characters, inside the bounty's 1–1000 limit). It is built from five blocks, one per thing the judge weighs:

- **MILO LOCK** — the character bible, pasted verbatim into every scene prompt: Milo, stocky orange tabby, amber eyes, torn left ear, red scarf; same size, coat and palette in every shot. Never redescribed, so nothing drifts between shots.
- **TEMPLATE** — the prompt shape every scene follows: lock + place/action + camera lens and move + light source and colour + sound (rain bed + lantern hum).
- **WORKFLOW** — six steps a production can follow without guessing: freeze the lock and seed 4177, board 6 scenes of 5 seconds each at 24fps 16:9, approve seed-locked stills first, image-to-video, grade (teal shadows, amber highlights, grain 8%), then mix (synth pad, rain −18dB, 60Hz lantern hum drone, low warm narrator).
- **SCENES** — the six scenes, from the first rainy street to the lantern's glow: Milo under the awning, the lantern glowing in the alley, Milo following the light, the lantern opening, Milo touching it, and dawn with Milo asleep beside it while the hum fades.
- **TOOLS + CHECK** — seed-locked image generation, image-to-video, ffmpeg grade and concat, DAW mix; and the check that closes the loop: Milo identical in all 6 stills, rain and hum audible in every scene, no drift.

Run it with Node 22 (standard library only):

```sh
node main.ts
```

It refuses to write a formula that drops any of the five blocks, names no lock for Milo, rain, hum, seed or frame rate, or runs over the 1000-character limit, and it reads the file back to verify the write.
