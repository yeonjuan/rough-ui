import { createUnderlinePaths, hashString } from "@rough-ui/core";
import { getLineRects } from "./text-lines.js";

const SVG_NS = "http://www.w3.org/2000/svg";

const TEMPLATE = `
  <style>
    :host {
      position: relative;
      display: inline-block;
      padding-bottom: 8px;
      --rough-stroke-width: 3px;
      --rough-stroke-color: currentColor;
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
      stroke: var(--rough-stroke-color);
      stroke-linecap: round;
    }
    g {
      filter: url(#pencil-texture);
    }
  </style>
  <slot></slot>
  <svg aria-hidden="true">
    <defs>
      <filter id="pencil-texture" x="-20%" y="-60%" width="140%" height="220%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="1" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.1" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
    <g></g>
  </svg>
`;

/**
 * `<rough-underline>` draws a hand-drawn underline below its slotted
 * content. The host reserves extra space below the text (padding-bottom)
 * so the line doesn't overlap it. The line is re-derived from the
 * element's own text by default, so it stays identical across re-renders
 * unless `seed` is set.
 */
export class RoughUnderline extends HTMLElement {
  static readonly observedAttributes = ["roughness", "passes", "seed"];

  private readonly svg: SVGSVGElement;
  private readonly group: SVGGElement;
  private readonly turbulence: SVGFETurbulenceElement;
  private readonly resizeObserver: ResizeObserver;
  private lastWidth = 0;
  private lastHeight = 0;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = TEMPLATE;
    this.svg = shadow.querySelector("svg") as SVGSVGElement;
    this.group = shadow.querySelector("g") as SVGGElement;
    this.turbulence = shadow.querySelector(
      "feTurbulence",
    ) as SVGFETurbulenceElement;
    this.resizeObserver = new ResizeObserver(() => this.render());
  }

  connectedCallback(): void {
    this.resizeObserver.observe(this);
    this.render(true);
  }

  disconnectedCallback(): void {
    this.resizeObserver.disconnect();
  }

  attributeChangedCallback(): void {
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
    const seedAttr = this.getAttribute("seed");
    const seed =
      seedAttr !== null ? Number(seedAttr) : hashString(this.textContent ?? "");

    const lines = getLineRects(this);
    const paths = createUnderlinePaths(lines.length > 0 ? lines : [{ x: 0, y: 0, width, height }], {
      roughness,
      passes,
      seed,
    });
    this.turbulence.setAttribute("seed", String(Math.abs(seed) % 300));

    this.group.replaceChildren(
      ...paths.map(({ d, widthScale, opacity }) => {
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("d", d);
        path.style.strokeWidth = `calc(var(--rough-stroke-width) * ${widthScale})`;
        path.style.opacity = String(opacity);
        return path;
      }),
    );

    this.classList.add("rough-rendered");
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("rough-underline")
) {
  customElements.define("rough-underline", RoughUnderline);
}
