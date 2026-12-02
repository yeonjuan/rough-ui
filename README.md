# rough-ui

Hand-drawn, sketchy UI components for the web, built on [rough.js](https://roughjs.com/).

Every component in this library — borders, underlines, highlights, checkboxes, tooltips, and more — is drawn at
runtime with rough.js's hand-drawn rendering, so the "sketchy" look is real vector art, not a static illustration.
Shapes redraw themselves when they resize and stay deterministic across re-renders via a seed derived from their
own content (or an explicit `seed` prop), so the same input always draws the same squiggle.

## Packages

| Package                                                 | Description                                                      |
| ------------------------------------------------------- | ---------------------------------------------------------------- |
| [`@rough-ui/core`](./packages/core)                     | Framework-agnostic rendering core, wraps rough.js                |
| [`@rough-ui/web-components`](./packages/web-components) | Framework-agnostic custom elements (no dependencies beyond core) |
| [`@rough-ui/react`](./packages/react)                   | React component wrappers around the custom elements              |

## Components

- **Strikethrough** / **CrossedOut** / **Underline** / **Highlight** — hand-drawn text decorations
- **Box** / **Circle** — sketchy borders around any content
- **Arrow** — a hand-drawn arrow for pointing at nearby UI
- **Progress** — a rough rectangle track with a hachure-filled bar
- **Checkbox** / **Radio** / **Switch** — real, stateful form controls drawn by hand
- **Tooltip** — a hand-drawn speech bubble on hover/focus, with viewport-aware flipping
- **Callout** — an always-visible note connected to a target by a line/arrow connector, including diagonal placements

## Getting started

### Web Components

```sh
npm install @rough-ui/web-components
```

```ts
import "@rough-ui/web-components";
```

```html
<rough-box>Hello</rough-box> <rough-strikethrough>Done</rough-strikethrough>
```

### React

```sh
npm install @rough-ui/react
```

```tsx
import { RoughBox, RoughStrikethrough } from "@rough-ui/react";

function Example() {
  return (
    <>
      <RoughBox>Hello</RoughBox>
      <RoughStrikethrough>Done</RoughStrikethrough>
    </>
  );
}
```

## Development

This is a pnpm + Turborepo monorepo.

```sh
pnpm install
pnpm build          # build all packages
pnpm --filter website dev   # run the docs site locally, with live examples of every component
```

## License

[MIT](./LICENSE)
