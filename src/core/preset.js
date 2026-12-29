// Ready-made looks: `theme: vivid`, or `theme: { preset: blueprint, primary: "#fff" }`.
const PRESETS = ["vivid", "blueprint"];

export function presetUrl(theme) {
	const name = typeof theme === "string" ? theme : theme?.preset;

	if (!name) return "";

	if (!PRESETS.includes(name)) {
		console.warn(`Unknown theme "${name}". Available: ${PRESETS.join(", ")}`);
		return "";
	}

	return new URL(`../themes/${name}.css`, import.meta.url).href;
}
