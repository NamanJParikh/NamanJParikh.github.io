# Naman Parikh — Portfolio

A lightweight, responsive portfolio and resume site built with plain HTML, CSS, and JavaScript. There is no build step or dependency to install.

## Personalize the site

Edit `index.html`, `resume.html`, and `projects.html` to replace the bracketed prompts with your experience, projects, education, and contact details. The homepage preview automatically loads the first entry in the Resume page's Experience section, so update that entry in `resume.html` to keep both in sync. The homepage's selected projects are loaded from cards on `projects.html` with `selected` in their space-separated `data-labels` attribute; add or remove that label to choose which projects appear. Replace each `[Month Year]` project chip with its completion date. Update the example email and social links, and change the name or page descriptions if needed. Projects 01–03 link to GitHub placeholders; replace those URLs with repository links. Project 04 is an unlinked template for work without a public project URL.

The homepage portrait is `suit.JPG`; keep the capitalization in `index.html` exactly as it appears in the filename because GitHub Pages is case-sensitive. To use a different image, update the `<img>` source in `index.html`. The color palette, typography, spacing, and responsive layout are in `styles.css`.

The homepage previews use `fetch`, so serve the site over HTTP when testing locally (for example, run `python3 -m http.server` in the project folder and open `http://localhost:8000`) instead of opening `index.html` directly.

## Publish with GitHub Pages

1. Push these files to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the branch and `/ (root)` folder, then save.
4. Wait for the Pages deployment to finish; GitHub will show the published URL in the Pages settings.