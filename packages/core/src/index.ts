export const ROUGH_UI_VERSION = "0.0.0";

export { createSeededRandom, hashString } from "./random.js";
export {
  createStrikethroughPaths,
  type StrikethroughOptions,
  type StrikethroughPath,
} from "./strikethrough.js";
export {
  createUnderlinePaths,
  type UnderlineOptions,
  type UnderlinePath,
} from "./underline.js";
export { type TextLineRect } from "./text-line.js";
export {
  createCrossedOutPaths,
  type CrossedOutOptions,
  type CrossedOutPath,
} from "./crossed-out.js";
export {
  createArrowPaths,
  type ArrowOptions,
  type ArrowPath,
  type ArrowDirection,
} from "./arrow.js";
export {
  createRoughGenerator,
  type RoughGenerator,
  type RoughOptions,
  type PathInfo,
} from "./rough.js";
