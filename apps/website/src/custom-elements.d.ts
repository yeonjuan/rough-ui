import type { DetailedHTMLProps, HTMLAttributes } from "react";

type RoughLineAttrs = {
  roughness?: string | number;
  passes?: string | number;
  seed?: string | number;
};

type RoughShapeAttrs = {
  roughness?: string | number;
  seed?: string | number;
};

type RoughArrowAttrs = {
  roughness?: string | number;
  passes?: string | number;
  seed?: string | number;
  direction?: "right" | "left" | "up" | "down";
};

type RoughProgressAttrs = {
  value?: string | number;
  roughness?: string | number;
  seed?: string | number;
};

type RoughCheckboxAttrs = {
  checked?: boolean | string;
  disabled?: boolean | string;
  roughness?: string | number;
  seed?: string | number;
};

type RoughRadioAttrs = RoughCheckboxAttrs & {
  name?: string;
};

type RoughTooltipAttrs = {
  text?: string;
  placement?: "top" | "bottom" | "left" | "right";
  roughness?: string | number;
  seed?: string | number;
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
};

type RoughElement<T> = DetailedHTMLProps<
  HTMLAttributes<HTMLElement>,
  HTMLElement
> &
  T;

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
