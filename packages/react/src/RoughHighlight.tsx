import "@rough-ui/web-components";
import {
  createRoughComponent,
  type RoughShapeProps,
} from "./create-rough-component.js";

export type RoughHighlightProps = RoughShapeProps;

/** React wrapper around `<rough-highlight>`. */
export const RoughHighlight = createRoughComponent<RoughHighlightProps>(
  "rough-highlight",
  ({ roughness, seed, color }) => ({
    roughness,
    seed,
    color,
  }),
);
