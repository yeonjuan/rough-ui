import "@rough-ui/web-components";

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("#app not found");

app.innerHTML = `
  <div class="app">
    <header class="top">
      <h1>rough-ui playground</h1>
      <nav>
        <a href="/index.html">Index</a>
        <a href="/web-components.html" class="active">Web Components</a>
        <a href="/react.html">React</a>
      </nav>
    </header>

    <section class="case">
      <h2>1. Line wrap</h2>
      <p class="note">A narrow container forces the text to wrap to 2+ lines. Line-based decorations only know the
      box's overall width/height, not where the text actually breaks — worth checking they still land somewhere
      reasonable instead of cutting through the wrong spot.</p>
      <div class="demo">
        <div class="narrow">
          <rough-strikethrough>This text is long enough to wrap onto multiple lines</rough-strikethrough>
        </div>
        <div class="narrow">
          <rough-underline>This text is long enough to wrap onto multiple lines</rough-underline>
        </div>
        <div class="narrow">
          <rough-crossed-out>This text is long enough to wrap onto multiple lines</rough-crossed-out>
        </div>
        <div class="narrow">
          <rough-highlight>This text is long enough to wrap onto multiple lines</rough-highlight>
        </div>
        <div class="narrow">
          <rough-box>This text is long enough to wrap onto multiple lines</rough-box>
        </div>
        <div class="narrow">
          <rough-circle>This text is long enough to wrap onto multiple lines</rough-circle>
        </div>
      </div>
    </section>

    <section class="case">
      <h2>2. Empty / whitespace-only content</h2>
      <p class="note">No slotted text at all — checks for zero-size guards and whether the default (content-derived)
      seed computation chokes on an empty string.</p>
      <div class="demo">
        <rough-box></rough-box>
        <rough-circle> </rough-circle>
        <rough-highlight></rough-highlight>
        <rough-checkbox></rough-checkbox>
        <rough-switch></rough-switch>
      </div>
    </section>

    <section class="case">
      <h2>3. Long unbroken word (overflow, not wrap)</h2>
      <p class="note">No spaces to wrap at, so the container should overflow instead — different failure mode than
      case 1.</p>
      <div class="demo">
        <div class="narrow">
          <rough-strikethrough>Supercalifragilisticexpialidocious1234567890</rough-strikethrough>
        </div>
        <div class="narrow">
          <rough-box>Supercalifragilisticexpialidocious1234567890</rough-box>
        </div>
      </div>
    </section>

    <section class="case">
      <h2>4. Dynamic content swap</h2>
      <p class="note">Changing <code>textContent</code> directly (not via attribute) doesn't fire
      <code>attributeChangedCallback</code>. If the new text is the same length, the element's own box size won't
      change either — so <code>ResizeObserver</code> won't fire — meaning it may keep the <em>old</em> seed/shape
      until something forces a resize. Good case for spotting stale redraws.</p>
      <div class="demo">
        <rough-box id="swap-box">Original text</rough-box>
        <button class="control" id="swap-same-length">Same-length swap</button>
        <button class="control" id="swap-diff-length">Different-length swap</button>
      </div>
    </section>

    <section class="case">
      <h2>5. Resizable container</h2>
      <p class="note">Drag the resize handle (bottom-right corner) and confirm the rough border redraws live via
      <code>ResizeObserver</code>.</p>
      <div class="demo">
        <div class="resizable">
          <rough-box style="display: block; width: 100%; height: 100%">Drag my corner →</rough-box>
        </div>
      </div>
    </section>

    <section class="case">
      <h2>6. Nested components</h2>
      <p class="note">Rough elements wrapping other rough elements — checks that shadow-DOM sizing/slotting doesn't
      conflict when nested.</p>
      <div class="demo" style="margin-bottom: 48px">
        <rough-box>
          A box containing <rough-strikethrough>struck-through</rough-strikethrough> text
        </rough-box>
        <rough-tooltip text="Tooltip wrapping a checkbox">
          <rough-checkbox>Hover/focus me</rough-checkbox>
        </rough-tooltip>
        <rough-callout text="Callout targeting a switch" type="arrow" placement="bottom">
          <rough-switch>Target switch</rough-switch>
        </rough-callout>
      </div>
    </section>

    <section class="case">
      <h2>7. RTL</h2>
      <p class="note">Positioning math uses physical (not logical) coordinates, so placement should look the same
      regardless of text direction — confirm nothing mirrors unexpectedly.</p>
      <div class="demo" dir="rtl">
        <rough-strikethrough>متن راست به چپ</rough-strikethrough>
        <rough-box>متن راست به چپ</rough-box>
        <rough-tooltip text="تلمیح راست به چپ" placement="top">
          <button>هاور کنید</button>
        </rough-tooltip>
        <rough-arrow direction="left"></rough-arrow>
      </div>
    </section>

    <section class="case">
      <h2>8. Custom theme (dark background)</h2>
      <p class="note">Overriding <code>--rough-stroke-color</code>/<code>--rough-tooltip-bg</code>/
      <code>--rough-callout-bg</code> on a dark container.</p>
      <div class="demo theme-box">
        <rough-box>Themed box</rough-box>
        <rough-highlight>Themed highlight</rough-highlight>
        <rough-tooltip text="Themed tooltip" placement="top">
          <button>Hover me</button>
        </rough-tooltip>
      </div>
    </section>

    <section class="case">
      <h2>9. Scrolled container + viewport-edge flip</h2>
      <p class="note">The target starts off-screen within the scroll area. Scroll around and confirm the tooltip
      (hover) and callout (always-visible) reposition/flip correctly as they near the scroll container's edges and
      the real viewport's edges.</p>
      <div class="demo">
        <div class="scroll-box">
          <div class="scroll-pad">
            <rough-tooltip text="Scroll-aware tooltip" placement="top">
              <button>Hover me</button>
            </rough-tooltip>
            <rough-callout text="Scroll-aware callout" type="arrow" placement="right">
              <button>Target</button>
            </rough-callout>
          </div>
        </div>
      </div>
    </section>

    <section class="case">
      <h2>10. Disabled &amp; programmatic toggling</h2>
      <p class="note">Disabled states plus toggling <code>.checked</code> from outside (not via click) to confirm the
      property setter re-renders.</p>
      <div class="demo">
        <rough-checkbox disabled>Disabled checkbox</rough-checkbox>
        <rough-radio disabled>Disabled radio</rough-radio>
        <rough-switch disabled>Disabled switch</rough-switch>
        <rough-checkbox id="prog-checkbox">Toggle me externally</rough-checkbox>
        <button class="control" id="prog-toggle">el.checked = !el.checked</button>
      </div>
    </section>

    <section class="case">
      <h2>11. Extreme font-size</h2>
      <p class="note">Fixed-pixel-sized controls (checkbox/switch/arrow/progress) next to much larger text — checks
      whether they read as proportionally too small.</p>
      <div class="demo" style="font-size: 32px; align-items: center;">
        <rough-checkbox>Big label</rough-checkbox>
        <rough-switch>Big label</rough-switch>
        <rough-strikethrough>Big strikethrough</rough-strikethrough>
      </div>
    </section>
  </div>
`;

const swapBox = document.getElementById("swap-box");
document.getElementById("swap-same-length")?.addEventListener("click", () => {
  if (!swapBox) return;
  // Same character count as "Original text" (13), so the box itself won't resize.
  swapBox.textContent =
    swapBox.textContent === "Original text" ? "Swapped texts" : "Original text";
});
document.getElementById("swap-diff-length")?.addEventListener("click", () => {
  if (swapBox)
    swapBox.textContent =
      "A much, much longer replacement string that changes the box's size";
});

const progCheckbox = document.getElementById("prog-checkbox") as HTMLElement & {
  checked: boolean;
};
document.getElementById("prog-toggle")?.addEventListener("click", () => {
  progCheckbox.checked = !progCheckbox.checked;
});
