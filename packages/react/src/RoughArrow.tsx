import "@rough-ui/web-components";
import {
  createRoughComponent,
  type RoughLineProps,
} from "./create-rough-component.js";

export type ArrowDirection = "right" | "left" | "up" | "down";

export interface RoughArrowProps extends Omit<RoughLineProps, "children"> {
  /** Which way the arrow points. Defaults to "right". */
  direction?: ArrowDirection;
}

/** React wrapper around `<rough-arrow>`. Size it with `className`/`style`, not children — it has none. */
export const RoughArrow = createRoughComponent<RoughArrowProps>(
  "rough-arrow",
  ({ roughness, passes, direction, seed, color }) => ({
    roughness,
    passes,
    direction,
    seed,
    color,
  }),
);
