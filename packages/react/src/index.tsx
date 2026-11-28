import type { ReactNode } from "react";
import { ROUGH_UI_VERSION } from "@rough-ui/core";

export interface RoughUIProviderProps {
  children?: ReactNode;
}

export function RoughUIProvider({ children }: RoughUIProviderProps) {
  return <>{children}</>;
}

export { ROUGH_UI_VERSION };

export { RoughStrikethrough, type RoughStrikethroughProps } from "./RoughStrikethrough.js";
export { RoughCrossedOut, type RoughCrossedOutProps } from "./RoughCrossedOut.js";
export { RoughUnderline, type RoughUnderlineProps } from "./RoughUnderline.js";
export { RoughBox, type RoughBoxProps } from "./RoughBox.js";
export { RoughCircle, type RoughCircleProps } from "./RoughCircle.js";
export { RoughHighlight, type RoughHighlightProps } from "./RoughHighlight.js";
