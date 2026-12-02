import {
  createTextLinePaths,
  type TextLineOptions,
  type TextLinePath,
  type TextLineRect,
} from "./text-line.js";

export type StrikethroughOptions = TextLineOptions;
export type StrikethroughPath = TextLinePath;

/**
 * Builds one or more rough.js line strokes that together read as a
 * hand-drawn strikethrough through the middle of each given line of text —
 * one stroke per visually-wrapped line, not one stroke through the whole
 * (possibly multi-line) box.
 */
export function createStrikethroughPaths(
  lines: TextLineRect[],
  options: StrikethroughOptions = {},
): StrikethroughPath[] {
  return createTextLinePaths(
    lines.map((line) => ({
      x: line.x,
      width: line.width,
      y: line.y + line.height / 2,
    })),
    options,
  );
}
