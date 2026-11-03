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
