# Cedrick Mandocdoc · resume & portfolio

**Live site:** https://cedmandocdoc.github.io/resume/

- `Resume.md`: the resume source. `./build-pdf.sh` renders it to `Resume.pdf`.
- `site/`: the portfolio site. Plain HTML, CSS, and JavaScript, with no build step.
- `og/`: the link-preview image. `./og/render.sh` regenerates `site/og.png`.

Every push to `main` deploys `site/` (plus `Resume.pdf`) to GitHub Pages through `.github/workflows/pages.yml`.

## Preview locally

```bash
cp Resume.pdf site/ && python3 -m http.server 8000 -d site
```

Then open http://localhost:8000. Psst: press <kbd>`</kbd> on the site.
