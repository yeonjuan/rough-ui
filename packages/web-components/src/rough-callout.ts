import {
  createRoughGenerator,
  hashString,
  type RoughGenerator,
} from "@rough-ui/core";
import { syncColorAttribute } from "./color-attribute.js";

const SVG_NS = "http://www.w3.org/2000/svg";

type VerticalPart = "top" | "bottom";
type HorizontalPart = "left" | "right";
type Placement =
  VerticalPart | HorizontalPart | `${VerticalPart}-${HorizontalPart}`;
const VERTICALS: VerticalPart[] = ["top", "bottom"];
const HORIZONTALS: HorizontalPart[] = ["left", "right"];

type ConnectorType = "line" | "arrow" | "arrow-reverse";
const CONNECTOR_TYPES: ConnectorType[] = ["line", "arrow", "arrow-reverse"];

const BOX_INSET = 2;
const LEADER_LENGTH = 14;
// Diagonal placements offset the box on both axes at once, so each axis
// only needs to move far enough that the *diagonal* distance is LEADER_LENGTH.
const DIAG_OFFSET = LEADER_LENGTH / Math.SQRT2;
const CONNECTOR_MARGIN = 10;
const HEAD_LENGTH = 8;
const TIP_CLEARANCE = 6;
const HEAD_ANGLE = (25 * Math.PI) / 180;
const GAP = LEADER_LENGTH;
const VIEWPORT_MARGIN = 8;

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
      background: var(--rough-callout-bg, #fff);
      color: inherit;
      font-size: 13px;
      line-height: 1.4;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.12s ease;
      z-index: 1000;
    }
    .bubble.mounted {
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
  <div class="bubble">
    <svg aria-hidden="true">
      <g class="box"></g>
      <g class="connector"></g>
    </svg>
    <span class="text"></span>
  </div>
`;

interface ConnectorAnchors {
  boxEdge: [number, number];
  targetEdge: [number, number];
  outwardAngle: number;
}

/**
 * `<rough-callout>` wraps a target (its slotted content) and shows an
 * always-visible hand-drawn note beside it, linked by a connector styled by
 * `type`: a plain `line`, an `arrow` pointing at the target, or
 * `arrow-reverse` pointing back at the note instead. `placement` also
 * accepts the 4 diagonals (`top-left`, `top-right`, `bottom-left`,
 * `bottom-right`). Unlike `<rough-tooltip>`, it doesn't wait for hover/focus
 * — it's always shown, flipping to the opposite side when there isn't
 * enough viewport room.
 */
export class RoughCallout extends HTMLElement {
  /**
   * - `text` (string, default `""`) — the note's content.
   * - `placement` (`"top" | "bottom" | "left" | "right" | "top-left" |
   *   "top-right" | "bottom-left" | "bottom-right"`, default `"top"`) —
   *   preferred side/corner; flips to the opposite side when there isn't
   *   enough viewport room.
   * - `type` (`"line" | "arrow" | "arrow-reverse"`, default `"line"`) —
   *   connector style: a plain line, an arrow pointing at the target, or
   *   an arrow pointing back at the note.
   * - `roughness` (number, default `1.5`) — sketchiness of box/connector.
   * - `seed` (number, default: hash of `text`, or `"callout"` if empty) —
   *   fixes the jitter so re-renders stay identical.
   * - `color` (string, default `currentColor`) — shorthand for the
   *   `--rough-stroke-color` CSS custom property.
   */
  static readonly observedAttributes = [
    "text",
    "placement",
    "type",
    "roughness",
    "seed",
    "color",
  ];

  private readonly bubble: HTMLDivElement;
  private readonly boxGroup: SVGGElement;
  private readonly connectorGroup: SVGGElement;
  private readonly textEl: HTMLSpanElement;
  private updateScheduled = false;
  // Position depends on the host's absolute viewport rect, which goes stale
  // on scroll (not just resize) since this callout stays visible rather than
  // being recomputed fresh per hover like <rough-tooltip>.
  private readonly requestUpdate = (): void => {
    if (this.updateScheduled) return;
    this.updateScheduled = true;
    requestAnimationFrame(() => {
      this.updateScheduled = false;
      this.updatePosition();
    });
  };

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = TEMPLATE;
    this.bubble = shadow.querySelector(".bubble") as HTMLDivElement;
    this.boxGroup = shadow.querySelector("g.box") as SVGGElement;
    this.connectorGroup = shadow.querySelector("g.connector") as SVGGElement;
    this.textEl = shadow.querySelector(".text") as HTMLSpanElement;
  }

  connectedCallback(): void {
    syncColorAttribute(this);
    this.textEl.textContent = this.getAttribute("text") ?? "";
    this.updatePosition();
    this.bubble.classList.add("mounted");
    window.addEventListener("resize", this.requestUpdate);
    window.addEventListener("scroll", this.requestUpdate, {
      passive: true,
      capture: true,
    });
  }

  disconnectedCallback(): void {
    window.removeEventListener("resize", this.requestUpdate);
    window.removeEventListener("scroll", this.requestUpdate, true);
  }

  attributeChangedCallback(name: string): void {
    if (name === "color") syncColorAttribute(this);
    if (name === "text")
      this.textEl.textContent = this.getAttribute("text") ?? "";
    this.updatePosition();
  }

  private updatePosition(): void {
    const hostRect = this.getBoundingClientRect();
    const bubbleWidth = this.bubble.offsetWidth;
    const bubbleHeight = this.bubble.offsetHeight;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let { v, h } = parsePlacement(this.getAttribute("placement"));

    if (v) {
      const spaceAbove = hostRect.top;
      const spaceBelow = vh - hostRect.bottom;
      const needed = bubbleHeight + GAP;
      if (v === "top" && spaceAbove < needed && spaceBelow > spaceAbove)
        v = "bottom";
      else if (v === "bottom" && spaceBelow < needed && spaceAbove > spaceBelow)
        v = "top";
    }
    if (h) {
      const spaceLeft = hostRect.left;
      const spaceRight = vw - hostRect.right;
      const needed = bubbleWidth + GAP;
      if (h === "left" && spaceLeft < needed && spaceRight > spaceLeft)
        h = "right";
      else if (h === "right" && spaceRight < needed && spaceLeft > spaceRight)
        h = "left";
    }

    let left: number;
    let top: number;
    let anchors: ConnectorAnchors;

    if (v && h) {
      top =
        v === "top"
          ? -bubbleHeight - DIAG_OFFSET
          : hostRect.height + DIAG_OFFSET;
      left =
        h === "left"
          ? -bubbleWidth - DIAG_OFFSET
          : hostRect.width + DIAG_OFFSET;
      anchors = diagonalAnchors(bubbleWidth, bubbleHeight, v, h);
    } else if (v) {
      top = v === "top" ? -bubbleHeight - GAP : hostRect.height + GAP;
      const desiredPageLeft =
        hostRect.left + hostRect.width / 2 - bubbleWidth / 2;
      const clampedPageLeft = clamp(
        desiredPageLeft,
        VIEWPORT_MARGIN,
        vw - bubbleWidth - VIEWPORT_MARGIN,
      );
      left = clampedPageLeft - hostRect.left;
      const hostCenterX = hostRect.left + hostRect.width / 2;
      const tailMain = clamp(
        hostCenterX - clampedPageLeft,
        CONNECTOR_MARGIN,
        bubbleWidth - CONNECTOR_MARGIN,
      );
      anchors = straightAnchors(bubbleWidth, bubbleHeight, v, tailMain);
    } else {
      const side = h ?? "left";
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
      const tailMain = clamp(
        hostCenterY - clampedPageTop,
        CONNECTOR_MARGIN,
        bubbleHeight - CONNECTOR_MARGIN,
      );
      anchors = straightAnchors(bubbleWidth, bubbleHeight, side, tailMain);
    }

    this.bubble.style.left = `${left}px`;
    this.bubble.style.top = `${top}px`;

    this.draw(bubbleWidth, bubbleHeight, anchors);
  }

  private draw(width: number, height: number, anchors: ConnectorAnchors): void {
    const roughness = Number(this.getAttribute("roughness") ?? 1.5);
    const typeAttr = this.getAttribute("type");
    const type: ConnectorType = CONNECTOR_TYPES.includes(
      typeAttr as ConnectorType,
    )
      ? (typeAttr as ConnectorType)
      : "line";
    const seedAttr = this.getAttribute("seed");
    const seed =
      seedAttr !== null
        ? Number(seedAttr)
        : hashString(this.getAttribute("text") ?? "callout");
    const generator = createRoughGenerator(seed);

    const boxPaths = generator.rectangle(
      BOX_INSET,
      BOX_INSET,
      width - BOX_INSET * 2,
      height - BOX_INSET * 2,
      {
        roughness,
      },
    );
    this.boxGroup.replaceChildren(
      ...boxPaths.map(({ d }) => {
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("d", d);
        return path;
      }),
    );

    const connectorPaths = drawConnector(generator, type, anchors, roughness);
    this.connectorGroup.replaceChildren(
      ...connectorPaths.map(({ d }) => {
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

/** Splits `placement` into its vertical/horizontal components (a straight placement has only one). */
function parsePlacement(value: string | null): {
  v?: VerticalPart;
  h?: HorizontalPart;
} {
  if (value) {
    if ((VERTICALS as string[]).includes(value))
      return { v: value as VerticalPart };
    if ((HORIZONTALS as string[]).includes(value))
      return { h: value as HorizontalPart };
    const [v, h] = value.split("-");
    if (
      v &&
      h &&
      (VERTICALS as string[]).includes(v) &&
      (HORIZONTALS as string[]).includes(h)
    ) {
      return { v: v as VerticalPart, h: h as HorizontalPart };
    }
  }
  return { v: "top" };
}

/** Anchors for a straight (non-diagonal) side: the connector slides along the box's near edge. */
function straightAnchors(
  width: number,
  height: number,
  side: Placement,
  tailMain: number,
): ConnectorAnchors {
  switch (side) {
    case "top":
      return {
        boxEdge: [tailMain, height - BOX_INSET],
        targetEdge: [tailMain, height + LEADER_LENGTH],
        outwardAngle: Math.PI / 2,
      };
    case "bottom":
      return {
        boxEdge: [tailMain, BOX_INSET],
        targetEdge: [tailMain, -LEADER_LENGTH],
        outwardAngle: -Math.PI / 2,
      };
    case "left":
      return {
        boxEdge: [width - BOX_INSET, tailMain],
        targetEdge: [width + LEADER_LENGTH, tailMain],
        outwardAngle: 0,
      };
    default:
      return {
        boxEdge: [BOX_INSET, tailMain],
        targetEdge: [-LEADER_LENGTH, tailMain],
        outwardAngle: Math.PI,
      };
  }
}

/** Anchors for a diagonal side: the connector runs corner-to-corner. */
function diagonalAnchors(
  width: number,
  height: number,
  v: VerticalPart,
  h: HorizontalPart,
): ConnectorAnchors {
  const x = h === "left" ? width - BOX_INSET : BOX_INSET;
  const y = v === "top" ? height - BOX_INSET : BOX_INSET;
  const tx = h === "left" ? width + DIAG_OFFSET : -DIAG_OFFSET;
  const ty = v === "top" ? height + DIAG_OFFSET : -DIAG_OFFSET;
  return {
    boxEdge: [x, y],
    targetEdge: [tx, ty],
    outwardAngle: Math.atan2(ty - y, tx - x),
  };
}

/** Draws the connector as a shaft, with a two-stroke arrowhead added at the tip for `arrow`/`arrow-reverse`. */
function drawConnector(
  generator: RoughGenerator,
  type: ConnectorType,
  { boxEdge, targetEdge, outwardAngle }: ConnectorAnchors,
  roughness: number,
): { d: string }[] {
  const shaft = generator.line(
    boxEdge[0],
    boxEdge[1],
    targetEdge[0],
    targetEdge[1],
    { roughness },
  );
  if (type !== "arrow" && type !== "arrow-reverse") return shaft;

  // `arrow` points at the target, so its tip sits at targetEdge (which
  // already has clearance from the actual target via GAP/LEADER_LENGTH)
  // with the head lines doubling back toward the box (outwardAngle + PI).
  // `arrow-reverse` flips which end gets the tip, but boxEdge sits right on
  // the box's own rough border (BOX_INSET), so the tip is nudged outward
  // along the shaft first — otherwise the arrowhead strokes land on top of
  // the border and read as no arrowhead at all.
  const [tipX, tipY, headBaseAngle] =
    type === "arrow"
      ? [targetEdge[0], targetEdge[1], outwardAngle + Math.PI]
      : [
          boxEdge[0] + TIP_CLEARANCE * Math.cos(outwardAngle),
          boxEdge[1] + TIP_CLEARANCE * Math.sin(outwardAngle),
          outwardAngle,
        ];
  const tip: [number, number] = [tipX, tipY];

  const paths = [...shaft];
  for (const headAngle of [
    headBaseAngle - HEAD_ANGLE,
    headBaseAngle + HEAD_ANGLE,
  ]) {
    const hx = tip[0] + HEAD_LENGTH * Math.cos(headAngle);
    const hy = tip[1] + HEAD_LENGTH * Math.sin(headAngle);
    paths.push(...generator.line(tip[0], tip[1], hx, hy, { roughness }));
  }
  return paths;
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("rough-callout")
) {
  customElements.define("rough-callout", RoughCallout);
}
