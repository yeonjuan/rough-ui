import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  RoughStrikethrough,
  RoughUnderline,
  RoughCrossedOut,
  RoughHighlight,
  RoughBox,
  RoughCircle,
  RoughArrow,
  RoughCheckbox,
  RoughRadio,
  RoughSwitch,
  RoughTooltip,
  RoughCallout,
} from "@rough-ui/react";
import "./style.css";

const SAME_LENGTH_A = "Original text"; // 13 chars
const SAME_LENGTH_B = "Swapped texts"; // 13 chars
const DIFFERENT_LENGTH =
  "A much, much longer replacement string that changes the box's size";

function App() {
  const [swapText, setSwapText] = useState(SAME_LENGTH_A);
  const [checked, setChecked] = useState(false);

  return (
    <div className="app">
      <header className="top">
        <h1>rough-ui playground</h1>
        <nav>
          <a href="/index.html">Index</a>
          <a href="/web-components.html">Web Components</a>
          <a href="/react.html" className="active">
            React
          </a>
        </nav>
      </header>

      <section className="case">
        <h2>1. Line wrap</h2>
        <p className="note">
          A narrow container forces the text to wrap to 2+ lines. Line-based
          decorations only know the box's overall width/height, not where the
          text actually breaks — worth checking they still land somewhere
          reasonable instead of cutting through the wrong spot.
        </p>
        <div className="demo">
          <div className="narrow">
            This text is long{" "}
            <RoughStrikethrough>enough to wrap onto </RoughStrikethrough>
            multiple lines
          </div>
          <div className="narrow">
            <RoughUnderline>
              This text is long enough to wrap onto multiple lines
            </RoughUnderline>
          </div>
          <div className="narrow">
            <RoughCrossedOut>
              This text is long enough to wrap onto multiple lines
            </RoughCrossedOut>
          </div>
          <div className="narrow">
            <RoughHighlight>
              This text is long enough to wrap onto multiple lines
            </RoughHighlight>
          </div>
          <div className="narrow">
            <RoughBox>
              This text is long enough to wrap onto multiple lines
            </RoughBox>
          </div>
          <div className="narrow">
            <RoughCircle>
              This text is long enough to wrap onto multiple lines
            </RoughCircle>
          </div>
        </div>
      </section>

      <section className="case">
        <h2>2. Empty / whitespace-only content</h2>
        <p className="note">
          No children at all — checks for zero-size guards and whether the
          default (content-derived) seed computation chokes on an empty string.
        </p>
        <div className="demo">
          <RoughBox />
          <RoughCircle> </RoughCircle>
          <RoughHighlight />
          <RoughCheckbox />
          <RoughSwitch />
        </div>
      </section>

      <section className="case">
        <h2>3. Long unbroken word (overflow, not wrap)</h2>
        <p className="note">
          No spaces to wrap at, so the container should overflow instead —
          different failure mode than case 1.
        </p>
        <div className="demo">
          <div className="narrow">
            <RoughStrikethrough>
              Supercalifragilisticexpialidocious1234567890
            </RoughStrikethrough>
          </div>
          <div className="narrow">
            <RoughBox>Supercalifragilisticexpialidocious1234567890</RoughBox>
          </div>
        </div>
      </section>

      <section className="case">
        <h2>4. Dynamic content swap</h2>
        <p className="note">
          Driven by React state this time (not raw DOM mutation) — same-length
          swaps shouldn't resize the box, so confirm the underlying custom
          element still redraws (or doesn't) consistently with the vanilla
          version.
        </p>
        <div className="demo">
          <RoughBox>{swapText}</RoughBox>
          <button
            className="control"
            onClick={() =>
              setSwapText((t) =>
                t === SAME_LENGTH_A ? SAME_LENGTH_B : SAME_LENGTH_A,
              )
            }
          >
            Same-length swap
          </button>
          <button
            className="control"
            onClick={() => setSwapText(DIFFERENT_LENGTH)}
          >
            Different-length swap
          </button>
        </div>
      </section>

      <section className="case">
        <h2>5. Resizable container</h2>
        <p className="note">
          Drag the resize handle (bottom-right corner) and confirm the rough
          border redraws live via <code>ResizeObserver</code>.
        </p>
        <div className="demo">
          <div className="resizable">
            <RoughBox
              style={{ display: "block", width: "100%", height: "100%" }}
            >
              Drag my corner →
            </RoughBox>
          </div>
        </div>
      </section>

      <section className="case">
        <h2>6. Nested components</h2>
        <p className="note">
          Rough components wrapping other rough components — checks that
          shadow-DOM sizing/slotting doesn't conflict when nested, same as the
          underlying custom elements.
        </p>
        <div className="demo" style={{ marginBottom: 48 }}>
          <RoughBox>
            A box containing{" "}
            <RoughStrikethrough>struck-through</RoughStrikethrough> text
          </RoughBox>
          <RoughTooltip text="Tooltip wrapping a checkbox">
            <RoughCheckbox>Hover/focus me</RoughCheckbox>
          </RoughTooltip>
          <RoughCallout
            text="Callout targeting a switch"
            type="arrow"
            placement="bottom"
          >
            <RoughSwitch>Target switch</RoughSwitch>
          </RoughCallout>
        </div>
      </section>

      <section className="case">
        <h2>7. RTL</h2>
        <p className="note">
          Positioning math uses physical (not logical) coordinates, so placement
          should look the same regardless of text direction — confirm nothing
          mirrors unexpectedly.
        </p>
        <div className="demo" dir="rtl">
          <RoughStrikethrough>متن راست به چپ</RoughStrikethrough>
          <RoughBox>متن راست به چپ</RoughBox>
          <RoughTooltip text="تلمیح راست به چپ" placement="top">
            <button>هاور کنید</button>
          </RoughTooltip>
          <RoughArrow direction="left" />
        </div>
      </section>

      <section className="case">
        <h2>8. Custom theme (dark background)</h2>
        <p className="note">
          Overriding <code>--rough-stroke-color</code>/
          <code>--rough-tooltip-bg</code>/<code>--rough-callout-bg</code> on a
          dark container (an ancestor, not the component itself — these are
          inherited CSS custom properties).
        </p>
        <div className="demo theme-box">
          <RoughBox>Themed box</RoughBox>
          <RoughHighlight>Themed highlight</RoughHighlight>
          <RoughTooltip text="Themed tooltip" placement="top">
            <button>Hover me</button>
          </RoughTooltip>
        </div>
        <p className="note">
          Per-instance, via <code>style</code> directly on the component (no
          cast needed — <code>RoughBox</code>'s <code>style</code> prop
          already accepts <code>--*</code> keys):
        </p>
        <div className="demo">
          <RoughBox style={{ "--rough-stroke-color": "#e63946" }}>
            Red via style prop
          </RoughBox>
          <RoughBox color="#2a9d8f">Teal via color prop</RoughBox>
          <RoughCheckbox color="#9c27b0">Purple checkbox</RoughCheckbox>
        </div>
      </section>

      <section className="case">
        <h2>9. Scrolled container + viewport-edge flip</h2>
        <p className="note">
          The target starts off-screen within the scroll area. Scroll around and
          confirm the tooltip (hover) and callout (always-visible)
          reposition/flip correctly as they near the scroll container's edges
          and the real viewport's edges.
        </p>
        <div className="demo">
          <div className="scroll-box">
            <div className="scroll-pad">
              <RoughTooltip text="Scroll-aware tooltip" placement="top">
                <button>Hover me</button>
              </RoughTooltip>
              <RoughCallout
                text="Scroll-aware callout"
                type="arrow"
                placement="right"
              >
                <button>Target</button>
              </RoughCallout>
            </div>
          </div>
        </div>
      </section>

      <section className="case">
        <h2>10. Disabled &amp; controlled state</h2>
        <p className="note">
          Disabled states, plus a controlled <code>checked</code> +{" "}
          <code>onChange</code> pair to confirm re-sync when the state changes
          from outside a direct click (e.g. a button).
        </p>
        <div className="demo">
          <RoughCheckbox disabled>Disabled checkbox</RoughCheckbox>
          <RoughRadio disabled>Disabled radio</RoughRadio>
          <RoughSwitch disabled>Disabled switch</RoughSwitch>
          <RoughCheckbox checked={checked} onChange={setChecked}>
            Controlled ({checked ? "on" : "off"})
          </RoughCheckbox>
          <button className="control" onClick={() => setChecked((c) => !c)}>
            Toggle from outside
          </button>
        </div>
      </section>

      <section className="case">
        <h2>11. Extreme font-size</h2>
        <p className="note">
          Fixed-pixel-sized controls (checkbox/switch/arrow/progress) next to
          much larger text — checks whether they read as proportionally too
          small.
        </p>
        <div className="demo" style={{ fontSize: 32, alignItems: "center" }}>
          <RoughCheckbox>Big label</RoughCheckbox>
          <RoughSwitch>Big label</RoughSwitch>
          <RoughStrikethrough>Big strikethrough</RoughStrikethrough>
        </div>
      </section>
    </div>
  );
}

const root = document.getElementById("app");
if (!root) throw new Error("#app not found");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
