import rough from "roughjs/bin/rough.js";
import type { Options, PathInfo } from "roughjs/bin/core.js";

export type { Options as RoughOptions, PathInfo };

const DEFAULTS: Options = {
  roughness: 1.5,
  bowing: 1,
  strokeWidth: 1.5,
  fillStyle: "hachure",
};

/**
 * A rough.js generator pinned to one `seed`, so every shape drawn through it
 * jitters consistently with the others in the same component instance.
 */
export interface RoughGenerator {
  rectangle(
    x: number,
    y: number,
    width: number,
    height: number,
    options?: Options,
  ): PathInfo[];
  line(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    options?: Options,
  ): PathInfo[];
  ellipse(
    x: number,
    y: number,
    width: number,
    height: number,
    options?: Options,
  ): PathInfo[];
  polygon(points: [number, number][], options?: Options): PathInfo[];
  /**
   * Only the fill texture (e.g. hachure) strokes for a rectangle, without
   * its outline — the scribbled lines a highlighter-style fill is made of.
   */
  rectangleFill(
    x: number,
    y: number,
    width: number,
    height: number,
    options?: Options,
  ): { d: string }[];
  /** Only the fill texture strokes for an ellipse, without its outline. */
  ellipseFill(
    x: number,
    y: number,
    width: number,
    height: number,
    options?: Options,
  ): { d: string }[];
}

// Stateless aside from fixed config, so one instance is shared across every
// generator wrapper instead of allocating a fresh rough.js generator per call.
const generator = rough.generator();

function toFillPaths(
  drawable: ReturnType<typeof generator.rectangle>,
): { d: string }[] {
  return drawable.sets
    .filter((set) => set.type === "fillSketch" || set.type === "fillPath")
    .map((set) => ({ d: generator.opsToPath(set) }));
}

export function createRoughGenerator(seed: number): RoughGenerator {
  const withDefaults = (options?: Options): Options => ({
    ...DEFAULTS,
    seed,
    ...options,
  });

  return {
    rectangle(x, y, width, height, options) {
      return generator.toPaths(
        generator.rectangle(x, y, width, height, withDefaults(options)),
      );
    },
    line(x1, y1, x2, y2, options) {
      return generator.toPaths(
        generator.line(x1, y1, x2, y2, withDefaults(options)),
      );
    },
    ellipse(x, y, width, height, options) {
      return generator.toPaths(
        generator.ellipse(x, y, width, height, withDefaults(options)),
      );
    },
    polygon(points, options) {
      return generator.toPaths(
        generator.polygon(points, withDefaults(options)),
      );
    },
    rectangleFill(x, y, width, height, options) {
      // `fill` just has to be truthy to make rough.js generate fill sets;
      // the actual color always comes from the caller's own CSS instead.
      return toFillPaths(
        generator.rectangle(x, y, width, height, {
          ...withDefaults(options),
          fill: "fill",
        }),
      );
    },
    ellipseFill(x, y, width, height, options) {
      return toFillPaths(
        generator.ellipse(x, y, width, height, {
          ...withDefaults(options),
          fill: "fill",
        }),
      );
    },
  };
}
