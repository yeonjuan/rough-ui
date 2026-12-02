import { createSeededRandom } from "./random.js";
import { createRoughGenerator } from "./rough.js";
import {
  createLineStrokePasses,
  TEXT_LINE_DEFAULTS,
  type TextLineOptions,
  type TextLinePath,
} from "./text-line.js";

export type CrossedOutOptions = TextLineOptions;
export type CrossedOutPath = TextLinePath;

/**
 * Builds the two diagonal rough.js strokes (and their ink-build-up passes)
 * that together read as a hand-drawn "X" crossed out over a `width` x
 * `height` box. Both diagonals are drawn from one continuous seed stream, so
 * they wobble differently from each other rather than mirroring one another.
 */
export function createCrossedOutPaths(
  width: number,
  height: number,
  options: CrossedOutOptions = {},
): CrossedOutPath[] {
  const roughness = options.roughness ?? TEXT_LINE_DEFAULTS.roughness;
  const passes = options.passes ?? TEXT_LINE_DEFAULTS.passes;
  const padding = options.padding ?? TEXT_LINE_DEFAULTS.padding;
  const seed = options.seed ?? Date.now();
  const random = createSeededRandom(seed);
  const generator = createRoughGenerator(seed);

  const x1 = -padding;
  const x2 = width + padding;
  const y1 = -padding;
  const y2 = height + padding;

  return [
    ...createLineStrokePasses(
      generator,
      random,
      x1,
      y1,
      x2,
      y2,
      roughness,
      passes,
    ),
    ...createLineStrokePasses(
      generator,
      random,
      x2,
      y1,
      x1,
      y2,
      roughness,
      passes,
    ),
  ];
}
