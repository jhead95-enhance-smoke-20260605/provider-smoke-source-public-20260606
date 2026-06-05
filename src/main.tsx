import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  return (
    <main className="shell">
      <section className="panel">
        <p className="eyebrow">Enhance provider smoke</p>
        <h1>Vite SPA fixture</h1>
        <p className="copy">
          This private disposable app verifies Git provider setup, command detection, preview loading, and HMR.
        </p>
        <div className="status-row">
          <span>Provider</span>
          <strong>GitHub</strong>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
