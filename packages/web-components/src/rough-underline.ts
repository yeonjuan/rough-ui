import { createUnderlinePaths, hashString } from "@rough-ui/core";
import { getLineRects } from "./text-lines.js";
import { syncColorAttribute } from "./color-attribute.js";
import {
  attachTextDecorationOverlay,
  type TextDecorationOverlay,
} from "./text-decoration-overlay.js";

const SVG_NS = "http://www.w3.org/2000/svg";

const TEMPLATE = `
  <style>
    :host {
      display: inline;
      padding-bottom: 8px;
      opacity: 0;
    }
    :host(.rough-rendered) {
      opacity: 1;
    }
    svg {
      position: absolute;
      top: 0;
      left: 0;
      overflow: visible;
      pointer-events: none;
    }
    path {
      fill: none;
      stroke: var(--rough-stroke-color, currentColor);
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
  /**
   * - `roughness` (number, default `1.5`) — sketchiness of the line.
   * - `passes` (number, default `2`) — overlapping strokes drawn (ink
   *   build-up look).
   * - `seed` (number, default: hash of the element's text) — fixes the
   *   jitter so re-renders stay identical.
   * - `color` (string, default `currentColor`) — shorthand for the
   *   `--rough-stroke-color` CSS custom property.
   */
  static readonly observedAttributes = [
    "roughness",
    "passes",
    "seed",
    "color",
  ];

  private readonly svg: SVGSVGElement;
  private readonly group: SVGGElement;
  private readonly turbulence: SVGFETurbulenceElement;
  private overlay: TextDecorationOverlay | null = null;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = TEMPLATE;
    this.svg = shadow.querySelector("svg") as SVGSVGElement;
    this.group = shadow.querySelector("g") as SVGGElement;
    this.turbulence = shadow.querySelector(
      "feTurbulence",
    ) as SVGFETurbulenceElement;
  }

  connectedCallback(): void {
    syncColorAttribute(this);
    this.overlay = attachTextDecorationOverlay(
      this,
      this.svg,
      this.group,
      (width, height) => this.draw(width, height),
    );
    this.overlay.requestUpdate(true);
  }

  disconnectedCallback(): void {
    this.overlay?.dispose();
    this.overlay = null;
  }

  attributeChangedCallback(): void {
    syncColorAttribute(this);
    this.overlay?.requestUpdate(true);
  }

  private draw(width: number, height: number): void {
    const roughness = Number(this.getAttribute("roughness") ?? 1.5);
    const passes = Number(this.getAttribute("passes") ?? 2);
    const seedAttr = this.getAttribute("seed");
    const seed =
      seedAttr !== null ? Number(seedAttr) : hashString(this.textContent ?? "");

    const lines = getLineRects(this);
    const paths = createUnderlinePaths(
      lines.length > 0 ? lines : [{ x: 0, y: 0, width, height }],
      {
        roughness,
        passes,
        seed,
      },
    );
    this.turbulence.setAttribute("seed", String(Math.abs(seed) % 300));

    this.group.replaceChildren(
      ...paths.map(({ d, widthScale, opacity }) => {
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("d", d);
        path.style.strokeWidth = `calc(var(--rough-stroke-width, 3px) * ${widthScale})`;
        path.style.opacity = String(opacity);
        return path;
      }),
    );
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("rough-underline")
) {
  customElements.define("rough-underline", RoughUnderline);
}
