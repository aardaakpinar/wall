import { defineComponent } from "../../core/component.js";
import { cardClass } from "../../core/card.js";
import { escapeAttribute, escapeHtml, safeUrl } from "../../core/html.js";
import { t } from "../../core/i18n.js";

//   - type: github
//     user: octocat        # required
//     limit: 6             # how many repositories
//     sort: stars          # stars | updated
//     repos: [a, b]        # only these, in this order
//     exclude: [c]
//     forks: true          # forks and archived repos are hidden by default
//     archived: true
//     cache: 6             # hours
const USER = /^[a-z\d](?:[a-z\d-]{0,38})$/i;
const RETRY_MS = 10 * 60 * 1000; // after a failed request, leave the API alone for a while

const read = (key) => {
	try {
		return JSON.parse(localStorage.getItem(key)) ?? {};
	} catch {
		return {};
	}
};

const write = (key, value) => {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch {
		// Storage can be full or blocked; the card still works without it.
	}
};

async function refresh(user, key, old) {
	try {
		const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, {
			headers: { Accept: "application/vnd.github+json" },
			signal: AbortSignal.timeout(4000),
		});

		if (!res.ok) throw new Error(`GitHub ${res.status}`);

		const repos = (await res.json()).map((r) => ({
			name: r.name,
			description: r.description,
			url: r.html_url,
			stars: r.stargazers_count,
			language: r.language,
			pushed: r.pushed_at,
			fork: r.fork,
			archived: r.archived,
		}));

		write(key, { time: Date.now(), repos });

		return repos;
	} catch (err) {
		console.warn("Wall: could not load GitHub repositories:", err.message);
		write(key, { ...old, failed: Date.now() });

		return old.repos ?? [];
	}
}

// A saved copy is shown at once; an old one is renewed in the background for the next visit.
function getRepos(user, hours) {
	const key = `wall:github:${user.toLowerCase()}`;
	const saved = read(key);
	const fresh = Date.now() - (saved.time ?? 0) < hours * 3600 * 1000;
	const waiting = Date.now() - (saved.failed ?? 0) < RETRY_MS;

	if (saved.repos) {
		if (!fresh && !waiting) refresh(user, key, saved);

		return saved.repos;
	}

	return waiting ? [] : refresh(user, key, saved);
}

function pick(repos, card) {
	const names = (list) => [].concat(list ?? []).map((n) => String(n).toLowerCase());
	const only = names(card.repos);
	const hidden = names(card.exclude);
	const limit = Number(card.limit) > 0 ? Math.floor(Number(card.limit)) : only.length || 6;
	const list = repos.filter((r) => {
		const name = r.name.toLowerCase();

		if (hidden.includes(name)) return false;
		if (only.length) return only.includes(name);

		return (card.forks === true || !r.fork) && (card.archived === true || !r.archived);
	});

	if (only.length) list.sort((a, b) => only.indexOf(a.name.toLowerCase()) - only.indexOf(b.name.toLowerCase()));
	else if (card.sort !== "updated") list.sort((a, b) => b.stars - a.stars);
	else list.sort((a, b) => String(b.pushed).localeCompare(String(a.pushed)));

	return list.slice(0, limit);
}

export default defineComponent({
	type: "github",
	styles: new URL("./github.css", import.meta.url).href,

	async load(card) {
		const user = String(card.user ?? "");

		if (!USER.test(user)) return [];

		const hours = Number(card.cache) > 0 ? Number(card.cache) : 6;

		return pick(await getRepos(user, hours), card);
	},

	isEmpty(card) {
		return !USER.test(String(card.user ?? ""));
	},

	render(card, ctx, repos) {
		const tile = (url, body) => `
			<div class="${cardClass({ cols: card.cols }, "project-card")}">
				<a href="${escapeAttribute(safeUrl(url))}" class="project-item-single">${body}</a>
			</div>`;

		// Nothing to list (rate limit, offline): link to the profile instead of leaving a gap.
		if (!repos.length) {
			return tile(`https://github.com/${card.user}`, `<span class="project-name">${escapeHtml(t("githubMore"))}</span>`);
		}

		return repos
			.map((r) =>
				tile(
					r.url,
					`<div class="project-header"><span class="project-name">${escapeHtml(r.name)}</span></div>
					${r.description ? `<p class="project-description">${escapeHtml(r.description)}</p>` : ""}
					<div class="repo-meta">
						${r.language ? `<span>${escapeHtml(r.language)}</span>` : ""}
						<span aria-label="${escapeAttribute(t("stars", { n: r.stars }))}">★ ${escapeHtml(r.stars)}</span>
					</div>`,
				),
			)
			.join("");
	},
});
