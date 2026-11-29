import "@rough-ui/web-components";
import { createRoughComponent, type RoughShapeProps } from "./create-rough-component.js";

export type TooltipSide = "top" | "bottom" | "left" | "right";

export interface RoughTooltipProps extends RoughShapeProps {
  /** The tooltip's content. */
  text: string;
  /** Preferred placement relative to the trigger. Flips to the opposite side if there's no room. */
  side?: TooltipSide;
}

/** React wrapper around `<rough-tooltip>`. Wraps a trigger (its children) and shows the bubble on hover/focus. */
export const RoughTooltip = createRoughComponent<RoughTooltipProps>(
  "rough-tooltip",
  ({ text, side, roughness, seed }) => ({ text, side, roughness, seed }),
);
