import { ROUGH_UI_VERSION } from "@rough-ui/core";

export class RoughUIElement extends HTMLElement {
  connectedCallback() {
    this.textContent = `rough-ui v${ROUGH_UI_VERSION}`;
  }
}

if (typeof customElements !== "undefined" && !customElements.get("rough-ui")) {
  customElements.define("rough-ui", RoughUIElement);
}

export { ROUGH_UI_VERSION };
export { RoughStrikethrough } from "./rough-strikethrough.js";
export { RoughCrossedOut } from "./rough-crossed-out.js";
export { RoughUnderline } from "./rough-underline.js";
export { RoughBox } from "./rough-box.js";
export { RoughCircle } from "./rough-circle.js";
export { RoughHighlight } from "./rough-highlight.js";
export { RoughArrow } from "./rough-arrow.js";
export { RoughProgress } from "./rough-progress.js";
export { RoughCheckbox } from "./rough-checkbox.js";
export { RoughRadio } from "./rough-radio.js";
export { RoughTooltip } from "./rough-tooltip.js";
export { RoughSwitch } from "./rough-switch.js";
export { RoughCallout } from "./rough-callout.js";
