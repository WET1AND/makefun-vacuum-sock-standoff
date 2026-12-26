// Staging: a high-noon western duel transplanted onto a suburban living-room rug.
// A round robot vacuum squats low on the left with two angry, narrowed LED eyes
// and one side brush cocked upward like a gunslinger's ready hand.
// Across the rug stands a single upright red-and-blue striped sock, refusing
// to flinch, lit by slanted blinds that cut hard bars of afternoon light.
// A ball of dust and lint rolls between the two fighters like a tumbleweed.
// Joke: the vacuum treats a lost laundry item as a mortal rival at high noon,
// escalating a mundane chore into a formal showdown with zero self-awareness.
// The sock's rigid posture makes it look like it drew first; the vacuum's
// furious face insists this is about honor, never suction.
// Thumbnail read: three bold silhouettes on a clean floor — dark round disc,
// tall striped rectangle, small dusty sphere — separated by empty rug space.
// Red-and-blue stripes and angled blind shadows stay legible at 64px square;
// the raised brush gives the robot a clear gun-arm gesture without any prop.
// No-text check: the rendered 1024x1024 square contains no words, letters,
// numerals, captions, signs, or watermarks; the gag is carried entirely by
// posture, contrast, and the western framing.
// Output contract: read ./image.jpg beside this file, guard against an empty
// file or anything over 1048576 bytes, create /output recursively, and write
// the JPEG bytes verbatim to /output/entry.png before logging the byte count.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_BYTES = 1048576;
const image = readFileSync(new URL("./image.jpg", import.meta.url));
if (image.length === 0) {
  throw new Error("image.jpg is empty");
}
if (image.length > MAX_BYTES) {
  throw new Error(`image.jpg is ${image.length} bytes, over the ${MAX_BYTES}-byte limit`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", image);
console.log(`standoff: wrote /output/entry.png (${image.length} bytes)`);
