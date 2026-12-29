import { defineComponent } from "../../core/component.js";
import { cardClass } from "../../core/card.js";
import { escapeAttribute, escapeHtml } from "../../core/html.js";
import { t } from "../../core/i18n.js";

//   - type: contact
//     email: you@example.com
//     phone: "+90 555 000 00 00"
//     address: Istanbul
//     action: https://formspree.io/f/ID   # optional: adds a form that posts to this service
const action = (card) => (/^https:\/\//i.test(String(card.action ?? "")) ? card.action : "");

export default defineComponent({
	type: "contact",
	styles: new URL("./contact.css", import.meta.url).href,
	isEmpty: (card) => !(card.email || card.phone || card.address || action(card)),
	render(card) {
		const row = (label, value, href) =>
			value ? `<div><dt>${escapeHtml(label)}</dt><dd>${href ? `<a href="${escapeAttribute(href)}">${escapeHtml(value)}</a>` : escapeHtml(value)}</dd></div>` : "";
		const field = (label, control) => `<label>${escapeHtml(label)}${control}</label>`;

		return `
			<div class="${cardClass({ cols: 2, ...card })}">
				<div class="card-header"><span class="card-title">${escapeHtml(card.title || t("contact"))}</span></div>
				<dl class="contact-list">
					${row(t("email"), card.email, `mailto:${card.email}`)}
					${row(t("phone"), card.phone, `tel:${String(card.phone).replace(/[^\d+]/g, "")}`)}
					${row(t("address"), card.address)}
				</dl>
				${
					action(card)
						? `<form class="contact-form" method="post" action="${escapeAttribute(action(card))}">
							${field(t("name"), '<input name="name" autocomplete="name" required>')}
							${field(t("email"), '<input name="email" type="email" autocomplete="email" required>')}
							${field(t("message"), '<textarea name="message" rows="4" required></textarea>')}
							<button>${escapeHtml(t("send"))}</button>
						</form>`
						: ""
				}
			</div>`;
	},
});
