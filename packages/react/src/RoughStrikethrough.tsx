import "@rough-ui/web-components";
import {
  createRoughComponent,
  type RoughLineProps,
} from "./create-rough-component.js";

export type RoughStrikethroughProps = RoughLineProps;

/** React wrapper around `<rough-strikethrough>`. */
export const RoughStrikethrough = createRoughComponent<RoughStrikethroughProps>(
  "rough-strikethrough",
  ({ roughness, passes, seed, color }) => ({ roughness, passes, seed, color }),
);
