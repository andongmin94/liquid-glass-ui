import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { pageFor } from "./catalog-data";
import { App } from "./site";
import "./site.css";

const container = document.getElementById("root")!;
const { path } = pageFor(window.location.pathname);
const app = <StrictMode><App pathname={path} /></StrictMode>;
if (container.dataset.documentPath === path) hydrateRoot(container, app);
else createRoot(container).render(app);
