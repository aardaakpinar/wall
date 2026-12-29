<div align="center">
  <img width="100px" src="docs/images/logo.svg" alt="Wall logo" />
  <h1>Wall</h1>
  <p><strong>A static, modular Bento Grid portfolio powered by one YAML file</strong></p>
</div>

---

## Add Wall to your site

Add a script tag inside the `<body>`. `@latest` always points to the newest GitHub release:

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/aardaakpinar/wall@latest/src/main.js"></script>
```

To stay on one version instead, replace `@latest` with a release tag such as `@v1.1.2`.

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

## Development

Nothing to install. Serve the repository root and open `docs/`:

```bash
python3 -m http.server 8000
# http://localhost:8000/docs/
```

The preview loads Wall from jsDelivr (`@latest`), so it follows the newest GitHub release with no manual updates.

## Releases

Push a version tag and the GitHub release is created for you:

```bash
git tag v0.0.0
git push origin v0.0.0
```

## Publishing the preview

In the repository, open **Settings > Pages**, choose **Deploy from a branch**, then pick the `main` branch and the `/docs` folder.

---

## License

MIT (c) Arda
[aardaakpinar.github.io](http://aardaakpinar.github.io)

Found a bug or have a feature idea? [Open an issue](https://github.com/aardaakpinar/wall/issues) or submit a pull request.
