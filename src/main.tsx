import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The production build already contains the page's HTML (see scripts/prerender.mjs),
// so React attaches to it instead of drawing everything again.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
