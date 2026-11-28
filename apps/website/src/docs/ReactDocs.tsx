import {
  RoughStrikethrough,
  RoughCrossedOut,
  RoughUnderline,
  RoughBox,
  RoughCircle,
  RoughHighlight,
} from "@rough-ui/react";
import { DocSection } from "./DocSection.js";
import { CodeBlock } from "./CodeBlock.js";
import { Preview } from "./Preview.js";
import { PropsTable } from "./PropsTable.js";
import { lineProps, shapeProps } from "./props-data.js";
import { DocsLayout } from "./DocsLayout.js";

export function ReactDocs() {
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
    </DocsLayout>
  );
}
