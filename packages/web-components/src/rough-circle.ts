import { createRoughGenerator, hashString } from "@rough-ui/core";
import { syncColorAttribute } from "./color-attribute.js";

const SVG_NS = "http://www.w3.org/2000/svg";
// The oval overshoots the content box so corners sit inside it, not on it.
const WIDTH_OVERSHOOT = 1.1;
const HEIGHT_OVERSHOOT = 1.1;

const TEMPLATE = `
  <style>
    :host {
      position: relative;
      display: inline-block;
      padding: 6px 14px;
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
      stroke-width: var(--rough-stroke-width, 1.5px);
      stroke-linecap: round;
    }
  </style>
  <svg aria-hidden="true"><g></g></svg>
  <slot></slot>
`;

/**
 * `<rough-circle>` draws a hand-drawn oval around its slotted content, like
 * circling a word to call it out. The oval overshoots the content box
 * (rather than being inscribed in it) so corners of the box stay inside the
 * circle instead of poking out past it. The shape is re-derived from the
 * element's own text by default, so it stays identical across re-renders
 * unless `seed` is set.
 */
export class RoughCircle extends HTMLElement {
  /**
   * - `roughness` (number, default `1.5`) — sketchiness of the oval.
   * - `seed` (number, default: hash of the element's text) — fixes the
   *   jitter so re-renders stay identical.
   * - `color` (string, default `currentColor`) — shorthand for the
   *   `--rough-stroke-color` CSS custom property.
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
    const paths = generator.ellipse(
      width / 2,
      height / 2,
      width * WIDTH_OVERSHOOT,
      height * HEIGHT_OVERSHOOT,
      {
        roughness,
      },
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
  !customElements.get("rough-circle")
) {
  customElements.define("rough-circle", RoughCircle);
}
