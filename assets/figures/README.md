# Figure replacement guide

The live placeholders are SVGs so the page remains polished before final results are ready.

## Results

- Replace `../results/lunar-placeholder.svg` with the final Lunar comparison, or update its path in `index.html` and `script.js`.
- Replace `../results/mars-placeholder.svg` with the final Mars comparison, or update its path in `script.js`.
- Recommended aspect ratio: roughly `1.84:1` (for example, 2200 × 1200 px).

## Hero

- Replace `../hero-terrain.svg` with the final teaser/overview figure if desired.
- Recommended aspect ratio: roughly `1.58:1`.

## Additional figures

The calibration, cross-section, and Hapke-map panels are CSS placeholders in `index.html`.
Replace each `.figure-placeholder` block with an `<img>` or `<video>` element. Keep the surrounding
`<figure>` and `<figcaption>` so the responsive layout continues to work.

For photographs or raster maps, prefer WebP or optimized PNG. Add meaningful `alt` text to every
final image.
