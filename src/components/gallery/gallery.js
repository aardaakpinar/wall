import { defineComponent } from "../../core/component.js";
import { cardClass } from "../../core/card.js";
import { escapeAttribute, escapeHtml, safeUrl } from "../../core/html.js";
import { resolveAssetUrl } from "../../core/runtime.js";
import { t } from "../../core/i18n.js";

//   - type: gallery
//     items: [a.webp, { image: b.webp, alt: Description }]
const images = (card) =>
	[]
		.concat(card.items ?? [])
		.map((i) => (typeof i === "string" ? { image: i } : (i ?? {})))
		.map((i) => ({ src: safeUrl(resolveAssetUrl(i.image), ""), alt: i.alt ?? "" }))
		.filter((i) => i.src);

// A full-screen viewer: arrows, thumbnails, arrow keys and swipe. Esc closes it.
function show(list, start) {
	const dialog = document.createElement("dialog");
	const many = list.length > 1;
	const arrow = (dir, key, path) =>
		`<button type="button" class="lb-arrow lb-${key}" data-step="${dir}" aria-label="${escapeAttribute(t(key))}">${icon(path)}</button>`;

	dialog.className = "lightbox";
	dialog.innerHTML = `
		<header>
			<span class="lb-count" aria-live="polite"></span>
			<button type="button" class="lb-close" aria-label="${escapeAttribute(t("close"))}">${icon("M6 6l12 12M18 6L6 18")}</button>
		</header>
		<figure><img alt=""><figcaption></figcaption></figure>
		${
			many
				? `${arrow(-1, "previous", "M15 5l-7 7 7 7")}${arrow(1, "next", "M9 5l7 7-7 7")}
				<nav>${list
					.map((i, n) => `<button type="button" data-go="${n}" aria-label="${escapeAttribute(i.alt || `${n + 1}`)}"><img src="${escapeAttribute(i.src)}" alt=""></button>`)
					.join("")}</nav>`
				: ""
		}`;

	const image = dialog.querySelector("figure img");
	const caption = dialog.querySelector("figcaption");
	const count = dialog.querySelector(".lb-count");
	const thumbs = dialog.querySelectorAll("[data-go]");
	let index = 0;
	let touchX = null;

	const go = (next) => {
		index = (next + list.length) % list.length;
		image.src = list[index].src;
		image.alt = list[index].alt;
		caption.textContent = list[index].alt;
		count.textContent = many ? `${index + 1} / ${list.length}` : "";
		thumbs.forEach((thumb, n) => thumb.toggleAttribute("aria-current", n === index));
		thumbs[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
		// Restart the fade for the new picture.
		image.style.animation = "none";
		void image.offsetWidth;
		image.style.animation = "";
	};

	dialog.addEventListener("click", (e) => {
		const button = e.target.closest("button");

		if (button?.dataset.step) go(index + Number(button.dataset.step));
		else if (button?.dataset.go) go(Number(button.dataset.go));
		// The close button, or the empty area around the picture.
		else if (button || e.target.matches("dialog, figure")) dialog.close();
	});
	dialog.addEventListener("keydown", (e) => {
		if (many && e.key === "ArrowLeft") go(index - 1);
		if (many && e.key === "ArrowRight") go(index + 1);
	});
	dialog.addEventListener("touchstart", (e) => (touchX = e.touches.length === 1 ? e.touches[0].clientX : null), { passive: true });
	dialog.addEventListener("touchend", (e) => {
		const moved = touchX === null ? 0 : e.changedTouches[0].clientX - touchX;

		if (many && Math.abs(moved) > 50) go(index - Math.sign(moved));
	});

	const overflow = document.body.style.overflow;

	dialog.addEventListener("close", () => {
		document.body.style.overflow = overflow;
		dialog.remove();
	});

	document.body.appendChild(dialog);
	document.body.style.overflow = "hidden";
	dialog.showModal();
	go(start);
}

const icon = (path) =>
	`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${path}"/></svg>`;

export default defineComponent({
	type: "gallery",
	styles: new URL("./gallery.css", import.meta.url).href,
	isEmpty: (card) => !images(card).length,
	render: (card) => `
		<div class="${cardClass({ cols: 2, ...card })}">
			${card.title ? `<div class="card-header"><span class="card-title">${escapeHtml(card.title)}</span></div>` : ""}
			<div class="gallery">
				${images(card)
					.map(
						(i, n) => `<button type="button" data-index="${n}" aria-label="${escapeAttribute(i.alt || `${n + 1}`)}">
							<img src="${escapeAttribute(i.src)}" alt="" loading="lazy">
						</button>`,
					)
					.join("")}
			</div>
		</div>`,
	mount(root, card) {
		root.addEventListener("click", (e) => {
			const button = e.target.closest("[data-index]");

			if (button) show(images(card), Number(button.dataset.index));
		});
	},
});
