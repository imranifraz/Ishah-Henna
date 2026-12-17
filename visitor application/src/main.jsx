import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import { loadCms } from "./content.js";
import "./styles.css";

// Load admin-panel edits (CMS) before first paint of the React app.
const fromCms = await loadCms();

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
);
// The pre-rendered HTML holds the default content; if the CMS changed it, render fresh instead of hydrating.
if (root.hasChildNodes() && !fromCms) hydrateRoot(root, app);
else createRoot(root).render(app);
