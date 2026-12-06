import "@rough-ui/web-components";
import {
  createRoughComponent,
  type RoughShapeProps,
} from "./create-rough-component.js";

export type RoughCircleProps = RoughShapeProps;

/** React wrapper around `<rough-circle>`. */
export const RoughCircle = createRoughComponent<RoughCircleProps>(
  "rough-circle",
  ({ roughness, seed, color }) => ({
    roughness,
    seed,
    color,
  }),
);
