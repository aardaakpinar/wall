// Example plugin: `type: quote`
export default ({ cardClass, escapeHtml }) => ({
	type: "quote",
	render: (card) => `
		<figure class="${cardClass({ cols: 2, ...card })}">
			<blockquote style="font-size:1.6rem">${escapeHtml(card.text)}</blockquote>
			<figcaption>${escapeHtml(card.by)}</figcaption>
		</figure>`,
});
