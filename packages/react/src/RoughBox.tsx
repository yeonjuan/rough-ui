import "@rough-ui/web-components";
import {
  createRoughComponent,
  type RoughShapeProps,
} from "./create-rough-component.js";

export type RoughBoxProps = RoughShapeProps;

/** React wrapper around `<rough-box>`. */
export const RoughBox = createRoughComponent<RoughBoxProps>(
  "rough-box",
  ({ roughness, seed, color }) => ({
    roughness,
    seed,
    color,
  }),
);
