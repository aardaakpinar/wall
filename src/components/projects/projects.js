import { defineComponent } from "../../core/component.js";
import { cardClass } from "../../core/card.js";
import { escapeAttribute, escapeHtml, safeUrl } from "../../core/html.js";

// Accepts `tags: [a, b]` as well as `tags: a, b`.
const toList = (value) => (Array.isArray(value) ? value : String(value ?? "").split(",").map((t) => t.trim()).filter(Boolean));

export default defineComponent({
	type: "projects",
	styles: new URL("./projects.css", import.meta.url).href,

	isEmpty(card) {
		return !card.items?.length;
	},

	render(card) {
		return (card.items ?? [])
			.map(
				(p) => `
			<div class="${cardClass(p, "project-card")}">
				<a href="${escapeAttribute(safeUrl(p.url || "#"))}" class="project-item-single">
					<div class="project-header"><span class="project-name">${escapeHtml(p.name)}</span></div>
					<p class="project-description justify">${escapeHtml(p.description)}</p>
					${toList(p.tags).length ? `<div class="project-tags">${toList(p.tags).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}</div>` : ""}
				</a>
			</div>`,
			)
			.join("");
	},
});
