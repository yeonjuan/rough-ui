import type { ReactNode } from "react";
import { ROUGH_UI_VERSION } from "@rough-ui/core";

export type {
  RoughShapeProps,
  RoughLineProps,
  RoughCSSProperties,
} from "./create-rough-component.js";

export interface RoughUIProviderProps {
  children?: ReactNode;
}

export function RoughUIProvider({ children }: RoughUIProviderProps) {
  return <>{children}</>;
}

export { ROUGH_UI_VERSION };

export {
  RoughStrikethrough,
  type RoughStrikethroughProps,
} from "./RoughStrikethrough.js";
export {
  RoughCrossedOut,
  type RoughCrossedOutProps,
} from "./RoughCrossedOut.js";
export { RoughUnderline, type RoughUnderlineProps } from "./RoughUnderline.js";
export { RoughBox, type RoughBoxProps } from "./RoughBox.js";
export { RoughCircle, type RoughCircleProps } from "./RoughCircle.js";
export { RoughHighlight, type RoughHighlightProps } from "./RoughHighlight.js";
export {
  RoughArrow,
  type RoughArrowProps,
  type ArrowDirection,
} from "./RoughArrow.js";
export { RoughProgress, type RoughProgressProps } from "./RoughProgress.js";
export { RoughCheckbox, type RoughCheckboxProps } from "./RoughCheckbox.js";
export { RoughRadio, type RoughRadioProps } from "./RoughRadio.js";
export {
  RoughTooltip,
  type RoughTooltipProps,
  type TooltipPlacement,
} from "./RoughTooltip.js";
export { RoughSwitch, type RoughSwitchProps } from "./RoughSwitch.js";
export {
  RoughCallout,
  type RoughCalloutProps,
  type CalloutPlacement,
  type CalloutType,
} from "./RoughCallout.js";
