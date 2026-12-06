import type { CSSProperties, DetailedHTMLProps, HTMLAttributes } from "react";

// React's CSSProperties has no index signature for custom properties
// (`--foo`) — removed upstream so `style` stays strictly typed. Rough UI
// elements are themed entirely through `--rough-*` custom properties, so
// widen just enough to set them without a cast in these docs.
type RoughCSSProperties = CSSProperties & {
  [customProperty: `--${string}`]: string | number | undefined;
};

type RoughLineAttrs = {
  roughness?: string | number;
  passes?: string | number;
  seed?: string | number;
  color?: string;
};

type RoughShapeAttrs = {
  roughness?: string | number;
  seed?: string | number;
  color?: string;
};

type RoughArrowAttrs = {
  roughness?: string | number;
  passes?: string | number;
  seed?: string | number;
  direction?: "right" | "left" | "up" | "down";
  color?: string;
};

type RoughProgressAttrs = {
  value?: string | number;
  roughness?: string | number;
  seed?: string | number;
  color?: string;
};

type RoughCheckboxAttrs = {
  checked?: boolean | string;
  disabled?: boolean | string;
  roughness?: string | number;
  seed?: string | number;
  color?: string;
};

type RoughRadioAttrs = RoughCheckboxAttrs & {
  name?: string;
};

type RoughTooltipAttrs = {
  text?: string;
  placement?: "top" | "bottom" | "left" | "right";
  roughness?: string | number;
  seed?: string | number;
  color?: string;
};

type RoughCalloutAttrs = {
  text?: string;
  placement?:
    | "top"
    | "bottom"
    | "left"
    | "right"
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right";
  type?: "line" | "arrow" | "arrow-reverse";
  roughness?: string | number;
  seed?: string | number;
  color?: string;
};

type RoughElement<T> = Omit<
  DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>,
  "style"
> & { style?: RoughCSSProperties } & T;

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "rough-strikethrough": RoughElement<RoughLineAttrs>;
      "rough-crossed-out": RoughElement<RoughLineAttrs>;
      "rough-underline": RoughElement<RoughLineAttrs>;
      "rough-box": RoughElement<RoughShapeAttrs>;
      "rough-circle": RoughElement<RoughShapeAttrs>;
      "rough-highlight": RoughElement<RoughShapeAttrs>;
      "rough-arrow": RoughElement<RoughArrowAttrs>;
      "rough-progress": RoughElement<RoughProgressAttrs>;
      "rough-checkbox": RoughElement<RoughCheckboxAttrs>;
      "rough-radio": RoughElement<RoughRadioAttrs>;
      "rough-tooltip": RoughElement<RoughTooltipAttrs>;
      "rough-switch": RoughElement<RoughCheckboxAttrs>;
      "rough-callout": RoughElement<RoughCalloutAttrs>;
    }
  }
}

export {};
