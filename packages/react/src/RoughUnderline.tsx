import "@rough-ui/web-components";
import {
  createRoughComponent,
  type RoughLineProps,
} from "./create-rough-component.js";

export type RoughUnderlineProps = RoughLineProps;

/** React wrapper around `<rough-underline>`. */
export const RoughUnderline = createRoughComponent<RoughUnderlineProps>(
  "rough-underline",
  ({ roughness, passes, seed, color }) => ({ roughness, passes, seed, color }),
);
