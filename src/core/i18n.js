// Fixed interface texts. `lang:` picks the set, `labels:` in config.yaml overrides single entries.
const STRINGS = {
	en: {
		minRead: "{n} min read",
		links: "Links",
		builtBefore: "Built with",
		builtAfter: "",
		closePost: "Close post",
		untitled: "Untitled Post",
		errorTitle: "Wall could not load this page",
		githubMore: "See all on GitHub",
		stars: "{n} stars",
		close: "Close",
		previous: "Previous",
		next: "Next",
		play: "Play",
		contact: "Contact",
		email: "Email",
		phone: "Phone",
		address: "Address",
		name: "Name",
		message: "Message",
		send: "Send",
	},
	tr: {
		minRead: "{n} dk okuma",
		links: "Bağlantılar",
		builtBefore: "",
		builtAfter: "ile yapıldı",
		closePost: "Yazıyı kapat",
		untitled: "Başlıksız yazı",
		errorTitle: "Wall bu sayfayı yükleyemedi",
		githubMore: "GitHub'da tümünü gör",
		stars: "{n} yıldız",
		close: "Kapat",
		previous: "Önceki",
		next: "Sonraki",
		play: "Oynat",
		contact: "İletişim",
		email: "E-posta",
		phone: "Telefon",
		address: "Adres",
		name: "Ad",
		message: "Mesaj",
		send: "Gönder",
	},
};

let current = STRINGS.en;

export function setLanguage(lang, labels) {
	const code = String(lang || "en").toLowerCase().split("-")[0];

	current = { ...(STRINGS[code] ?? STRINGS.en), ...(labels ?? {}) };
}

export function t(key, values = {}) {
	return String(current[key] ?? STRINGS.en[key] ?? key).replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");
}
