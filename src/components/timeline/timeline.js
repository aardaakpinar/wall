import { defineComponent } from "../../core/component.js";
import { cardClass } from "../../core/card.js";
import { escapeHtml } from "../../core/html.js";

//   - type: timeline
//     title: Journey
//     items: [{ date: "2026", title: First release, text: Optional. }]
export default defineComponent({
	type: "timeline",
	styles: new URL("./timeline.css", import.meta.url).href,
	isEmpty: (card) => !card.items?.length,
	render: (card) => `
		<div class="${cardClass({ cols: 2, ...card })}">
			${card.title ? `<div class="card-header"><span class="card-title">${escapeHtml(card.title)}</span></div>` : ""}
			<ol class="timeline">
				${card.items
					.map(
						(i) => `<li>
							<span class="timeline-date">${escapeHtml(i.date)}</span>
							<strong>${escapeHtml(i.title)}</strong>
							${i.text ? `<p>${escapeHtml(i.text)}</p>` : ""}
						</li>`,
					)
					.join("")}
			</ol>
		</div>`,
});
