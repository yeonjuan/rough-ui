import { createSeededRandom } from "./random.js";
import { createRoughGenerator, type RoughGenerator } from "./rough.js";

export interface TextLineOptions {
  /** How much the line wobbles off its axis. */
  roughness?: number;
  /** Number of overlapping rough.js strokes drawn (ink build-up look). */
  passes?: number;
  /** How far the line overshoots the line's own text on each side. */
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

/** One visually-wrapped line of text to draw a stroke across, with the vertical position already resolved. */
export interface TextLineBox {
  /** Left edge of this line, relative to the box's own left edge. */
  x: number;
  /** Width of this line's own text (not the whole box — lines can differ, e.g. a shorter last line). */
  width: number;
  /** Where to draw the stroke vertically — already resolved by the caller (mid-line for strikethrough, near the bottom for underline). */
  y: number;
}

/** One visually-wrapped line's own rect, as measured (e.g. via `Range.getClientRects()`). */
export interface TextLineRect {
  x: number;
  y: number;
  width: number;
  height: number;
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
 * crossed-out's two diagonals, or multiple wrapped lines — share one
 * continuous seed stream instead of each segment repeating the same
 * pass-seed sequence.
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
 * Builds one or more rough.js line strokes for each given `TextLineBox` —
 * one per visually-wrapped line of text — so a strikethrough/underline
 * follows the text through a line wrap instead of drawing a single stroke
 * through the whole (multi-line) box. All lines and passes share one
 * continuous seed stream, so they read as one hand, not independently
 * re-rolled per line.
 */
export function createTextLinePaths(
  lines: TextLineBox[],
  options: TextLineOptions = {},
): TextLinePath[] {
  const roughness = options.roughness ?? TEXT_LINE_DEFAULTS.roughness;
  const passes = options.passes ?? TEXT_LINE_DEFAULTS.passes;
  const padding = options.padding ?? TEXT_LINE_DEFAULTS.padding;
  const seed = options.seed ?? Date.now();
  const random = createSeededRandom(seed);
  const generator = createRoughGenerator(seed);

  const paths: TextLinePath[] = [];
  for (const line of lines) {
    const x1 = line.x - padding;
    const x2 = line.x + line.width + padding;
    paths.push(
      ...createLineStrokePasses(
        generator,
        random,
        x1,
        line.y,
        x2,
        line.y,
        roughness,
        passes,
      ),
    );
  }
  return paths;
}
