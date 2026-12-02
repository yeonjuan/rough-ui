import {
  createTextLinePaths,
  type TextLineOptions,
  type TextLinePath,
  type TextLineRect,
} from "./text-line.js";

export type UnderlineOptions = TextLineOptions;
export type UnderlinePath = TextLinePath;

/** How far up from each line's bottom edge the stroke sits, so roughness doesn't clip. */
const BOTTOM_INSET = 4;

/**
 * Builds one or more rough.js line strokes that together read as a
 * hand-drawn underline near the bottom of each given line of text — one
 * stroke per visually-wrapped line. The box is expected to include extra
 * height below the last line's baseline (e.g. via padding-bottom) so that
 * stroke doesn't overlap the slotted content.
 */
export function createUnderlinePaths(
  lines: TextLineRect[],
  options: UnderlineOptions = {},
): UnderlinePath[] {
  return createTextLinePaths(
    lines.map((line) => ({
      x: line.x,
      width: line.width,
      y: Math.max(line.y + line.height - BOTTOM_INSET, 0),
    })),
    options,
  );
}
