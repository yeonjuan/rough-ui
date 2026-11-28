import { createSeededRandom } from "./random.js";
import { createRoughGenerator, type RoughGenerator } from "./rough.js";

export interface TextLineOptions {
  /** How much the line wobbles off its axis. */
  roughness?: number;
  /** Number of overlapping rough.js strokes drawn (ink build-up look). */
  passes?: number;
  /** How far the line overshoots the box on each side. */
  padding?: number;
  /** Fixes the jitter so the same input always draws the same line. */
  seed?: number;
}

export interface TextLinePath {
  /** SVG path "d" attribute. */
  d: string;
  /** Multiply the base stroke-width by this to vary pen pressure per pass. */
  widthScale: number;
  /** Opacity for this pass; graphite builds up where passes overlap. */
  opacity: number;
}

export const TEXT_LINE_DEFAULTS = {
  roughness: 1.5,
  passes: 3,
  padding: 3,
} satisfies Required<Omit<TextLineOptions, "seed">>;

/**
 * Draws one or more rough.js strokes over the same segment, that together
 * read as a single hand-drawn line. `random` and `generator` are threaded in
 * (rather than created here) so callers drawing more than one segment — e.g.
 * crossed-out's two diagonals — share one continuous seed stream instead of
 * each segment repeating the same pass-seed sequence.
 */
export function createLineStrokePasses(
  generator: RoughGenerator,
  random: () => number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  roughness: number,
  passes: number,
): TextLinePath[] {
  const paths: TextLinePath[] = [];
  for (let i = 0; i < passes; i++) {
    const passSeed = Math.floor(random() * 2 ** 31);
    const line = generator.line(x1, y1, x2, y2, {
      roughness,
      bowing: 1.2,
      seed: passSeed,
    })[0];
    if (!line) continue;

    paths.push({
      d: line.d,
      widthScale: 0.6 + random() * 0.3,
      opacity: 0.55 + random() * 0.25,
    });
  }
  return paths;
}

/**
 * Builds one or more rough.js line strokes, all crossing the same `y`, that
 * together read as a single hand-drawn line — shared by strikethrough and
 * underline, which only differ in where they place `y` within the box.
 */
export function createTextLinePaths(
  width: number,
  y: number,
  options: TextLineOptions = {},
): TextLinePath[] {
  const roughness = options.roughness ?? TEXT_LINE_DEFAULTS.roughness;
  const passes = options.passes ?? TEXT_LINE_DEFAULTS.passes;
  const padding = options.padding ?? TEXT_LINE_DEFAULTS.padding;
  const seed = options.seed ?? Date.now();
  const random = createSeededRandom(seed);
  const generator = createRoughGenerator(seed);

  return createLineStrokePasses(generator, random, -padding, y, width + padding, y, roughness, passes);
}
