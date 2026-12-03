# NePF Aerospace project page

A dependency-free research project page for the IEEE Aerospace submission on neural planetary
surface reconstruction. It is structured for GitHub Pages and includes deliberate placeholders for
the final title, paper/code links, figures, metrics, and citation.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Update checklist

1. In `index.html`, search for `EDIT:` and confirm the paper title, metadata, authors, and links.
2. Replace the abstract copy in the `#overview` section with the final submitted abstract.
3. Follow `assets/figures/README.md` to replace the Lunar, Mars, teaser, and supporting figures.
4. Replace the em dashes in the metrics table with the final values.
5. Update the BibTeX block and remove the “placeholder” label.
6. Change the disabled Paper and Code `<span>` elements into `<a href="...">` elements.
7. Replace the social preview SVG with a 1200 × 630 PNG before public launch.

## Publish on GitHub Pages

Push this repository to GitHub, then in **Settings → Pages** choose **Deploy from a branch**, select
`main`, and use the repository root (`/`). No build step is required.

## Structure

```text
.
├── assets/
│   ├── figures/          # Replacement notes
│   ├── results/          # Lunar and Mars placeholders
│   ├── favicon.svg
│   └── hero-terrain.svg
├── index.html
├── script.js
└── styles.css
```

## Content basis

The background and established method descriptions are based on the authors’ earlier work,
“Neural 3D Reconstruction of Planetary Surfaces from Descent-Phase Wide-Angle Imagery.” New claims,
results, and citation details should be checked against the submitted IEEE Aerospace manuscript
before the site is made public.
