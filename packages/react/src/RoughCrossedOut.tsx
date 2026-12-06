import "@rough-ui/web-components";
import {
  createRoughComponent,
  type RoughLineProps,
} from "./create-rough-component.js";

export type RoughCrossedOutProps = RoughLineProps;

/** React wrapper around `<rough-crossed-out>`. */
export const RoughCrossedOut = createRoughComponent<RoughCrossedOutProps>(
  "rough-crossed-out",
  ({ roughness, passes, seed, color }) => ({ roughness, passes, seed, color }),
);
