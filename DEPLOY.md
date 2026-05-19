# Deploying to GitHub Pages

Two static prototypes ship as a single concept hub:

- `/` — landing page
- `/walkthrough/` — app design (membership walkthrough)
- `/architecture/` — cloud & AI architecture

The deployable artifact lives in [`docs/`](docs/) at the repo root. GitHub Pages serves it directly — no build step.

## One-time setup

1. Create a GitHub repo and push this project to its `main` branch.
   ```sh
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<YOU>/<REPO>.git
   git push -u origin main
   ```

2. In the repo on GitHub: **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`
   - **Folder:** `/docs`
   - Save.

3. Wait ~30 s. The site goes live at:
   ```
   https://<YOU>.github.io/<REPO>/
   ```

That's it. Every push to `main` that touches `docs/` re-deploys.

## Refreshing `docs/` after editing a prototype

The canonical sources for each app live outside `docs/`:

| Canonical source                                          | Deployed copy            |
|-----------------------------------------------------------|--------------------------|
| `design/prototypes/membership-walkthrough/`               | `docs/walkthrough/`      |
| `architecture/prototypes/cloud-architecture/`             | `docs/architecture/`     |

After editing a prototype, re-sync the deploy folder:

```sh
# from repo root
rm -rf docs/walkthrough docs/architecture
mkdir -p docs/walkthrough docs/architecture
cp -R design/prototypes/membership-walkthrough/. docs/walkthrough/
cp -R architecture/prototypes/cloud-architecture/. docs/architecture/

git add docs
git commit -m "Refresh deployed concepts"
git push
```

The landing page at [`docs/index.html`](docs/index.html) is hand-written — only re-edit it directly.

## Local preview that matches the deploy

```sh
python3 -m http.server 8080 --directory docs
# open http://localhost:8080/
```

This serves the exact structure GitHub Pages will serve, so cross-links between the two apps work just like production.

## Notes

- **No build step.** Both apps load React, Tailwind, and Babel-standalone from CDNs. First paint takes a couple seconds while Babel compiles the JSX in the browser — acceptable for a prototype; if performance becomes a concern, swap Babel-standalone for a one-shot esbuild/Vite pre-compile.
- **Cross-link between apps.** `architecture.jsx` resolves the "back to walkthrough" link at runtime: under `/prototypes/` paths it uses the dev project-root layout; otherwise it uses the deployed sibling `../walkthrough/`. Works in both contexts without duplication.
- **What's deployed vs not.** Only `docs/` is served. The rest of the repo (`specs.md`, planning READMEs, the canonical source prototypes, etc.) stays private to anyone with the GitHub repo URL — Pages serves only what's in the folder you point it at.
