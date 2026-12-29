import { escapeHtml } from "./html.js";
import { t } from "./i18n.js";

export function createLayout() {
  const container = document.createElement("div");
  container.className = "container";

  const grid = document.createElement("main");
  grid.className = "bento-grid";

  container.appendChild(grid);
  document.body.appendChild(container);

  return {
    container,
    grid
  };
}

export function createFooter(config) {
  if (config.footer?.enabled === false) {
    return null;
  }

  const footer = document.createElement("footer");
  footer.className = "footer";

  footer.innerHTML = `
    <p>
      ${escapeHtml(t("builtBefore"))}
      <a href="https://github.com/aardaakpinar/wall" target="_blank" rel="noopener">
        <span class="brick-mark" aria-hidden="true"></span>Wall
      </a>
      ${escapeHtml(t("builtAfter"))}
    </p>
  `;

  return footer;
}