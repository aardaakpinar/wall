// The reading panel that opens beside the grid.
import { escapeAttribute, escapeHtml, sanitizeHtml } from "../../core/html.js";
import { t } from "../../core/i18n.js";
import { markdownToHtml } from "../../core/markdown.js";
import { readingTime } from "./post.js";

const PREFIX = "#yazi/";
const posts = new Map(); // slug -> { post, trigger }
let opener = null;
let listening = false;

// Each post gets a short address; the full path is used if two share a file name.
export function registerPost(post, trigger) {
	const short = post.url.split("/").pop();
	const slug = posts.has(short) && posts.get(short).post.url !== post.url ? post.url : short;

	post.slug = slug;
	posts.set(slug, { post, trigger });

	if (!listening) {
		window.addEventListener("popstate", syncWithAddress);
		listening = true;
	}
}

// Opens or closes the panel to match the address bar (first load, back, forward).
export function syncWithAddress() {
	let slug = "";

	try {
		if (location.hash.startsWith(PREFIX)) slug = decodeURIComponent(location.hash.slice(PREFIX.length));
	} catch {
		// A malformed address opens nothing.
	}

	const entry = posts.get(slug);

	if (entry) showPanel(entry.post, entry.trigger);
	else removePanel();
}

export function openPost(post, trigger) {
	history.pushState({ wallPost: true }, "", PREFIX + encodeURIComponent(post.slug));
	showPanel(post, trigger);
}

export function closePost() {
	const pushed = history.state?.wallPost;

	removePanel();

	// Opened by a click: go back. Opened from a shared link: just clear the address.
	if (pushed) history.back();
	else history.replaceState(null, "", location.pathname + location.search);
}

function removePanel() {
	const panel = document.getElementById("blog-modal");

	if (!panel) {
		return;
	}

	panel.remove();
	document.body.style.overflow = "";
	document.removeEventListener("keydown", onKey);
	opener?.focus?.();
}

function onKey(e) {
	if (e.key === "Escape") {
		closePost();
		return;
	}

	if (e.key !== "Tab") {
		return;
	}

	const items = document.querySelectorAll("#blog-modal button, #blog-modal a[href]");
	const first = items[0];
	const last = items[items.length - 1];

	if (e.shiftKey && document.activeElement === first) {
		e.preventDefault();
		last.focus();
	} else if (!e.shiftKey && document.activeElement === last) {
		e.preventDefault();
		first.focus();
	}
}

function showPanel(post, trigger) {
	removePanel();
	opener = trigger ?? document.activeElement;

	const body = sanitizeHtml(markdownToHtml(post.content));
	const hasHeading = /^\s*#\s/.test(post.content);
	const panel = document.createElement("div");

	panel.id = "blog-modal";
	panel.innerHTML = `
		<div class="blog-modal-overlay">
			<article class="blog-modal-content" role="dialog" aria-modal="true" aria-label="${escapeAttribute(post.title)}">
				<header class="blog-modal-head">
					<span class="blog-post-meta">
						${post.date ? `<span>${escapeHtml(post.date)}</span>` : ""}
						<span>${readingTime(post.content)}</span>
					</span>
					<button class="blog-modal-close" aria-label="${escapeAttribute(t("closePost"))}">&times;</button>
				</header>
				<div class="blog-modal-body justify">
					${hasHeading ? "" : `<h1>${escapeHtml(post.title)}</h1>`}
					${body}
				</div>
			</article>
		</div>
	`;

	panel.querySelector(".blog-modal-overlay").addEventListener("click", (e) => {
		if (e.target === e.currentTarget) closePost();
	});
	panel.querySelector(".blog-modal-close").addEventListener("click", closePost);

	document.body.appendChild(panel);
	document.body.style.overflow = "hidden";
	document.addEventListener("keydown", onKey);
	panel.querySelector(".blog-modal-close").focus();
}
