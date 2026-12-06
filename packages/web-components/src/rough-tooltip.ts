import { createRoughGenerator, hashString } from "@rough-ui/core";
import { syncColorAttribute } from "./color-attribute.js";

const SVG_NS = "http://www.w3.org/2000/svg";

type Placement = "top" | "bottom" | "left" | "right";
const PLACEMENTS: Placement[] = ["top", "bottom", "left", "right"];

const BOX_INSET = 2;
const TAIL_LENGTH = 8;
const TAIL_WIDTH = 14;
const GAP = TAIL_LENGTH;
const VIEWPORT_MARGIN = 8;

let nextId = 0;

const TEMPLATE = `
  <style>
    :host {
      position: relative;
      display: inline-block;
    }
    .bubble {
      position: absolute;
      width: max-content;
      max-width: 220px;
      box-sizing: border-box;
      padding: 7px 10px;
      background: var(--rough-tooltip-bg, #fff);
      color: inherit;
      font-size: 13px;
      line-height: 1.4;
      visibility: hidden;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.12s ease;
      z-index: 1000;
    }
    .bubble.open {
      visibility: visible;
      opacity: 1;
    }
    svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    path {
      fill: none;
      stroke: var(--rough-stroke-color, currentColor);
      stroke-width: var(--rough-stroke-width, 1.5px);
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  </style>
  <slot></slot>
  <div class="bubble" role="tooltip">
    <svg aria-hidden="true"><g class="outline"></g></svg>
    <span class="text"></span>
  </div>
`;

/**
 * `<rough-tooltip>` wraps a trigger (its slotted content) and shows a
 * hand-drawn speech-bubble tooltip near it on hover/focus. `placement` is
 * the preferred side; it flips to the opposite side when there isn't
 * enough viewport room, and the tail stays pointed at the trigger even if
 * the bubble has to shift to stay on screen.
 */
export class RoughTooltip extends HTMLElement {
  /**
   * - `text` (string, default `""`) — the tooltip bubble's content.
   * - `placement` (`"top" | "bottom" | "left" | "right"`, default `"top"`)
   *   — preferred side; flips to the opposite side when there isn't
   *   enough viewport room.
   * - `roughness` (number, default `1.5`) — sketchiness of the bubble outline.
   * - `seed` (number, default: hash of `text`, or `"tooltip"` if empty) —
   *   fixes the jitter so re-renders stay identical.
   * - `color` (string, default `currentColor`) — shorthand for the
   *   `--rough-stroke-color` CSS custom property.
   */
  static readonly observedAttributes = [
    "text",
    "placement",
    "roughness",
    "seed",
    "color",
  ];

  private readonly bubble: HTMLDivElement;
  private readonly svg: SVGSVGElement;
  private readonly outlineGroup: SVGGElement;
  private readonly textEl: HTMLSpanElement;
  private readonly bubbleId = `rough-tooltip-${nextId++}`;
  private open = false;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = TEMPLATE;
    this.bubble = shadow.querySelector(".bubble") as HTMLDivElement;
    this.svg = shadow.querySelector("svg") as SVGSVGElement;
    this.outlineGroup = shadow.querySelector("g.outline") as SVGGElement;
    this.textEl = shadow.querySelector(".text") as HTMLSpanElement;
    this.bubble.id = this.bubbleId;

    this.addEventListener("mouseenter", this.show);
    this.addEventListener("mouseleave", this.hide);
    this.addEventListener("focusin", this.show);
    this.addEventListener("focusout", this.hide);
    this.addEventListener("keydown", this.handleKeydown);
  }

  connectedCallback(): void {
    syncColorAttribute(this);
    this.textEl.textContent = this.getAttribute("text") ?? "";
  }

  attributeChangedCallback(name: string): void {
    if (name === "color") syncColorAttribute(this);
    if (name === "text")
      this.textEl.textContent = this.getAttribute("text") ?? "";
    if (this.open) this.updatePosition();
  }

  private handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === "Escape" && this.open) this.hide();
  };

  private show = (): void => {
    this.open = true;
    this.bubble.classList.add("open");
    this.setAttribute("aria-describedby", this.bubbleId);
    this.updatePosition();
  };

  private hide = (): void => {
    this.open = false;
    this.bubble.classList.remove("open");
    this.removeAttribute("aria-describedby");
  };

  private updatePosition(): void {
    const hostRect = this.getBoundingClientRect();
    const bubbleWidth = this.bubble.offsetWidth;
    const bubbleHeight = this.bubble.offsetHeight;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const preferredAttr = this.getAttribute("placement");
    const preferred: Placement = PLACEMENTS.includes(preferredAttr as Placement)
      ? (preferredAttr as Placement)
      : "top";
    let side = preferred;

    if (preferred === "top" || preferred === "bottom") {
      const spaceAbove = hostRect.top;
      const spaceBelow = vh - hostRect.bottom;
      const needed = bubbleHeight + GAP;
      if (preferred === "top" && spaceAbove < needed && spaceBelow > spaceAbove)
        side = "bottom";
      else if (
        preferred === "bottom" &&
        spaceBelow < needed &&
        spaceAbove > spaceBelow
      )
        side = "top";
    } else {
      const spaceLeft = hostRect.left;
      const spaceRight = vw - hostRect.right;
      const needed = bubbleWidth + GAP;
      if (preferred === "left" && spaceLeft < needed && spaceRight > spaceLeft)
        side = "right";
      else if (
        preferred === "right" &&
        spaceRight < needed &&
        spaceLeft > spaceRight
      )
        side = "left";
    }

    let left: number;
    let top: number;
    let tailMain: number;

    if (side === "top" || side === "bottom") {
      top = side === "top" ? -bubbleHeight - GAP : hostRect.height + GAP;
      const desiredPageLeft =
        hostRect.left + hostRect.width / 2 - bubbleWidth / 2;
      const clampedPageLeft = clamp(
        desiredPageLeft,
        VIEWPORT_MARGIN,
        vw - bubbleWidth - VIEWPORT_MARGIN,
      );
      left = clampedPageLeft - hostRect.left;
      const hostCenterX = hostRect.left + hostRect.width / 2;
      tailMain = clamp(
        hostCenterX - clampedPageLeft,
        TAIL_WIDTH,
        bubbleWidth - TAIL_WIDTH,
      );
    } else {
      left = side === "left" ? -bubbleWidth - GAP : hostRect.width + GAP;
      const desiredPageTop =
        hostRect.top + hostRect.height / 2 - bubbleHeight / 2;
      const clampedPageTop = clamp(
        desiredPageTop,
        VIEWPORT_MARGIN,
        vh - bubbleHeight - VIEWPORT_MARGIN,
      );
      top = clampedPageTop - hostRect.top;
      const hostCenterY = hostRect.top + hostRect.height / 2;
      tailMain = clamp(
        hostCenterY - clampedPageTop,
        TAIL_WIDTH,
        bubbleHeight - TAIL_WIDTH,
      );
    }

    this.bubble.style.left = `${left}px`;
    this.bubble.style.top = `${top}px`;

    this.draw(bubbleWidth, bubbleHeight, side, tailMain);
  }

  private draw(
    width: number,
    height: number,
    side: Placement,
    tailMain: number,
  ): void {
    const roughness = Number(this.getAttribute("roughness") ?? 1.5);
    const seedAttr = this.getAttribute("seed");
    const seed =
      seedAttr !== null
        ? Number(seedAttr)
        : hashString(this.getAttribute("text") ?? "tooltip");
    const generator = createRoughGenerator(seed);

    const outlinePaths = generator.polygon(
      outlinePoints(width, height, side, tailMain),
      { roughness },
    );
    this.outlineGroup.replaceChildren(
      ...outlinePaths.map(({ d }) => {
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("d", d);
        return path;
      }),
    );
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

/**
 * One closed point loop tracing the whole bubble: the box's 4 corners, with
 * the edge nearest the trigger detoured out to the tail's apex and back —
 * drawn as a single rough.js polygon so the box and tail read as one shape
 * instead of two overlapping outlines.
 */
function outlinePoints(
  width: number,
  height: number,
  side: Placement,
  tailMain: number,
): [number, number][] {
  const left = BOX_INSET;
  const right = width - BOX_INSET;
  const top = BOX_INSET;
  const bottom = height - BOX_INSET;
  const half = TAIL_WIDTH / 2;

  switch (side) {
    // Tail on the bottom edge, pointing down toward the trigger below.
    case "top":
      return [
        [left, top],
        [right, top],
        [right, bottom],
        [tailMain + half, bottom],
        [tailMain, height + TAIL_LENGTH],
        [tailMain - half, bottom],
        [left, bottom],
      ];
    // Tail on the top edge, pointing up toward the trigger above.
    case "bottom":
      return [
        [left, bottom],
        [left, top],
        [tailMain - half, top],
        [tailMain, -TAIL_LENGTH],
        [tailMain + half, top],
        [right, top],
        [right, bottom],
      ];
    // Tail on the right edge, pointing right toward the trigger.
    case "left":
      return [
        [left, top],
        [right, top],
        [right, tailMain - half],
        [width + TAIL_LENGTH, tailMain],
        [right, tailMain + half],
        [right, bottom],
        [left, bottom],
      ];
    // Tail on the left edge, pointing left toward the trigger.
    case "right":
      return [
        [right, top],
        [right, bottom],
        [left, bottom],
        [left, tailMain + half],
        [-TAIL_LENGTH, tailMain],
        [left, tailMain - half],
        [left, top],
      ];
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("rough-tooltip")
) {
  customElements.define("rough-tooltip", RoughTooltip);
}
