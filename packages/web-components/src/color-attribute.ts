/**
 * `color` is sugar over `--rough-stroke-color` — most components only have
 * one meaningful color, so a plain attribute/prop is friendlier than making
 * everyone reach for a CSS custom property for the common case. The custom
 * property itself (settable from outside via CSS, same as before) still
 * wins for anything this doesn't cover — fill/background colors, or
 * ancestor-level theming.
 *
 * Only clears the property when it was this function that set it — a
 * `style` prop/attribute can set `--rough-stroke-color` independently (e.g.
 * `style={{ "--rough-stroke-color": "red" }}` with no `color` attribute at
 * all), and since this runs on every connect/attribute change regardless of
 * which attribute changed, blindly clearing the property whenever `color`
 * happens to be absent would stomp on that unrelated value.
 */
const appliedByThis = new WeakSet<HTMLElement>();

export function syncColorAttribute(host: HTMLElement): void {
  const value = host.getAttribute("color");
  if (value !== null) {
    host.style.setProperty("--rough-stroke-color", value);
    appliedByThis.add(host);
  } else if (appliedByThis.has(host)) {
    host.style.removeProperty("--rough-stroke-color");
    appliedByThis.delete(host);
  }
}
