import { defineComponent } from "../../core/component.js";
import { cardClass } from "../../core/card.js";
import { escapeHtml } from "../../core/html.js";

//   - type: stats
//     items: [{ value: 12, label: projects }]
export default defineComponent({
	type: "stats",
	styles: new URL("./stats.css", import.meta.url).href,
	isEmpty: (card) => !card.items?.length,
	render: (card) => `
		<div class="${cardClass({ cols: 2, ...card })}">
			${card.title ? `<div class="card-header"><span class="card-title">${escapeHtml(card.title)}</span></div>` : ""}
			<dl class="stats">
				${card.items.map((i) => `<div><dt>${escapeHtml(i.label)}</dt><dd>${escapeHtml(i.value)}</dd></div>`).join("")}
			</dl>
		</div>`,
});
