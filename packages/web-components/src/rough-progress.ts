import { createRoughGenerator, hashString } from "@rough-ui/core";
import { syncColorAttribute } from "./color-attribute.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const INSET = 2;

const TEMPLATE = `
  <style>
    :host {
      display: inline-block;
      position: relative;
      width: 200px;
      height: 20px;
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
      stroke-linecap: round;
    }
    path.track {
      stroke: var(--rough-stroke-color, currentColor);
      stroke-width: var(--rough-stroke-width, 1.5px);
    }
    path.bar {
      stroke: var(--rough-fill-color, rgba(0, 0, 0, 0.45));
      stroke-width: var(--rough-fill-width, 3px);
    }
  </style>
  <svg aria-hidden="true">
    <g class="track"></g>
    <g class="bar"></g>
  </svg>
`;

/**
 * `<rough-progress>` draws a hand-drawn progress bar: a rough rectangle
 * track with a hachure-filled bar inside it. Like `<rough-arrow>`, it has no
 * slotted content — size it with CSS `width`/`height` and set `value`
 * (0-100).
 */
export class RoughProgress extends HTMLElement {
  /**
   * - `value` (number, default `0`) — fill percentage, clamped to 0-100.
   * - `roughness` (number, default `1.5`) — sketchiness of track and bar.
   * - `seed` (number, default: fixed hash, not derived from `value`) —
   *   keeps the track's jitter stable while the bar grows.
   * - `color` (string, default `currentColor`) — shorthand for the
   *   `--rough-stroke-color` CSS custom property (the track's stroke;
   *   the bar's fill uses `--rough-fill-color` instead).
   */
  static readonly observedAttributes = ["value", "roughness", "seed", "color"];

  private readonly svg: SVGSVGElement;
  private readonly trackGroup: SVGGElement;
  private readonly barGroup: SVGGElement;
  private readonly resizeObserver: ResizeObserver;
  private lastWidth = 0;
  private lastHeight = 0;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = TEMPLATE;
    this.svg = shadow.querySelector("svg") as SVGSVGElement;
    this.trackGroup = shadow.querySelector("g.track") as SVGGElement;
    this.barGroup = shadow.querySelector("g.bar") as SVGGElement;
    this.resizeObserver = new ResizeObserver(() => this.render());
  }

  connectedCallback(): void {
    syncColorAttribute(this);
    this.setAttribute("role", "progressbar");
    this.setAttribute("aria-valuemin", "0");
    this.setAttribute("aria-valuemax", "100");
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
    const value = Math.min(
      Math.max(Number(this.getAttribute("value") ?? 0), 0),
      100,
    );
    const seedAttr = this.getAttribute("seed");
    // Not derived from `value` — the track should stay the same shape as the
    // bar grows, not redraw its jitter on every change.
    const seed =
      seedAttr !== null ? Number(seedAttr) : hashString("rough-progress");
    this.setAttribute("aria-valuenow", String(value));

    const innerWidth = Math.max(width - INSET * 2, 1);
    const innerHeight = Math.max(height - INSET * 2, 1);
    const generator = createRoughGenerator(seed);

    const trackPaths = generator.rectangle(
      INSET,
      INSET,
      innerWidth,
      innerHeight,
      { roughness },
    );
    this.trackGroup.replaceChildren(
      ...trackPaths.map(({ d }) => {
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("class", "track");
        path.setAttribute("d", d);
        return path;
      }),
    );

    const barWidth = (innerWidth * value) / 100;
    const barPaths =
      barWidth > 0
        ? generator.rectangleFill(INSET, INSET, barWidth, innerHeight, {
            roughness,
            hachureAngle: -4,
            hachureGap: 4,
          })
        : [];
    this.barGroup.replaceChildren(
      ...barPaths.map(({ d }) => {
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("class", "bar");
        path.setAttribute("d", d);
        return path;
      }),
    );

    this.classList.add("rough-rendered");
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("rough-progress")
) {
  customElements.define("rough-progress", RoughProgress);
}
