import type { ReactNode } from "react";
import { ROUGH_UI_VERSION } from "@rough-ui/core";

export interface RoughUIProviderProps {
  children?: ReactNode;
}

export function RoughUIProvider({ children }: RoughUIProviderProps) {
  return <>{children}</>;
}

export { ROUGH_UI_VERSION };
