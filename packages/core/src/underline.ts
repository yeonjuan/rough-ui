import {
  createTextLinePaths,
  type TextLineOptions,
  type TextLinePath,
} from "./text-line.js";

export type UnderlineOptions = TextLineOptions;
export type UnderlinePath = TextLinePath;

/** How far up from the bottom edge the line sits, so roughness doesn't clip. */
const BOTTOM_INSET = 4;

/**
 * Builds one or more rough.js line strokes that together read as a single
 * hand-drawn underline near the bottom of a `width` x `height` box. The box
 * is expected to include extra height below the text baseline (e.g. via
 * padding-bottom) so the line doesn't overlap the slotted content.
 */
export function createUnderlinePaths(
  width: number,
  height: number,
  options: UnderlineOptions = {},
): UnderlinePath[] {
  return createTextLinePaths(
    width,
    Math.max(height - BOTTOM_INSET, 0),
    options,
  );
}
