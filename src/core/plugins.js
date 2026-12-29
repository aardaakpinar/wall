// `plugins: [./my-card.js]` in config.yaml adds card types without forking Wall.
// A plugin's default export is a component, a list of components, or a function
// that receives Wall's helpers and returns either. Only add files you trust: they run on your site.
import { cardClass } from "./card.js";
import { registerComponent } from "./component.js";
import { escapeAttribute, escapeHtml, safeUrl } from "./html.js";
import { t } from "./i18n.js";
import { resolveAssetUrl } from "./runtime.js";

const helpers = Object.freeze({ cardClass, escapeHtml, escapeAttribute, safeUrl, resolveAssetUrl, t });

export async function loadPlugins(list) {
	const paths = [].concat(list ?? []).filter(Boolean);
	// Downloaded together, registered in the order they are listed.
	const modules = await Promise.allSettled(
		paths.map(async (path) => {
			const url = new URL(String(path), window.location.href);

			if (!/^https?:$/.test(url.protocol)) throw new Error("Only http(s) addresses can be loaded.");

			return (await import(url.href)).default;
		}),
	);

	modules.forEach((result, i) => {
		try {
			if (result.status === "rejected") throw result.reason;

			const made = typeof result.value === "function" ? result.value(helpers) : result.value;

			[].concat(made).forEach(registerComponent);
		} catch (err) {
			console.error(`Skipped plugin "${paths[i]}":`, err);
		}
	});
}
