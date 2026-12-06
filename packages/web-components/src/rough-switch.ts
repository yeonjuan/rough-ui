import { createRoughGenerator, hashString } from "@rough-ui/core";
import { syncColorAttribute } from "./color-attribute.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const TRACK_WIDTH = 36;
const TRACK_HEIGHT = 20;
const INSET = 2;
const KNOB_SIZE = 14;
const KNOB_MARGIN = 2;
const KNOB_OFF = INSET + KNOB_MARGIN;
const KNOB_ON = TRACK_WIDTH - INSET - KNOB_MARGIN - KNOB_SIZE;

const TEMPLATE = `
  <style>
    :host {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      user-select: none;
    }
    :host([disabled]) {
      cursor: not-allowed;
      opacity: 0.5;
    }
    .track-wrap {
      position: relative;
      flex: none;
      width: ${TRACK_WIDTH}px;
      height: ${TRACK_HEIGHT}px;
    }
    .track-wrap > svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    .knob {
      position: absolute;
      top: ${(TRACK_HEIGHT - KNOB_SIZE) / 2}px;
      left: ${KNOB_OFF}px;
      width: ${KNOB_SIZE}px;
      height: ${KNOB_SIZE}px;
      transition: left 0.15s ease;
    }
    :host([checked]) .knob {
      left: ${KNOB_ON}px;
    }
    .knob svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    path {
      fill: none;
      stroke: var(--rough-stroke-color, currentColor);
      stroke-width: var(--rough-stroke-width, 1.8px);
      stroke-linecap: round;
    }
    path.knob-fill {
      stroke-width: calc(var(--rough-stroke-width, 1.8px) * 1.6);
    }
  </style>
  <span class="track-wrap">
    <svg aria-hidden="true" viewBox="0 0 ${TRACK_WIDTH} ${TRACK_HEIGHT}">
      <g class="track"></g>
    </svg>
    <span class="knob">
      <svg aria-hidden="true" viewBox="0 0 ${KNOB_SIZE} ${KNOB_SIZE}">
        <g class="knob-outline"></g>
        <g class="knob-dot"></g>
      </svg>
    </span>
  </span>
  <slot></slot>
`;

/**
 * `<rough-switch>` is a hand-drawn toggle switch: a rough track with a
 * knob that slides to the other side when toggled. Behaves like a real
 * switch — toggle with a click or Space, listen for `change`, read/set
 * `.checked`. The knob's position transitions with CSS; its rough shape is
 * only redrawn when `roughness`/`seed` actually change.
 */
export class RoughSwitch extends HTMLElement {
  /**
   * - `checked` (boolean attribute, default absent/`false`) — mirrored by
   *   the `.checked` property; also moves the knob via CSS.
   * - `disabled` (boolean attribute, default absent/`false`) — mirrored by
   *   the `.disabled` property; blocks click/keyboard toggling.
   * - `roughness` (number, default `1.5`) — sketchiness of track/knob.
   * - `seed` (number, default: hash of the element's text, or `"switch"`
   *   if empty) — fixes the jitter so re-renders stay identical.
   * - `color` (string, default `currentColor`) — shorthand for the
   *   `--rough-stroke-color` CSS custom property.
   */
  static readonly observedAttributes = [
    "checked",
    "disabled",
    "roughness",
    "seed",
    "color",
  ];

  private readonly trackGroup: SVGGElement;
  private readonly knobOutlineGroup: SVGGElement;
  private readonly knobDotGroup: SVGGElement;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = TEMPLATE;
    this.trackGroup = shadow.querySelector("g.track") as SVGGElement;
    this.knobOutlineGroup = shadow.querySelector(
      "g.knob-outline",
    ) as SVGGElement;
    this.knobDotGroup = shadow.querySelector("g.knob-dot") as SVGGElement;
    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeydown);
  }

  connectedCallback(): void {
    syncColorAttribute(this);
    if (!this.hasAttribute("role")) this.setAttribute("role", "switch");
    this.render();
  }

  get checked(): boolean {
    return this.hasAttribute("checked");
  }

  set checked(value: boolean) {
    if (value) this.setAttribute("checked", "");
    else this.removeAttribute("checked");
  }

  get disabled(): boolean {
    return this.hasAttribute("disabled");
  }

  set disabled(value: boolean) {
    if (value) this.setAttribute("disabled", "");
    else this.removeAttribute("disabled");
  }

  attributeChangedCallback(): void {
    syncColorAttribute(this);
    this.render();
  }

  private handleClick = (): void => {
    if (this.disabled) return;
    this.toggle();
  };

  private handleKeydown = (event: KeyboardEvent): void => {
    if (this.disabled) return;
    if (event.key === " " || event.key === "Spacebar") {
      event.preventDefault();
      this.toggle();
    }
  };

  private toggle(): void {
    this.checked = !this.checked;
    this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
  }

  private render(): void {
    this.setAttribute("aria-checked", String(this.checked));
    this.setAttribute("aria-disabled", String(this.disabled));
    this.tabIndex = this.disabled ? -1 : 0;

    const roughness = Number(this.getAttribute("roughness") ?? 1.5);
    const seedAttr = this.getAttribute("seed");
    const seed =
      seedAttr !== null
        ? Number(seedAttr)
        : hashString(this.textContent ?? "switch");
    const generator = createRoughGenerator(seed);

    const trackPaths = generator.rectangle(
      INSET,
      INSET,
      TRACK_WIDTH - INSET * 2,
      TRACK_HEIGHT - INSET * 2,
      {
        roughness,
      },
    );
    this.trackGroup.replaceChildren(
      ...trackPaths.map(({ d }) => {
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("d", d);
        return path;
      }),
    );

    const knobInset = 1;
    const knobOutlinePaths = generator.ellipse(
      KNOB_SIZE / 2,
      KNOB_SIZE / 2,
      KNOB_SIZE - knobInset * 2,
      KNOB_SIZE - knobInset * 2,
      { roughness },
    );
    this.knobOutlineGroup.replaceChildren(
      ...knobOutlinePaths.map(({ d }) => {
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("d", d);
        return path;
      }),
    );

    const knobDotPaths = generator.ellipseFill(
      KNOB_SIZE / 2,
      KNOB_SIZE / 2,
      KNOB_SIZE - knobInset * 2,
      KNOB_SIZE - knobInset * 2,
      { roughness, hachureGap: 0.9 },
    );
    this.knobDotGroup.replaceChildren(
      ...knobDotPaths.map(({ d }) => {
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("class", "knob-fill");
        path.setAttribute("d", d);
        return path;
      }),
    );
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("rough-switch")
) {
  customElements.define("rough-switch", RoughSwitch);
}
