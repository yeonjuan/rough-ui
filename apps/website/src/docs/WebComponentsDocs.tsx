import "@rough-ui/web-components";
import { useEffect, useRef, useState } from "react";
import { DocSection } from "./DocSection.js";
import { CodeBlock } from "./CodeBlock.js";
import { Preview } from "./Preview.js";
import { PropsTable } from "./PropsTable.js";
import {
  lineProps,
  shapeProps,
  arrowProps,
  progressProps,
  checkboxProps,
  radioProps,
  tooltipProps,
  calloutProps,
} from "./props-data.js";
import { DocsLayout } from "./DocsLayout.js";

/**
 * `<rough-progress>` is a raw custom element here (not the React wrapper),
 * so its `value` attribute is set imperatively via a ref rather than
 * through a JSX prop — same reasoning as `@rough-ui/react`'s wrapper.
 */
function ProgressDemo() {
  const [value, setValue] = useState(50);
  const roughRef = useRef<HTMLElement>(null);

  useEffect(() => {
    roughRef.current?.setAttribute("value", String(value));
  }, [value]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <code>{"<progress>"}</code>
          <progress value={value} max={100} />
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <code>{"<rough-progress>"}</code>
          <rough-progress ref={roughRef}></rough-progress>
        </label>
        <span>{value}%</span>
      </div>
    </div>
  );
}

export function WebComponentsDocs() {
  return (
    <DocsLayout>
      <DocSection id="getting-started" title="Getting Started">
        <p>
          Framework-agnostic custom elements, built on rough.js, with no runtime
          dependency beyond it.
        </p>
        <CodeBlock code={"npm install @rough-ui/web-components"} />
        <p>
          Import once (e.g. at your app's entry point) to register every
          element:
        </p>
        <CodeBlock code={'import "@rough-ui/web-components";'} />
        <p>
          Then use the tags directly in HTML. Each element draws its sketchy
          decoration around its slotted content and redraws itself when it
          resizes.
        </p>
      </DocSection>

      <DocSection id="theming" title="Theming">
        <p>
          Every color is a CSS custom property — <code>--rough-stroke-color</code>{" "}
          on most elements, plus <code>--rough-fill-color</code> on{" "}
          <code>&lt;rough-progress&gt;</code>, <code>--rough-tooltip-bg</code> on{" "}
          <code>&lt;rough-tooltip&gt;</code>, and <code>--rough-callout-bg</code> on{" "}
          <code>&lt;rough-callout&gt;</code>. Stroke widths work the same way (
          <code>--rough-stroke-width</code>, <code>--rough-fill-width</code>).
          Defaults are set per element, so check each component's section
          below for its exact default — stroke color defaults to{" "}
          <code>currentColor</code> everywhere except{" "}
          <code>&lt;rough-highlight&gt;</code>.
        </p>
        <p>
          For the common case of just setting the one stroke color, every
          element also has a <code>color</code> attribute — shorthand for{" "}
          <code>--rough-stroke-color</code>, nothing more:
        </p>
        <CodeBlock
          code={'<rough-box color="#2a9d8f">Teal</rough-box>'}
        />
        <p>
          Past that, these are ordinary inherited custom properties (not
          baked in via JS), so regular CSS works too. On an ancestor, to
          theme a whole subtree (and reach the colors <code>color</code>{" "}
          doesn't cover):
        </p>
        <CodeBlock
          code={`.dark-panel {
  color: #eee;
  --rough-stroke-color: #ffd166;
  --rough-tooltip-bg: #2b2b45;
}`}
        />
        <p>
          Or directly on one element, via its <code>style</code> attribute, to
          override just that instance:
        </p>
        <CodeBlock
          code={'<rough-box style="--rough-stroke-color: #e63946">Red</rough-box>'}
        />
        <p>
          And since the default is <code>currentColor</code>, just setting the
          regular <code>color</code> CSS property (inherited, no custom
          property needed) works too:
        </p>
        <Preview>
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            <rough-box style={{ color: "#2a9d8f" }}>color: teal</rough-box>
            <rough-box style={{ "--rough-stroke-color": "#e63946" }}>
              --rough-stroke-color: red
            </rough-box>
            <rough-box color="#9c27b0">color attr: purple</rough-box>
          </div>
        </Preview>
      </DocSection>

      <DocSection id="rough-strikethrough" title="<rough-strikethrough>">
        <p>
          Draws a hand-drawn strikethrough line through its slotted content.
        </p>
        <CodeBlock
          code={`<rough-strikethrough>Done</rough-strikethrough>
<rough-strikethrough roughness="3" passes="4">Wobbly, built up</rough-strikethrough>
<rough-strikethrough seed="42">Fixed seed</rough-strikethrough>`}
        />
        <Preview>
          <rough-strikethrough>Done</rough-strikethrough>
          <rough-strikethrough roughness="3" passes="4">
            Wobbly, built up
          </rough-strikethrough>
          <rough-strikethrough seed="42">Fixed seed</rough-strikethrough>
        </Preview>
        <PropsTable rows={lineProps} />
      </DocSection>

      <DocSection id="rough-crossed-out" title="<rough-crossed-out>">
        <p>
          Draws a hand-drawn "X" over its slotted content, like scribbling it
          out.
        </p>
        <CodeBlock
          code={`<rough-crossed-out>Done</rough-crossed-out>
<rough-crossed-out roughness="3" passes="4">Wobbly, built up</rough-crossed-out>
<rough-crossed-out seed="42">Fixed seed</rough-crossed-out>`}
        />
        <Preview>
          <rough-crossed-out>Done</rough-crossed-out>
          <rough-crossed-out roughness="3" passes="4">
            Wobbly, built up
          </rough-crossed-out>
          <rough-crossed-out seed="42">Fixed seed</rough-crossed-out>
        </Preview>
        <PropsTable rows={lineProps} />
      </DocSection>

      <DocSection id="rough-underline" title="<rough-underline>">
        <p>
          Draws a hand-drawn underline below its slotted content (the host
          reserves space below the text for it).
        </p>
        <CodeBlock
          code={`<rough-underline>Basic underline</rough-underline>
<rough-underline roughness="3">More wobble</rough-underline>
<rough-underline passes="4">Thicker, built up</rough-underline>`}
        />
        <Preview>
          <rough-underline>Basic underline</rough-underline>
          <rough-underline roughness="3">More wobble</rough-underline>
          <rough-underline passes="4">Thicker, built up</rough-underline>
        </Preview>
        <PropsTable rows={lineProps} />
      </DocSection>

      <DocSection id="rough-box" title="<rough-box>">
        <p>Draws a hand-drawn rectangle border around its slotted content.</p>
        <CodeBlock
          code={`<rough-box>Basic box</rough-box>
<rough-box roughness="4">roughness=4</rough-box>
<rough-box seed="7">seed=7</rough-box>`}
        />
        <Preview>
          <rough-box>Basic box</rough-box>
          <rough-box roughness="4">roughness=4</rough-box>
          <rough-box seed="7">seed=7</rough-box>
        </Preview>
        <PropsTable rows={shapeProps} />
      </DocSection>

      <DocSection id="rough-circle" title="<rough-circle>">
        <p>
          Draws a hand-drawn oval around its slotted content, like circling a
          word to call it out. The oval overshoots the content box so corners
          stay inside it.
        </p>
        <CodeBlock
          code={`<rough-circle>Basic circle</rough-circle>
<rough-circle roughness="3">roughness=3</rough-circle>
<rough-circle seed="11">seed=11</rough-circle>`}
        />
        <Preview>
          <rough-circle>Basic circle</rough-circle>
          <rough-circle roughness="3">roughness=3</rough-circle>
          <rough-circle seed="11">seed=11</rough-circle>
        </Preview>
        <PropsTable rows={shapeProps} />
      </DocSection>

      <DocSection id="rough-highlight" title="<rough-highlight>">
        <p>
          Draws a hand-drawn highlighter-style scribble behind its slotted
          content.
        </p>
        <CodeBlock
          code={`<rough-highlight>Basic highlight</rough-highlight>
<rough-highlight roughness="4">roughness=4</rough-highlight>
<rough-highlight seed="3">seed=3</rough-highlight>`}
        />
        <Preview>
          <rough-highlight>Basic highlight</rough-highlight>
          <rough-highlight roughness="4">roughness=4</rough-highlight>
          <rough-highlight seed="3">seed=3</rough-highlight>
        </Preview>
        <PropsTable rows={shapeProps} />
      </DocSection>

      <DocSection id="rough-arrow" title="<rough-arrow>">
        <p>
          Draws a hand-drawn arrow for pointing at nearby UI. Unlike the other
          elements it has no slotted content — size it with CSS{" "}
          <code>width</code>/<code>height</code> and point it with{" "}
          <code>direction</code>.
        </p>
        <CodeBlock
          code={`<rough-arrow direction="right"></rough-arrow>
<rough-arrow direction="down"></rough-arrow>
<rough-arrow direction="left"></rough-arrow>
<rough-arrow direction="up"></rough-arrow>`}
        />
        <Preview>
          <rough-arrow direction="right"></rough-arrow>
          <rough-arrow direction="down"></rough-arrow>
          <rough-arrow direction="left"></rough-arrow>
          <rough-arrow direction="up"></rough-arrow>
        </Preview>
        <PropsTable rows={arrowProps} />
      </DocSection>

      <DocSection id="rough-progress" title="<rough-progress>">
        <p>
          Draws a hand-drawn progress bar: a rough rectangle track with a
          hachure-filled bar inside it. Has no slotted content — size it with
          CSS <code>width</code>/<code>height</code>.
        </p>
        <CodeBlock
          code={`<rough-progress value="30"></rough-progress>
<rough-progress value="65"></rough-progress>
<rough-progress value="100"></rough-progress>`}
        />
        <Preview>
          <rough-progress value="30"></rough-progress>
          <rough-progress value="65"></rough-progress>
          <rough-progress value="100"></rough-progress>
        </Preview>
        <p>Drag to compare against a native HTML progress bar:</p>
        <Preview>
          <ProgressDemo />
        </Preview>
        <PropsTable rows={progressProps} />
      </DocSection>

      <DocSection id="rough-checkbox" title="<rough-checkbox>">
        <p>
          A hand-drawn checkbox — a rough box that gets a scribbled checkmark
          when checked. Behaves like a real checkbox: click or press Space to
          toggle, listen for <code>change</code>.
        </p>
        <CodeBlock
          code={`<rough-checkbox>Subscribe</rough-checkbox>
<rough-checkbox checked>Already checked</rough-checkbox>
<rough-checkbox disabled>Disabled</rough-checkbox>`}
        />
        <Preview>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <rough-checkbox>Subscribe</rough-checkbox>
            <rough-checkbox checked>Already checked</rough-checkbox>
            <rough-checkbox disabled>Disabled</rough-checkbox>
          </div>
        </Preview>
        <PropsTable rows={checkboxProps} />
      </DocSection>

      <DocSection id="rough-radio" title="<rough-radio>">
        <p>
          A hand-drawn radio button — a rough circle that gets a scribbled dot
          when selected. Radios sharing a <code>name</code> form a group;
          selecting one deselects the others.
        </p>
        <CodeBlock
          code={`<rough-radio name="size" checked>Small</rough-radio>
<rough-radio name="size">Medium</rough-radio>
<rough-radio name="size">Large</rough-radio>`}
        />
        <Preview>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <rough-radio name="wc-size-demo" checked>
              Small
            </rough-radio>
            <rough-radio name="wc-size-demo">Medium</rough-radio>
            <rough-radio name="wc-size-demo">Large</rough-radio>
          </div>
        </Preview>
        <PropsTable rows={radioProps} />
      </DocSection>

      <DocSection id="rough-tooltip" title="<rough-tooltip>">
        <p>
          Wraps a trigger (its slotted content) and shows a hand-drawn
          speech-bubble tooltip near it on hover or focus.{" "}
          <code>placement</code> is the preferred side — it flips to the
          opposite side when there isn't enough room, and the tail stays pointed
          at the trigger even if the bubble has to shift to stay on screen.
          Press Escape to dismiss.
        </p>
        <CodeBlock
          code={`<rough-tooltip text="Appears above" placement="top">Hover me</rough-tooltip>
<rough-tooltip text="Appears below" placement="bottom">Hover me</rough-tooltip>
<rough-tooltip text="Appears to the left" placement="left">Hover me</rough-tooltip>
<rough-tooltip text="Appears to the right" placement="right">Hover me</rough-tooltip>`}
        />
        <Preview>
          <div style={{ display: "flex", gap: 24, padding: "40px 0" }}>
            <rough-tooltip text="Appears above" placement="top">
              <button>Top</button>
            </rough-tooltip>
            <rough-tooltip text="Appears below" placement="bottom">
              <button>Bottom</button>
            </rough-tooltip>
            <rough-tooltip text="Appears to the left" placement="left">
              <button>Left</button>
            </rough-tooltip>
            <rough-tooltip text="Appears to the right" placement="right">
              <button>Right</button>
            </rough-tooltip>
          </div>
        </Preview>
        <PropsTable rows={tooltipProps} />
      </DocSection>

      <DocSection id="rough-switch" title="<rough-switch>">
        <p>
          A hand-drawn toggle switch — a rough track with a knob that slides to
          the other side when toggled. Behaves like a real switch: click or
          press Space to toggle, listen for <code>change</code>.
        </p>
        <CodeBlock
          code={`<rough-switch>Notifications</rough-switch>
<rough-switch checked>Already on</rough-switch>
<rough-switch disabled>Disabled</rough-switch>`}
        />
        <Preview>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <rough-switch>Notifications</rough-switch>
            <rough-switch checked>Already on</rough-switch>
            <rough-switch disabled>Disabled</rough-switch>
          </div>
        </Preview>
        <PropsTable rows={checkboxProps} />
      </DocSection>

      <DocSection id="rough-callout" title="<rough-callout>">
        <p>
          Wraps a target (its slotted content) and shows an always-visible
          hand-drawn note beside it, connected by a <code>type</code>-styled
          connector — a plain <code>line</code>, an <code>arrow</code> pointing
          at the target, or <code>arrow-reverse</code> pointing back at the
          note. <code>placement</code> also accepts diagonals (
          <code>top-left</code>, <code>top-right</code>,{" "}
          <code>bottom-left</code>, <code>bottom-right</code>). Unlike{" "}
          <code>&lt;rough-tooltip&gt;</code>, it doesn't wait for hover/focus —
          it's always shown, flipping (per axis, for diagonals) if there isn't
          enough room.
        </p>
        <CodeBlock
          code={`<rough-callout text="Plain line" type="line" placement="top">Target</rough-callout>
<rough-callout text="Points with an arrow" type="arrow" placement="bottom">Target</rough-callout>
<rough-callout text="Reversed arrow" type="arrow-reverse" placement="top">Target</rough-callout>
<rough-callout text="Diagonal placement" type="arrow" placement="top-right">Target</rough-callout>`}
        />
        <Preview>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 56,
              padding: "56px 40px 16px",
            }}
          >
            <rough-callout text="Plain line" type="line" placement="top">
              <button>Line</button>
            </rough-callout>
            <rough-callout
              text="Points with an arrow"
              type="arrow"
              placement="top"
            >
              <button>Arrow</button>
            </rough-callout>
            <rough-callout
              text="Reversed arrow"
              type="arrow-reverse"
              placement="top"
            >
              <button>Reversed</button>
            </rough-callout>
            <rough-callout
              text="Diagonal placement"
              type="arrow"
              placement="top-right"
            >
              <button>Diagonal</button>
            </rough-callout>
          </div>
        </Preview>
        <PropsTable rows={calloutProps} />
      </DocSection>
    </DocsLayout>
  );
}
