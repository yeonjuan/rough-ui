import { createRoughGenerator, hashString } from "@rough-ui/core";
import { syncColorAttribute } from "./color-attribute.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const SIZE = 20;
const INSET = 2;
const DOT_SIZE = SIZE * 0.48;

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
    .circle-wrap {
      position: relative;
      flex: none;
      width: ${SIZE}px;
      height: ${SIZE}px;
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
      stroke-width: var(--rough-stroke-width, 1.8px);
      stroke-linecap: round;
    }
    path.dot {
      stroke-width: calc(var(--rough-stroke-width, 1.8px) * 1.6);
    }
  </style>
  <span class="circle-wrap">
    <svg aria-hidden="true" viewBox="0 0 ${SIZE} ${SIZE}">
      <g class="circle"></g>
      <g class="dot"></g>
    </svg>
  </span>
  <slot></slot>
`;

/**
 * `<rough-radio>` is a hand-drawn radio button: a rough circle that gets a
 * scribbled dot when selected. Radios sharing the same `name` (within the
 * same root) form a group — selecting one deselects the others, like native
 * radio inputs.
 */
export class RoughRadio extends HTMLElement {
  /**
   * - `checked` (boolean attribute, default absent/`false`) — mirrored by
   *   the `.checked` property; selecting one deselects siblings sharing
   *   `name` within the same root.
   * - `disabled` (boolean attribute, default absent/`false`) — mirrored by
   *   the `.disabled` property; blocks click/keyboard selection.
   * - `name` (string, default `""`) — groups radios within the same root
   *   so selecting one deselects the others.
   * - `roughness` (number, default `1.5`) — sketchiness of the circle/dot.
   * - `seed` (number, default: hash of the element's text, or `"radio"`
   *   if empty) — fixes the jitter so re-renders stay identical.
   * - `color` (string, default `currentColor`) — shorthand for the
   *   `--rough-stroke-color` CSS custom property.
   */
  static readonly observedAttributes = [
    "checked",
    "disabled",
    "name",
    "roughness",
    "seed",
    "color",
  ];

  private readonly circleGroup: SVGGElement;
  private readonly dotGroup: SVGGElement;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = TEMPLATE;
    this.circleGroup = shadow.querySelector("g.circle") as SVGGElement;
    this.dotGroup = shadow.querySelector("g.dot") as SVGGElement;
    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeydown);
  }

  connectedCallback(): void {
    syncColorAttribute(this);
    if (!this.hasAttribute("role")) this.setAttribute("role", "radio");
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

  get name(): string {
    return this.getAttribute("name") ?? "";
  }

  set name(value: string) {
    this.setAttribute("name", value);
  }

  attributeChangedCallback(): void {
    syncColorAttribute(this);
    this.render();
  }

  private handleClick = (): void => {
    if (this.disabled) return;
    this.select();
  };

  private handleKeydown = (event: KeyboardEvent): void => {
    if (this.disabled) return;
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      this.select();
    }
  };

  private select(): void {
    if (this.checked) return;
    const name = this.name;
    if (name) {
      const root = this.getRootNode() as ParentNode;
      for (const other of root.querySelectorAll<RoughRadio>("rough-radio")) {
        if (other !== this && other.name === name) other.checked = false;
      }
    }
    this.checked = true;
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
        : hashString(this.textContent ?? "radio");
    const generator = createRoughGenerator(seed);

    const circlePaths = generator.ellipse(
      SIZE / 2,
      SIZE / 2,
      SIZE - INSET * 2,
      SIZE - INSET * 2,
      { roughness },
    );
    this.circleGroup.replaceChildren(
      ...circlePaths.map(({ d }) => {
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("d", d);
        return path;
      }),
    );

    if (this.checked) {
      const dotPaths = generator.ellipseFill(
        SIZE / 2,
        SIZE / 2,
        DOT_SIZE,
        DOT_SIZE,
        {
          roughness,
          hachureGap: 0.9,
        },
      );
      this.dotGroup.replaceChildren(
        ...dotPaths.map(({ d }) => {
          const path = document.createElementNS(SVG_NS, "path");
          path.setAttribute("class", "dot");
          path.setAttribute("d", d);
          return path;
        }),
      );
    } else {
      this.dotGroup.replaceChildren();
    }
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("rough-radio")
) {
  customElements.define("rough-radio", RoughRadio);
}
