import { createElement, forwardRef, useEffect, useRef } from "react";
import type { CSSProperties, ReactNode, Ref } from "react";

/**
 * React's own `CSSProperties` has no index signature for custom properties
 * (`--foo`) — it was removed upstream so `style` stays strictly typed. Rough
 * UI components are themed entirely through `--rough-*` custom properties
 * (see each component's docs), so this re-adds just enough of an index
 * signature to set them without a manual cast.
 */
export type RoughCSSProperties = CSSProperties & {
  [customProperty: `--${string}`]: string | number | undefined;
};

export interface RoughShapeProps {
  /** How much the line/border wobbles. */
  roughness?: number;
  /** Fixes the jitter so the same input always draws the same shape. */
  seed?: number;
  /**
   * Shorthand for the `--rough-stroke-color` CSS custom property — most
   * components only have one meaningful color. Defaults to `currentColor`.
   */
  color?: string;
  className?: string;
  style?: RoughCSSProperties;
  children?: ReactNode;
}

export interface RoughLineProps extends RoughShapeProps {
  /** Number of overlapping rough.js strokes drawn (ink build-up look). */
  passes?: number;
}

function applyAttributes(
  element: HTMLElement,
  attrs: Record<string, number | string | undefined>,
): void {
  for (const [name, value] of Object.entries(attrs)) {
    if (value === undefined) element.removeAttribute(name);
    else element.setAttribute(name, String(value));
  }
}

function setRef<T>(ref: Ref<T> | undefined, value: T | null): void {
  if (typeof ref === "function") ref(value);
  else if (ref) (ref as { current: T | null }).current = value;
}

/**
 * Wraps a `rough-*` custom element as a React component. Numeric props are
 * applied via `setAttribute` in an effect rather than passed through JSX,
 * since React's handling of attributes vs. properties on custom elements
 * (and of `className`) differs across React versions.
 */
export function createRoughComponent<P extends RoughShapeProps>(
  tagName: string,
  pickAttributes: (props: P) => Record<string, number | string | undefined>,
) {
  return forwardRef<HTMLElement, P>(
    function RoughComponent(props, forwardedRef) {
      const { className, style, children } = props;
      const elementRef = useRef<HTMLElement | null>(null);

      useEffect(() => {
        const element = elementRef.current;
        if (element) applyAttributes(element, pickAttributes(props as P));
      });

      return createElement(
        tagName,
        {
          ref: (node: HTMLElement | null) => {
            elementRef.current = node;
            setRef(forwardedRef, node);
          },
          class: className,
          style,
        } as Record<string, unknown>,
        children,
      );
    },
  );
}
