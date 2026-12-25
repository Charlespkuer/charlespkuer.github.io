# Eigenroam Lab
This repository hosts the static Eigenroam Lab website on GitHub Pages. No build step, external service, or tracking scripts are required.

## Local preview
Open `index.html` in a browser, or run `python -m http.server 8000` from the repository root and visit `http://localhost:8000`.

## Maintenance
- `index.html`: content, project links, and Chinese translations (`data-zh`).
- `styles.css`: layout and brand colors.
- `site.js`: language toggle with local preference.
- `assets/`: A5 modular E symbol and local font. Manrope is distributed under its accompanying OFL license.
- `.nojekyll`: publish static files directly on GitHub Pages.

Use a dedicated branch for changes and review a pull request before merging to `main`. Pages serves the configured deployment branch. Keep unpublished research, credentials, private notes, and personal data out of this public repository.
