// Örnek eklenti: `type: alinti`
export default ({ cardClass, escapeHtml }) => ({
	type: "alinti",
	render: (card) => `
		<figure class="${cardClass({ cols: 2, ...card })}">
			<blockquote style="font-size:1.6rem">${escapeHtml(card.text)}</blockquote>
			<figcaption>${escapeHtml(card.by)}</figcaption>
		</figure>`,
});
