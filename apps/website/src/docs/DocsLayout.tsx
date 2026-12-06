import type { MouseEvent, ReactNode } from "react";

const SECTIONS = [
  { id: "getting-started", label: "Getting Started" },
  { id: "theming", label: "Theming" },
  { id: "rough-strikethrough", label: "Strikethrough" },
  { id: "rough-crossed-out", label: "Crossed Out" },
  { id: "rough-underline", label: "Underline" },
  { id: "rough-box", label: "Box" },
  { id: "rough-circle", label: "Circle" },
  { id: "rough-highlight", label: "Highlight" },
  { id: "rough-arrow", label: "Arrow" },
  { id: "rough-progress", label: "Progress" },
  { id: "rough-checkbox", label: "Checkbox" },
  { id: "rough-radio", label: "Radio" },
  { id: "rough-tooltip", label: "Tooltip" },
  { id: "rough-switch", label: "Switch" },
  { id: "rough-callout", label: "Callout" },
];

function jumpTo(id: string, event: MouseEvent<HTMLAnchorElement>) {
  // Scroll to the section without touching location.hash, which the top-level
  // nav also uses (for the web-components/react tab) and would otherwise
  // get clobbered by these in-page anchors.
  event.preventDefault();
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="docs-layout">
      <aside className="docs-sidebar">
        <nav>
          <ul>
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(event) => jumpTo(section.id, event)}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <div className="docs-content">{children}</div>
    </div>
  );
}
