import "@rough-ui/web-components";
import { createElement, useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

interface RoughRadioElement extends HTMLElement {
  checked: boolean;
  disabled: boolean;
  name: string;
}

export interface RoughRadioProps {
  /** Radios sharing a `name` (within the same root) form a group. */
  name?: string;
  /** Controlled checked state. Omit and use `onChange` for uncontrolled use. */
  checked?: boolean;
  disabled?: boolean;
  /** How much the line/border wobbles. */
  roughness?: number;
  /** Fixes the jitter so the same input always draws the same shape. */
  seed?: number;
  onChange?: (checked: boolean) => void;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/** React wrapper around `<rough-radio>`. */
export function RoughRadio({
  name,
  checked,
  disabled,
  roughness,
  seed,
  onChange,
  className,
  style,
  children,
}: RoughRadioProps) {
  const ref = useRef<RoughRadioElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (el && checked !== undefined) el.checked = checked;
  }, [checked]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.disabled = Boolean(disabled);
    if (name === undefined) el.removeAttribute("name");
    else el.name = name;
    if (roughness === undefined) el.removeAttribute("roughness");
    else el.setAttribute("roughness", String(roughness));
    if (seed === undefined) el.removeAttribute("seed");
    else el.setAttribute("seed", String(seed));
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || !onChange) return;
    const handleChange = () => onChange(el.checked);
    el.addEventListener("change", handleChange);
    return () => el.removeEventListener("change", handleChange);
  }, [onChange]);

  return createElement(
    "rough-radio",
    { ref, class: className, style } as Record<string, unknown>,
    children,
  );
}
