import { createRoughGenerator, hashString } from "@rough-ui/core";
import { syncColorAttribute } from "./color-attribute.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const INSET = 2;

const TEMPLATE = `
  <style>
    :host {
      position: relative;
      display: inline-block;
      padding: 1px 4px;
      opacity: 0;
    }
    :host(.rough-rendered) {
      opacity: 1;
    }
    svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
      pointer-events: none;
    }
    path {
      fill: none;
      stroke: var(--rough-stroke-color, rgba(255, 212, 0, 0.55));
      stroke-width: var(--rough-stroke-width, 9px);
      stroke-linecap: round;
    }
  </style>
  <svg aria-hidden="true"><g></g></svg>
  <slot></slot>
`;

/**
 * `<rough-highlight>` draws a hand-drawn highlighter-style scribble behind
 * its slotted content, using rough.js's hachure fill (just the fill
 * strokes, without a rectangle outline). The scribble is re-derived from
 * the element's own text by default, so it stays identical across
 * re-renders unless `seed` is set.
 */
export class RoughHighlight extends HTMLElement {
  /**
   * - `roughness` (number, default `1.5`) — sketchiness of the scribble.
   * - `seed` (number, default: hash of the element's text) — fixes the
   *   jitter so re-renders stay identical.
   * - `color` (string, default `rgba(255, 212, 0, 0.55)`) — shorthand for
   *   the `--rough-stroke-color` CSS custom property.
   */
  static readonly observedAttributes = ["roughness", "seed", "color"];

  private readonly svg: SVGSVGElement;
  private readonly group: SVGGElement;
  private readonly resizeObserver: ResizeObserver;
  private lastWidth = 0;
  private lastHeight = 0;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = TEMPLATE;
    this.svg = shadow.querySelector("svg") as SVGSVGElement;
    this.group = shadow.querySelector("g") as SVGGElement;
    this.resizeObserver = new ResizeObserver(() => this.render());
  }

  connectedCallback(): void {
    syncColorAttribute(this);
    this.resizeObserver.observe(this);
    this.render(true);
  }

  disconnectedCallback(): void {
    this.resizeObserver.disconnect();
  }

  attributeChangedCallback(): void {
    syncColorAttribute(this);
    this.render(true);
  }

  private render(force = false): void {
    const { width, height } = this.getBoundingClientRect();
    if (width === 0 || height === 0) return;
    if (!force && width === this.lastWidth && height === this.lastHeight)
      return;
    this.lastWidth = width;
    this.lastHeight = height;

    this.svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    const roughness = Number(this.getAttribute("roughness") ?? 1.5);
    const seedAttr = this.getAttribute("seed");
    const seed =
      seedAttr !== null ? Number(seedAttr) : hashString(this.textContent ?? "");

    const generator = createRoughGenerator(seed);
    const paths = generator.rectangleFill(
      INSET,
      INSET,
      Math.max(width - INSET * 2, 1),
      Math.max(height - INSET * 2, 1),
      { roughness, hachureAngle: -4, hachureGap: 3 },
    );

    this.group.replaceChildren(
      ...paths.map(({ d }) => {
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("d", d);
        return path;
      }),
    );

    this.classList.add("rough-rendered");
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("rough-highlight")
) {
  customElements.define("rough-highlight", RoughHighlight);
}
