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

type RoughElement<T> = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & T;

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "rough-strikethrough": RoughElement<RoughLineAttrs>;
      "rough-crossed-out": RoughElement<RoughLineAttrs>;
      "rough-underline": RoughElement<RoughLineAttrs>;
      "rough-box": RoughElement<RoughShapeAttrs>;
      "rough-circle": RoughElement<RoughShapeAttrs>;
      "rough-highlight": RoughElement<RoughShapeAttrs>;
    }
  }
}

export {};
