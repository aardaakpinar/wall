// Loads the latest Wall release. Sites include this file, and so does the preview.
//   <script src="https://aardaakpinar.github.io/wall/loader.js" defer></script>
// Served from localhost, it runs the engine from ../src instead.
(() => {
	const REPO = "aardaakpinar/wall";
	const FALLBACK = "1.1.2"; // updated by .github/workflows/release.yml

	const me = document.currentScript;
	const local = ["localhost", "127.0.0.1"].includes(new URL(me.src).hostname);
	const cdn = (version) => `https://cdn.jsdelivr.net/gh/${REPO}@${version}/src/main.js`;

	function load(src, onerror) {
		const script = document.createElement("script");

		script.type = "module";
		script.src = src;
		if (me.dataset.wallConfig) script.dataset.wallConfig = me.dataset.wallConfig;
		script.onerror = () => {
			script.remove();
			onerror?.();
		};
		document.head.appendChild(script);
	}

	async function latest() {
		const res = await fetch(`https://data.jsdelivr.com/v1/packages/gh/${REPO}/resolved`, { signal: AbortSignal.timeout(3000) });

		if (!res.ok) throw new Error(`HTTP ${res.status}`);

		const { version } = await res.json();

		if (!/^v?\d+\.\d+\.\d+$/.test(version)) throw new Error("No release found");

		return version.replace(/^v/, "");
	}

	if (local) {
		load(new URL("../src/main.js", me.src).href);
		return;
	}

	latest()
		.then((version) => load(cdn(version), () => load(cdn(FALLBACK))))
		.catch((err) => {
			console.warn("Wall: could not find the latest version, using", FALLBACK, err);
			load(cdn(FALLBACK));
		});
})();
