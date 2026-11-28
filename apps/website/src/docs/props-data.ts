import type { PropDef } from "./PropsTable.js";

export const roughnessProp: PropDef = {
  name: "roughness",
  type: "number",
  defaultValue: "1.5",
  description: "How much the line/border wobbles.",
};

export const seedProp: PropDef = {
  name: "seed",
  type: "number",
  defaultValue: "derived from text content",
  description: "Fixes the jitter so the same input always draws the same shape.",
};

export const passesProp: PropDef = {
  name: "passes",
  type: "number",
  defaultValue: "2",
  description: "Number of overlapping rough.js strokes drawn (ink build-up look).",
};

export const lineProps: PropDef[] = [roughnessProp, passesProp, seedProp];
export const shapeProps: PropDef[] = [roughnessProp, seedProp];
