/**
 * Keeps a `<g>` of rough.js paths aligned with `host`'s own rendered box,
 * for text-decoration elements (strikethrough, underline, crossed-out) that
 * need `display: inline` so they don't break natural text flow when used
 * mid-sentence.
 *
 * The technique mirrors rough-notation: the SVG itself never moves or
 * resizes — it just sits at `position: absolute; top: 0; left: 0`, which
 * (since the host is deliberately left unpositioned, i.e. `position: static`)
 * resolves against whatever positioned ancestor is actually out there in the
 * host's light-DOM ancestry, same as if the SVG were a sibling of the host
 * rather than a shadow child of it. Because an `inline` box can fragment
 * across lines, and CSS percentage sizing (`inset: 0; width: 100%`) against
 * a fragmented inline is unreliable, we don't try to size the SVG to the
 * host at all — instead we compute the offset between the (stationary) SVG
 * and the host's current box, and apply it as a `transform: translate(...)`
 * on the paths' `<g>`, leaving the path coordinates themselves in the same
 * host-local space `getLineRects` already produces.
 *
 * A side benefit: since the SVG is `position: absolute` (not `fixed`), it
 * scrolls with the page exactly like the host does, so no scroll listener
 * is needed — only a resize observer on the host plus a `window resize`
 * listener for layout changes that reflow the host without changing its own
 * box (e.g. its container narrowing).
 */
export interface TextDecorationOverlay {
  /** Redraw if `force`, or if the host's box size actually changed. */
  requestUpdate(force?: boolean): void;
  dispose(): void;
}

export function attachTextDecorationOverlay(
  host: HTMLElement,
  svg: SVGSVGElement,
  group: SVGGElement,
  draw: (width: number, height: number) => void,
): TextDecorationOverlay {
  let lastWidth = 0;
  let lastHeight = 0;
  let scheduled = false;

  function update(force: boolean): void {
    const hostRect = host.getBoundingClientRect();
    if (hostRect.width === 0 || hostRect.height === 0) return;
    if (
      !force &&
      hostRect.width === lastWidth &&
      hostRect.height === lastHeight
    )
      return;
    lastWidth = hostRect.width;
    lastHeight = hostRect.height;

    draw(hostRect.width, hostRect.height);

    const svgRect = svg.getBoundingClientRect();
    const offsetX = hostRect.left - svgRect.left;
    const offsetY = hostRect.top - svgRect.top;
    group.setAttribute("transform", `translate(${offsetX}, ${offsetY})`);
    host.classList.add("rough-rendered");
  }

  function requestUpdate(force = false): void {
    if (force) {
      update(true);
      return;
    }
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      update(false);
    });
  }

  const handleResize = (): void => requestUpdate(false);
  // `display: inline` boxes can fragment across lines, and ResizeObserver
  // does not reliably report size changes for them (ask it to observe an
  // inline element and it fires once, then goes silent on further
  // reflow) — observe the nearest block-level ancestor instead, since
  // that's what actually changing width is what causes the host's own
  // line-wrapping to change in the first place.
  const resizeObserver = new ResizeObserver(handleResize);
  resizeObserver.observe(host.parentElement ?? host);
  window.addEventListener("resize", handleResize);

  return {
    requestUpdate,
    dispose() {
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
    },
  };
}
