import { useEffect, useState } from "react";
import { WebComponentsDocs } from "./docs/WebComponentsDocs.js";
import { ReactDocs } from "./docs/ReactDocs.js";

type Tab = "web-components" | "react";

function readTabFromHash(): Tab {
  return window.location.hash === "#react" ? "react" : "web-components";
}

export function App() {
  const [tab, setTab] = useState<Tab>(readTabFromHash);

  useEffect(() => {
    const onHashChange = () => setTab(readTabFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  function selectTab(next: Tab) {
    window.location.hash = next;
    setTab(next);
  }

  return (
    <div className="app">
      <header className="site-header">
        <span className="site-title">rough-ui</span>
        <nav className="site-nav">
          <button
            type="button"
            className={tab === "web-components" ? "nav-link active" : "nav-link"}
            onClick={() => selectTab("web-components")}
          >
            Web Components
          </button>
          <button
            type="button"
            className={tab === "react" ? "nav-link active" : "nav-link"}
            onClick={() => selectTab("react")}
          >
            React
          </button>
        </nav>
      </header>
      <main className="docs">{tab === "web-components" ? <WebComponentsDocs /> : <ReactDocs />}</main>
    </div>
  );
}
