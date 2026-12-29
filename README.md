<div align="center">
  <img width="100px" src="docs/images/logo.svg" alt="Wall logo" />
  <h1>Wall</h1>
  <p><strong>A static, modular Bento Grid portfolio powered by one YAML file</strong></p>
</div>

---

## Add Wall to your site

No installation, no build process. Add a script tag inside the <body>:

```html
<script src="https://aardaakpinar.github.io/wall/loader.js" defer></script>
```

It always loads the latest release. To stay on one version instead:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/aardaakpinar/wall@[VERSION]/src/main.js"></script>
```

Then add a `config.yaml` next to it and upload both files to any static host (GitHub Pages, Netlify, Vercel).

```yaml
profile:
    name: Your Name
    title: What you do
    description: One or two sentences about you.

main:
    - type: hero
    - type: links
      items:
          - name: GitHub
            icon: bxl bx-github
            url: https://github.com/you
```

Relative image paths in `config.yaml` load from your own site.

---

## Language and post links

`lang: tr` shows the interface texts in Turkish (`en` is the default). Single texts can be replaced:

```yaml
lang: tr
labels:
    links: Uğrayın
```

Every blog post has its own address, such as `https://your.site/#yazi/get-started`.

If `config.yaml` cannot be read, the page shows the error and the line that caused it.

---

## GitHub repositories

```yaml
main:
    - type: github
      user: your-name
      limit: 6
      sort: stars # or updated
```

Also: `repos` (only these, in this order), `exclude`, `forks: true`, `archived: true`, `cache` (hours, default 6).

GitHub allows 60 anonymous requests per hour per visitor address, so the list is saved in the visitor's browser. An old list is shown while a new one loads in the background. Only the 100 most recently pushed repositories are considered.

---

## More card types

| `type` | Fields |
|---|---|
| `timeline` | `items: [{ date, title, text }]` |
| `stats` | `items: [{ value, label }]` |
| `gallery` | `items: [a.webp, { image, alt }]` |
| `video` | `url` (YouTube, Vimeo, mp4, webm), `title`, `poster` |
| `contact` | `email`, `phone`, `address`, `action` (https form service) |

## Your own cards

```yaml
plugins: [./my-card.js]
main:
    - type: quote
      text: Hello
```

```js
// my-card.js
export default ({ cardClass, escapeHtml }) => ({
    type: "quote",
    render: (card) => `<div class="${cardClass(card)}">${escapeHtml(card.text)}</div>`,
});
```

`render` must escape everything it prints. Plugins run on your site, so only add code you trust. See `examples/kartlar/`.

---

## Development

Nothing to install. Serve the repository root and open `docs/`:

```bash
python3 -m http.server 8000
# http://localhost:8000/docs/
# http://localhost:8000/docs/components.html
```

On localhost the preview runs the code in `src/`. On GitHub Pages it loads Wall from the CDN, the same way your visitors do.

## Releases

Push a version tag and the GitHub release is created for you:

```bash
git tag v1.1.3
git push origin v1.1.3
```

## Publishing the preview

In the repository, open **Settings > Pages**, choose **Deploy from a branch**, then pick the `main` branch and the `/docs` folder.

---

## License

MIT (c) Arda
[aardaakpinar.github.io](http://aardaakpinar.github.io)

Found a bug or have a feature idea? [Open an issue](https://github.com/aardaakpinar/wall/issues) or submit a pull request.
