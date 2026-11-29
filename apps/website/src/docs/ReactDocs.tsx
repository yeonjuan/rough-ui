import { useState } from "react";
import {
  RoughStrikethrough,
  RoughCrossedOut,
  RoughUnderline,
  RoughBox,
  RoughCircle,
  RoughHighlight,
  RoughArrow,
  RoughProgress,
  RoughCheckbox,
  RoughRadio,
  RoughTooltip,
} from "@rough-ui/react";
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
} from "./props-data.js";
import { DocsLayout } from "./DocsLayout.js";

function ProgressDemo() {
  const [value, setValue] = useState(50);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <code>{"<progress>"}</code>
          <progress value={value} max={100} />
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <code>RoughProgress</code>
          <RoughProgress value={value} />
        </label>
        <span>{value}%</span>
      </div>
    </div>
  );
}

export function ReactDocs() {
  const [checked, setChecked] = useState(true);
  const [size, setSize] = useState("small");
  return (
    <DocsLayout>
      <DocSection id="getting-started" title="Getting Started">
        <p>React components wrapping the rough-ui custom elements.</p>
        <CodeBlock code={"npm install @rough-ui/react"} />
        <p>Then import and render components directly — no manual registration needed:</p>
        <CodeBlock code={'import { RoughBox } from "@rough-ui/react";'} />
      </DocSection>

      <DocSection id="rough-strikethrough" title="RoughStrikethrough">
        <p>Draws a hand-drawn strikethrough line through its children.</p>
        <CodeBlock
          code={`<RoughStrikethrough>Done</RoughStrikethrough>
<RoughStrikethrough roughness={3} passes={4}>Wobbly, built up</RoughStrikethrough>
<RoughStrikethrough seed={42}>Fixed seed</RoughStrikethrough>`}
        />
        <Preview>
          <RoughStrikethrough>Done</RoughStrikethrough>
          <RoughStrikethrough roughness={3} passes={4}>
            Wobbly, built up
          </RoughStrikethrough>
          <RoughStrikethrough seed={42}>Fixed seed</RoughStrikethrough>
        </Preview>
        <PropsTable rows={lineProps} />
      </DocSection>

      <DocSection id="rough-crossed-out" title="RoughCrossedOut">
        <p>Draws a hand-drawn "X" over its children, like scribbling it out.</p>
        <CodeBlock
          code={`<RoughCrossedOut>Done</RoughCrossedOut>
<RoughCrossedOut roughness={3} passes={4}>Wobbly, built up</RoughCrossedOut>
<RoughCrossedOut seed={42}>Fixed seed</RoughCrossedOut>`}
        />
        <Preview>
          <RoughCrossedOut>Done</RoughCrossedOut>
          <RoughCrossedOut roughness={3} passes={4}>
            Wobbly, built up
          </RoughCrossedOut>
          <RoughCrossedOut seed={42}>Fixed seed</RoughCrossedOut>
        </Preview>
        <PropsTable rows={lineProps} />
      </DocSection>

      <DocSection id="rough-underline" title="RoughUnderline">
        <p>Draws a hand-drawn underline below its children (extra space below the text is reserved automatically).</p>
        <CodeBlock
          code={`<RoughUnderline>Basic underline</RoughUnderline>
<RoughUnderline roughness={3}>More wobble</RoughUnderline>
<RoughUnderline passes={4}>Thicker, built up</RoughUnderline>`}
        />
        <Preview>
          <RoughUnderline>Basic underline</RoughUnderline>
          <RoughUnderline roughness={3}>More wobble</RoughUnderline>
          <RoughUnderline passes={4}>Thicker, built up</RoughUnderline>
        </Preview>
        <PropsTable rows={lineProps} />
      </DocSection>

      <DocSection id="rough-box" title="RoughBox">
        <p>Draws a hand-drawn rectangle border around its children.</p>
        <CodeBlock
          code={`<RoughBox>Basic box</RoughBox>
<RoughBox roughness={4}>roughness=4</RoughBox>
<RoughBox seed={7}>seed=7</RoughBox>`}
        />
        <Preview>
          <RoughBox>Basic box</RoughBox>
          <RoughBox roughness={4}>roughness=4</RoughBox>
          <RoughBox seed={7}>seed=7</RoughBox>
        </Preview>
        <PropsTable rows={shapeProps} />
      </DocSection>

      <DocSection id="rough-circle" title="RoughCircle">
        <p>
          Draws a hand-drawn oval around its children, like circling a word to call it out. The oval overshoots the
          content box so corners stay inside it.
        </p>
        <CodeBlock
          code={`<RoughCircle>Basic circle</RoughCircle>
<RoughCircle roughness={3}>roughness=3</RoughCircle>
<RoughCircle seed={11}>seed=11</RoughCircle>`}
        />
        <Preview>
          <RoughCircle>Basic circle</RoughCircle>
          <RoughCircle roughness={3}>roughness=3</RoughCircle>
          <RoughCircle seed={11}>seed=11</RoughCircle>
        </Preview>
        <PropsTable rows={shapeProps} />
      </DocSection>

      <DocSection id="rough-highlight" title="RoughHighlight">
        <p>Draws a hand-drawn highlighter-style scribble behind its children.</p>
        <CodeBlock
          code={`<RoughHighlight>Basic highlight</RoughHighlight>
<RoughHighlight roughness={4}>roughness=4</RoughHighlight>
<RoughHighlight seed={3}>seed=3</RoughHighlight>`}
        />
        <Preview>
          <RoughHighlight>Basic highlight</RoughHighlight>
          <RoughHighlight roughness={4}>roughness=4</RoughHighlight>
          <RoughHighlight seed={3}>seed=3</RoughHighlight>
        </Preview>
        <PropsTable rows={shapeProps} />
      </DocSection>

      <DocSection id="rough-arrow" title="RoughArrow">
        <p>
          Draws a hand-drawn arrow for pointing at nearby UI. Unlike the other components it takes no children — size
          it with <code>className</code>/<code>style</code> and point it with <code>direction</code>.
        </p>
        <CodeBlock
          code={`<RoughArrow direction="right" />
<RoughArrow direction="down" />
<RoughArrow direction="left" />
<RoughArrow direction="up" />`}
        />
        <Preview>
          <RoughArrow direction="right" />
          <RoughArrow direction="down" />
          <RoughArrow direction="left" />
          <RoughArrow direction="up" />
        </Preview>
        <PropsTable rows={arrowProps} />
      </DocSection>

      <DocSection id="rough-progress" title="RoughProgress">
        <p>
          Draws a hand-drawn progress bar: a rough rectangle track with a hachure-filled bar inside it. Takes no
          children — size it with <code>className</code>/<code>style</code>.
        </p>
        <CodeBlock
          code={`<RoughProgress value={30} />
<RoughProgress value={65} />
<RoughProgress value={100} />`}
        />
        <Preview>
          <RoughProgress value={30} />
          <RoughProgress value={65} />
          <RoughProgress value={100} />
        </Preview>
        <p>Drag to compare against a native HTML progress bar:</p>
        <Preview>
          <ProgressDemo />
        </Preview>
        <PropsTable rows={progressProps} />
      </DocSection>

      <DocSection id="rough-checkbox" title="RoughCheckbox">
        <p>
          A hand-drawn checkbox — a rough box that gets a scribbled checkmark when checked. Pass <code>checked</code>{" "}
          + <code>onChange</code> to control it, or leave <code>checked</code> unset for an uncontrolled checkbox.
        </p>
        <CodeBlock
          code={`const [checked, setChecked] = useState(true);

<RoughCheckbox checked={checked} onChange={setChecked}>
  Subscribe
</RoughCheckbox>
<RoughCheckbox disabled>Disabled</RoughCheckbox>`}
        />
        <Preview>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <RoughCheckbox checked={checked} onChange={setChecked}>
              Subscribe ({checked ? "on" : "off"})
            </RoughCheckbox>
            <RoughCheckbox disabled>Disabled</RoughCheckbox>
          </div>
        </Preview>
        <PropsTable rows={checkboxProps} />
      </DocSection>

      <DocSection id="rough-radio" title="RoughRadio">
        <p>
          A hand-drawn radio button — a rough circle that gets a scribbled dot when selected. Radios sharing a{" "}
          <code>name</code> form a group; selecting one deselects the others.
        </p>
        <CodeBlock
          code={`const [size, setSize] = useState("small");

{["small", "medium", "large"].map((option) => (
  <RoughRadio
    key={option}
    name="size"
    checked={size === option}
    onChange={() => setSize(option)}
  >
    {option}
  </RoughRadio>
))}`}
        />
        <Preview>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {["small", "medium", "large"].map((option) => (
              <RoughRadio key={option} name="react-size-demo" checked={size === option} onChange={() => setSize(option)}>
                {option}
              </RoughRadio>
            ))}
          </div>
        </Preview>
        <PropsTable rows={radioProps} />
      </DocSection>

      <DocSection id="rough-tooltip" title="RoughTooltip">
        <p>
          Wraps a trigger (its children) and shows a hand-drawn speech-bubble tooltip near it on hover or focus.{" "}
          <code>side</code> is the preferred placement — it flips to the opposite side when there isn't enough room,
          and the tail stays pointed at the trigger even if the bubble has to shift to stay on screen. Press Escape
          to dismiss.
        </p>
        <CodeBlock
          code={`<RoughTooltip text="Appears above" side="top">
  <button>Top</button>
</RoughTooltip>
<RoughTooltip text="Appears below" side="bottom">
  <button>Bottom</button>
</RoughTooltip>`}
        />
        <Preview>
          <div style={{ display: "flex", gap: 24, padding: "40px 0" }}>
            <RoughTooltip text="Appears above" side="top">
              <button>Top</button>
            </RoughTooltip>
            <RoughTooltip text="Appears below" side="bottom">
              <button>Bottom</button>
            </RoughTooltip>
            <RoughTooltip text="Appears to the left" side="left">
              <button>Left</button>
            </RoughTooltip>
            <RoughTooltip text="Appears to the right" side="right">
              <button>Right</button>
            </RoughTooltip>
          </div>
        </Preview>
        <PropsTable rows={tooltipProps} />
      </DocSection>
    </DocsLayout>
  );
}
