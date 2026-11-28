import "@rough-ui/web-components";
import { DocSection } from "./DocSection.js";
import { CodeBlock } from "./CodeBlock.js";
import { Preview } from "./Preview.js";
import { PropsTable } from "./PropsTable.js";
import { lineProps, shapeProps } from "./props-data.js";
import { DocsLayout } from "./DocsLayout.js";

export function WebComponentsDocs() {
  return (
    <DocsLayout>
      <DocSection id="getting-started" title="Getting Started">
        <p>Framework-agnostic custom elements, built on rough.js, with no runtime dependency beyond it.</p>
        <CodeBlock code={"npm install @rough-ui/web-components"} />
        <p>Import once (e.g. at your app's entry point) to register every element:</p>
        <CodeBlock code={'import "@rough-ui/web-components";'} />
        <p>
          Then use the tags directly in HTML. Each element draws its sketchy decoration around its slotted content and
          redraws itself when it resizes.
        </p>
      </DocSection>

      <DocSection id="rough-strikethrough" title="<rough-strikethrough>">
        <p>Draws a hand-drawn strikethrough line through its slotted content.</p>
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
        <p>Draws a hand-drawn "X" over its slotted content, like scribbling it out.</p>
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
        <p>Draws a hand-drawn underline below its slotted content (the host reserves space below the text for it).</p>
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
          Draws a hand-drawn oval around its slotted content, like circling a word to call it out. The oval
          overshoots the content box so corners stay inside it.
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
        <p>Draws a hand-drawn highlighter-style scribble behind its slotted content.</p>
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
    </DocsLayout>
  );
}
