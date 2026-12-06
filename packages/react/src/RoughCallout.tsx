import "@rough-ui/web-components";
import {
  createRoughComponent,
  type RoughShapeProps,
} from "./create-rough-component.js";

export type CalloutPlacement =
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";
export type CalloutType = "line" | "arrow" | "arrow-reverse";

export interface RoughCalloutProps extends RoughShapeProps {
  /** The callout's content. */
  text: string;
  /** Preferred placement relative to the target. Flips (per axis, for diagonals) if there's no room. */
  placement?: CalloutPlacement;
  /** The connector style linking the note to the target. */
  type?: CalloutType;
}

/**
 * React wrapper around `<rough-callout>`. Wraps a target (its children) and shows an
 * always-visible note beside it, connected by a `line`, `arrow`, or `arrow-reverse` connector.
 */
export const RoughCallout = createRoughComponent<RoughCalloutProps>(
  "rough-callout",
  ({ text, placement, type, roughness, seed, color }) => ({
    text,
    placement,
    type,
    roughness,
    seed,
    color,
  }),
);
