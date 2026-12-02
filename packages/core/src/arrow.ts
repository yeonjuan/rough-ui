import { createSeededRandom } from "./random.js";
import { createRoughGenerator } from "./rough.js";
import {
  createLineStrokePasses,
  TEXT_LINE_DEFAULTS,
  type TextLinePath,
} from "./text-line.js";

export type ArrowDirection = "right" | "left" | "up" | "down";

export interface ArrowOptions {
  /** How much the line wobbles off its axis. */
  roughness?: number;
  /** Number of overlapping rough.js strokes drawn for the shaft (ink build-up look). */
  passes?: number;
  /** Which way the arrow points. */
  direction?: ArrowDirection;
  /** Fixes the jitter so the same input always draws the same arrow. */
  seed?: number;
}

export type ArrowPath = TextLinePath;

const ARROW_DEFAULTS = {
  roughness: TEXT_LINE_DEFAULTS.roughness,
  passes: 2,
  direction: "right",
} satisfies Required<Omit<ArrowOptions, "seed">>;

const HEAD_LENGTH = 14;
const HEAD_ANGLE = (25 * Math.PI) / 180;

function shaftEndpoints(
  width: number,
  height: number,
  direction: ArrowDirection,
) {
  switch (direction) {
    case "left":
      return { x1: width, y1: height / 2, x2: 0, y2: height / 2 };
    case "up":
      return { x1: width / 2, y1: height, x2: width / 2, y2: 0 };
    case "down":
      return { x1: width / 2, y1: 0, x2: width / 2, y2: height };
    case "right":
    default:
      return { x1: 0, y1: height / 2, x2: width, y2: height / 2 };
  }
}

/**
 * Builds the rough.js strokes for a hand-drawn arrow: a jittered shaft (with
 * the same ink-build-up passes as the other line components) plus a crisp
 * two-stroke arrowhead at its tip.
 */
export function createArrowPaths(
  width: number,
  height: number,
  options: ArrowOptions = {},
): ArrowPath[] {
  const roughness = options.roughness ?? ARROW_DEFAULTS.roughness;
  const passes = options.passes ?? ARROW_DEFAULTS.passes;
  const direction = options.direction ?? ARROW_DEFAULTS.direction;
  const seed = options.seed ?? Date.now();
  const random = createSeededRandom(seed);
  const generator = createRoughGenerator(seed);

  const { x1, y1, x2, y2 } = shaftEndpoints(width, height, direction);
  const paths = createLineStrokePasses(
    generator,
    random,
    x1,
    y1,
    x2,
    y2,
    roughness,
    passes,
  );

  const shaftAngle = Math.atan2(y2 - y1, x2 - x1);
  for (const headAngle of [
    shaftAngle + Math.PI - HEAD_ANGLE,
    shaftAngle + Math.PI + HEAD_ANGLE,
  ]) {
    const hx = x2 + HEAD_LENGTH * Math.cos(headAngle);
    const hy = y2 + HEAD_LENGTH * Math.sin(headAngle);
    paths.push(
      ...createLineStrokePasses(
        generator,
        random,
        x2,
        y2,
        hx,
        hy,
        roughness,
        1,
      ),
    );
  }

  return paths;
}
