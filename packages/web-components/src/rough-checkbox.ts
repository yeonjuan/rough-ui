import { createRoughGenerator, hashString } from "@rough-ui/core";
import { syncColorAttribute } from "./color-attribute.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const BOX_SIZE = 20;
const INSET = 2;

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
    .box-wrap {
      position: relative;
      flex: none;
      width: ${BOX_SIZE}px;
      height: ${BOX_SIZE}px;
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
  </style>
  <span class="box-wrap">
    <svg aria-hidden="true" viewBox="0 0 ${BOX_SIZE} ${BOX_SIZE}">
      <g class="box"></g>
      <g class="check"></g>
    </svg>
  </span>
  <slot></slot>
`;

/**
 * `<rough-checkbox>` is a hand-drawn checkbox: a rough box that gets a
 * scribbled checkmark when checked. Behaves like a real checkbox — toggle
 * with a click or Space, listen for `change`, read/set `.checked`.
 */
export class RoughCheckbox extends HTMLElement {
  /**
   * - `checked` (boolean attribute, default absent/`false`) — mirrored by
   *   the `.checked` property; toggling either updates the other.
   * - `disabled` (boolean attribute, default absent/`false`) — mirrored by
   *   the `.disabled` property; blocks click/keyboard toggling.
   * - `roughness` (number, default `1.5`) — sketchiness of the box/check.
   * - `seed` (number, default: hash of the element's text, or `"checkbox"`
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

  private readonly boxGroup: SVGGElement;
  private readonly checkGroup: SVGGElement;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = TEMPLATE;
    this.boxGroup = shadow.querySelector("g.box") as SVGGElement;
    this.checkGroup = shadow.querySelector("g.check") as SVGGElement;
    this.addEventListener("click", this.handleClick);
    this.addEventListener("keydown", this.handleKeydown);
  }

  connectedCallback(): void {
    syncColorAttribute(this);
    if (!this.hasAttribute("role")) this.setAttribute("role", "checkbox");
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
        : hashString(this.textContent ?? "checkbox");
    const generator = createRoughGenerator(seed);

    const boxPaths = generator.rectangle(
      INSET,
      INSET,
      BOX_SIZE - INSET * 2,
      BOX_SIZE - INSET * 2,
      { roughness },
    );
    this.boxGroup.replaceChildren(
      ...boxPaths.map(({ d }) => {
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("d", d);
        return path;
      }),
    );

    if (this.checked) {
      const checkPaths = [
        ...generator.line(
          BOX_SIZE * 0.25,
          BOX_SIZE * 0.52,
          BOX_SIZE * 0.42,
          BOX_SIZE * 0.72,
          { roughness },
        ),
        ...generator.line(
          BOX_SIZE * 0.42,
          BOX_SIZE * 0.72,
          BOX_SIZE * 0.78,
          BOX_SIZE * 0.25,
          { roughness },
        ),
      ];
      this.checkGroup.replaceChildren(
        ...checkPaths.map(({ d }) => {
          const path = document.createElementNS(SVG_NS, "path");
          path.setAttribute("d", d);
          return path;
        }),
      );
    } else {
      this.checkGroup.replaceChildren();
    }
  }
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("rough-checkbox")
) {
  customElements.define("rough-checkbox", RoughCheckbox);
}
