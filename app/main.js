// Nihon in Numbers — hash router. Each section is its own view, reached by a link.
import { VIEWS } from "./views.js";

const ROUTES = {
  "": "overview", "/": "overview",
  "/population": "population", "/economy": "economy",
  "/prefectures": "prefectures", "/health": "health", "/environment": "environment",
};

const app = document.getElementById("app");

function render() {
  const path = window.location.hash.replace(/^#/, "") || "/";
  const name = ROUTES[path] ?? "overview";
  document.querySelectorAll("[data-nav]").forEach((a) =>
    a.classList.toggle("active", a.dataset.nav === name));
  app.textContent = "";
  app.appendChild(VIEWS[name]());
  document.title = `Nihon in Numbers — ${name[0].toUpperCase()}${name.slice(1)} | Japan's National Statistics`;
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
