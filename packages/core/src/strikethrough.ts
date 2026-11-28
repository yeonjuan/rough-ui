import {
  createTextLinePaths,
  type TextLineOptions,
  type TextLinePath,
} from "./text-line.js";

export type StrikethroughOptions = TextLineOptions;
export type StrikethroughPath = TextLinePath;

/**
 * Builds one or more rough.js line strokes that together read as a single
 * hand-drawn strikethrough through the middle of a `width` x `height` box.
 */
export function createStrikethroughPaths(
  width: number,
  height: number,
  options: StrikethroughOptions = {},
): StrikethroughPath[] {
  return createTextLinePaths(width, height / 2, options);
}
