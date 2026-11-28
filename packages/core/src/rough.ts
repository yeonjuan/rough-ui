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
}

// Stateless aside from fixed config, so one instance is shared across every
// generator wrapper instead of allocating a fresh rough.js generator per call.
const generator = rough.generator();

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
  };
}
