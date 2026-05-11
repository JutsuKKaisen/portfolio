# Nguyen Thanh Nam Portfolio

Static bilingual portfolio built from [`Context.md`](./Context.md) for GitHub Pages, with a main landing page and a dedicated TIKETIN case-detail page.

## Structure

- `index.html` - page shell and semantic structure
- `styles.css` - dark blue-slate visual system and responsive layout
- `script.js` - EN/VI content source, section rendering, language toggle, nav state, reveal behavior
- `projects/tiketin.html` - dedicated TIKETIN project detail page
- `assets/brd/tiketin-brd.html` - full BRD document for TIKETIN
- `assets/brd/diagrams/` - BRD diagram assets used by the HTML document
- `assets/profile-placeholder.svg` - portrait placeholder to replace later
- `assets/Nguyen-Thanh-Nam-CV.pdf` - CV placeholder to replace later

## Run locally

Because the site is static, you can open `index.html` directly in a browser.

If you prefer a local server:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages

1. Push these files to the repository root on GitHub.
2. In the repository settings, open `Pages`.
3. Set the source to deploy from the default branch root.
4. Save and wait for GitHub Pages to publish the static files.

No build step is required.

## Local link check

1. Open `index.html`.
2. In `Supporting Evidence`, click the `TIKETIN` card CTA `View Project Detail`.
3. Confirm the detail route opens at `projects/tiketin.html`.
4. Click `Open TIKETIN BRD`.
5. Confirm the BRD opens at `assets/brd/tiketin-brd.html`.

## Placeholder replacements

- Replace `assets/profile-placeholder.svg` with the final portrait asset when available.
- Replace `assets/Nguyen-Thanh-Nam-CV.pdf` with the final CV PDF before publishing if needed.
- No LinkedIn URL is included because the specification does not provide a verified one.
