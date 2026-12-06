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
  description:
    "Fixes the jitter so the same input always draws the same shape.",
};

export const passesProp: PropDef = {
  name: "passes",
  type: "number",
  defaultValue: "2",
  description:
    "Number of overlapping rough.js strokes drawn (ink build-up look).",
};

export const directionProp: PropDef = {
  name: "direction",
  type: '"right" | "left" | "up" | "down"',
  defaultValue: '"right"',
  description: "Which way the arrow points.",
};

export const valueProp: PropDef = {
  name: "value",
  type: "number",
  defaultValue: "0",
  description: "Progress, 0-100.",
};

export const checkedProp: PropDef = {
  name: "checked",
  type: "boolean",
  defaultValue: "false",
  description: "Whether it's checked/selected. Reflected as a property too.",
};

export const disabledProp: PropDef = {
  name: "disabled",
  type: "boolean",
  defaultValue: "false",
  description:
    "Disables clicking/keyboard toggling and removes it from the tab order.",
};

export const nameProp: PropDef = {
  name: "name",
  type: "string",
  defaultValue: "—",
  description:
    "Radios sharing a name (within the same root) form a group — only one can be checked.",
};

export const colorProp: PropDef = {
  name: "color",
  type: "string",
  defaultValue: '"currentColor"',
  description:
    "Shorthand for the --rough-stroke-color CSS custom property. See Theming above for other ways to set it.",
};

export const lineProps: PropDef[] = [
  roughnessProp,
  passesProp,
  seedProp,
  colorProp,
];
export const shapeProps: PropDef[] = [roughnessProp, seedProp, colorProp];
export const arrowProps: PropDef[] = [
  directionProp,
  roughnessProp,
  passesProp,
  seedProp,
  colorProp,
];
export const progressProps: PropDef[] = [
  valueProp,
  roughnessProp,
  { ...seedProp, defaultValue: "fixed (track stays put as value changes)" },
  colorProp,
];
export const checkboxProps: PropDef[] = [
  checkedProp,
  disabledProp,
  roughnessProp,
  seedProp,
  colorProp,
];
export const radioProps: PropDef[] = [
  nameProp,
  checkedProp,
  disabledProp,
  roughnessProp,
  seedProp,
  colorProp,
];

export const tooltipTextProp: PropDef = {
  name: "text",
  type: "string",
  defaultValue: "—",
  description: "The tooltip's content.",
};

export const tooltipPlacementProp: PropDef = {
  name: "placement",
  type: '"top" | "bottom" | "left" | "right"',
  defaultValue: '"top"',
  description:
    "Preferred side relative to the trigger. Flips to the opposite side if there's no room.",
};

export const tooltipProps: PropDef[] = [
  tooltipTextProp,
  tooltipPlacementProp,
  roughnessProp,
  { ...seedProp, defaultValue: "derived from text" },
  colorProp,
];

export const calloutTypeProp: PropDef = {
  name: "type",
  type: '"line" | "arrow" | "arrow-reverse"',
  defaultValue: '"line"',
  description:
    "The connector style linking the note to the target: a plain line, an arrow pointing at the target, or arrow-reverse pointing back at the note.",
};

export const calloutPlacementProp: PropDef = {
  name: "placement",
  type: '"top" | "bottom" | "left" | "right" | "top-left" | "top-right" | "bottom-left" | "bottom-right"',
  defaultValue: '"top"',
  description:
    "Preferred placement relative to the target. Flips (per axis, for diagonals) if there's no room.",
};

export const calloutProps: PropDef[] = [
  { ...tooltipTextProp, description: "The callout's content." },
  calloutTypeProp,
  calloutPlacementProp,
  roughnessProp,
  { ...seedProp, defaultValue: "derived from text" },
  colorProp,
];
