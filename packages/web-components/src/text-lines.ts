import type { TextLineRect } from "@rough-ui/core";

/**
 * One rect per visually-wrapped line of `host`'s own slotted text content,
 * in coordinates relative to `host`'s own top-left corner.
 *
 * Works by putting a `Range` around the host's light-DOM children —
 * `Range.getClientRects()` returns one rect per line box as actually
 * rendered (after wrapping), even though the text is slotted into shadow
 * DOM elsewhere. Falls back to `[]` for empty content; callers should treat
 * that as "one line spanning the whole box".
 */
export function getLineRects(host: HTMLElement): TextLineRect[] {
  const range = document.createRange();
  range.selectNodeContents(host);
  const hostRect = host.getBoundingClientRect();

  const rects: TextLineRect[] = [];
  for (const rect of range.getClientRects()) {
    if (rect.width === 0 || rect.height === 0) continue;
    rects.push({
      x: rect.left - hostRect.left,
      y: rect.top - hostRect.top,
      width: rect.width,
      height: rect.height,
    });
  }
  return rects;
}
