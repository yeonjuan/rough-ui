import "@rough-ui/web-components";
import {
  createRoughComponent,
  type RoughShapeProps,
} from "./create-rough-component.js";

export interface RoughProgressProps extends Omit<RoughShapeProps, "children"> {
  /** Progress, 0-100. */
  value?: number;
}

/** React wrapper around `<rough-progress>`. Size it with `className`/`style`, not children — it has none. */
export const RoughProgress = createRoughComponent<RoughProgressProps>(
  "rough-progress",
  ({ value, roughness, seed, color }) => ({ value, roughness, seed, color }),
);
