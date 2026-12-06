import "@rough-ui/web-components";
import {
  createRoughComponent,
  type RoughShapeProps,
} from "./create-rough-component.js";

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

export interface RoughTooltipProps extends RoughShapeProps {
  /** The tooltip's content. */
  text: string;
  /** Preferred side relative to the trigger. Flips to the opposite side if there's no room. */
  placement?: TooltipPlacement;
}

/** React wrapper around `<rough-tooltip>`. Wraps a trigger (its children) and shows the bubble on hover/focus. */
export const RoughTooltip = createRoughComponent<RoughTooltipProps>(
  "rough-tooltip",
  ({ text, placement, roughness, seed, color }) => ({
    text,
    placement,
    roughness,
    seed,
    color,
  }),
);
