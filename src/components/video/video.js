import { defineComponent } from "../../core/component.js";
import { cardClass } from "../../core/card.js";
import { escapeAttribute, escapeHtml, safeUrl } from "../../core/html.js";
import { resolveAssetUrl } from "../../core/runtime.js";
import { t } from "../../core/i18n.js";

//   - type: video
//     url: https://youtu.be/VIDEO_ID   # YouTube, Vimeo, or an mp4/webm file
//     title: Demo
//     poster: cover.webp               # optional
function source(card) {
	const url = String(card.url ?? "").trim();
	const youtube = url.match(/^https?:\/\/(?:www\.|m\.)?(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/);
	const vimeo = url.match(/^https?:\/\/(?:www\.)?vimeo\.com\/(\d+)/);

	if (youtube) {
		return { embed: `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1`, poster: `https://i.ytimg.com/vi/${youtube[1]}/hqdefault.jpg` };
	}

	if (vimeo) return { embed: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1` };

	return /\.(mp4|webm|ogv)(\?|#|$)/i.test(url) ? { file: safeUrl(resolveAssetUrl(url), "") } : null;
}

export default defineComponent({
	type: "video",
	styles: new URL("./video.css", import.meta.url).href,
	isEmpty: (card) => !source(card),

	// The YouTube or Vimeo player is loaded only after the visitor presses play.
	render(card) {
		const video = source(card);
		const poster = safeUrl(resolveAssetUrl(card.poster), "") || video.poster || "";
		const image = poster ? `<img src="${escapeAttribute(poster)}" alt="" loading="lazy">` : "";
		const player = video.file
			? `<video src="${escapeAttribute(video.file)}" controls preload="metadata"${card.poster ? ` poster="${escapeAttribute(poster)}"` : ""}></video>`
			: `<button type="button" class="video-play">${image}<span>${escapeHtml(t("play"))}</span></button>`;

		return `
			<div class="${cardClass({ cols: 2, ...card }, "video-card")}">
				<div class="video-frame">${player}</div>
				${card.title ? `<p class="video-title">${escapeHtml(card.title)}</p>` : ""}
			</div>`;
	},

	mount(root, card) {
		root.querySelector(".video-play")?.addEventListener("click", (e) => {
			const frame = document.createElement("iframe");

			frame.src = source(card).embed;
			frame.title = String(card.title ?? "Video");
			frame.allow = "autoplay; fullscreen; picture-in-picture";
			frame.referrerPolicy = "strict-origin-when-cross-origin";
			e.currentTarget.replaceWith(frame);
		});
	},
});
