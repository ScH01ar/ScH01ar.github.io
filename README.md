# ROOK1EY

Astro source for the personal site at <https://sch01ar.github.io>.

GitHub Pages publishes the **root of `main`** (legacy Pages, folder `/`). This `astro` branch is the source. `main` stays a static build so Pages can serve it without a settings change.

Node.js >= 22.23.4.

## Build

```bash
npm install
npm run build
```

The static site is written to `dist/`. Preview it with `npm run dev` or `npm run preview`.

`public/.nojekyll` is copied into `dist/`. Pages on this repo still runs Jekyll, and Jekyll does not publish a directory named `_astro`. That empty file turns Jekyll off so the self-hosted CSS, fonts, and scripts are served.

## Refresh main

Merging the static tree into `main` is what updates the live site. Leave Pages on **Deploy from a branch → main → / (root)**.

```bash
npm run build
cp -a dist /tmp/rook1ey-dist
git fetch origin main
git checkout -b refresh-site origin/main
git rm -rf .
cp -a /tmp/rook1ey-dist/. .
git add -A
git status   # root should be the static site, including .nojekyll
git commit -m "Refresh static site"
git push -u origin refresh-site
```

Open a pull request from that branch into `main`. Copy only the build output (including the `.nojekyll` dotfile). Source files such as `src/` and `package.json` stay on `astro`.

There is no custom domain. Do not add a `CNAME`.

Old Hexo post URLs under `/2022`, `/2023`, and `/2024` are HTML redirect pages (meta refresh, canonical, and a link) to `/notes/<slug>`. They are part of the static build. The old homepage, `/archives`, tag pages, and the Fluid theme are not.

## Notes

Add Markdown files under `src/content/notes/`. With no notes, the Notes link stays off the nav and the homepage. Notes brought over from the old Hexo site live in that collection; `src/data/legacy-redirects.json` is the old path for each one.
