import { parseYaml } from "./yaml.js";

// Reads config.yaml next to the page. A page can point to another file with
// <script type="module" src="..." data-wall-config="components.yaml">.
export async function loadConfig() {
	const file = document.querySelector("script[data-wall-config]")?.dataset.wallConfig || "config.yaml";
	const res = await fetch(new URL(file, window.location.href));

	if (!res.ok) {
		throw new Error(`Could not load ${file} (${res.status})`);
	}

	const source = await res.text();

	try {
		return parseYaml(source);
	} catch (err) {
		// Show the offending line next to its number.
		const line = Number(err.message.match(/line (\d+)/)?.[1]);
		const text = line ? source.split(/\r?\n/)[line - 1] : "";

		throw new Error(text ? `${file}: ${err.message}\n${line} | ${text}` : `${file}: ${err.message}`);
	}
}
