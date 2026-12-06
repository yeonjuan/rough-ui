import {
  createArrowPaths,
  hashString,
  type ArrowDirection,
} from "@rough-ui/core";
import { syncColorAttribute } from "./color-attribute.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const DIRECTIONS: ArrowDirection[] = ["right", "left", "up", "down"];

const TEMPLATE = `
  <style>
    :host {
      display: inline-block;
      position: relative;
      width: 64px;
      height: 32px;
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
      stroke: var(--rough-stroke-color, currentColor);
      stroke-width: var(--rough-stroke-width, 2px);
      stroke-linecap: round;
    }
  </style>
  <svg aria-hidden="true"><g></g></svg>
`;

/**
 * `<rough-arrow>` draws a hand-drawn arrow, useful for pointing at nearby UI
 * or callouts. Unlike the other rough-ui elements it has no slotted content
 * — size it with CSS `width`/`height` and point it with `direction`.
 */
export class RoughArrow extends HTMLElement {
  /**
   * - `direction` (`"right" | "left" | "up" | "down"`, default `"right"`)
   *   — which way the arrow points.
   * - `roughness` (number, default `1.5`) — sketchiness of the strokes.
   * - `passes` (number, default `2`) — overlapping strokes drawn (ink
   *   build-up look).
   * - `seed` (number, default: hash of `direction`) — fixes the jitter so
   *   re-renders stay identical.
   * - `color` (string, default `currentColor`) — shorthand for the
   *   `--rough-stroke-color` CSS custom property.
   */
  static readonly observedAttributes = [
    "direction",
    "roughness",
    "passes",
    "seed",
    "color",
  ];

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
    const passes = Number(this.getAttribute("passes") ?? 2);
    const directionAttr = this.getAttribute("direction") ?? "right";
    const direction = (
      DIRECTIONS.includes(directionAttr as ArrowDirection)
        ? directionAttr
        : "right"
    ) as ArrowDirection;
    const seedAttr = this.getAttribute("seed");
    const seed = seedAttr !== null ? Number(seedAttr) : hashString(direction);

    const paths = createArrowPaths(width, height, {
      roughness,
      passes,
      direction,
      seed,
    });

    this.group.replaceChildren(
      ...paths.map(({ d, widthScale, opacity }) => {
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("d", d);
        path.style.strokeWidth = `calc(var(--rough-stroke-width, 2px) * ${widthScale})`;
        path.style.opacity = String(opacity);
        return path;
      }),
    );

    this.classList.add("rough-rendered");
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("rough-arrow")
) {
  customElements.define("rough-arrow", RoughArrow);
}
