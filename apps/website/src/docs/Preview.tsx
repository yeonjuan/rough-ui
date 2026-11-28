import type { ReactNode } from "react";

export interface PreviewProps {
  children: ReactNode;
}

export function Preview({ children }: PreviewProps) {
  return (
    <div className="preview">
      <span className="preview-label">Preview</span>
      <div className="preview-content">{children}</div>
    </div>
  );
}
