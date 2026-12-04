import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { pageFor } from "./catalog-data";
import { App, loadDocumentScreen } from "./site";
import "./site.css";

async function render() {
  const container = document.getElementById("root")!;
  const page = pageFor(window.location.pathname);
  const screen = await loadDocumentScreen(page);
  const app = <StrictMode><App page={page} screen={screen} /></StrictMode>;
  if (container.dataset.documentPath === page.path) hydrateRoot(container, app);
  else createRoot(container).render(app);
}

void render();
