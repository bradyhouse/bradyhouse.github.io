# bradyhouse.github.io

My _in-browser_ POC (aka fiddle) collection.


## How the landing page is built

`index.html` + `assets/` at the repo root are **build output** — don't hand-edit them.
Source is `_site-src/` (Vite + Vue 3, built on [`@hetalhouse/cathode`](https://github.com/hetalhouse/cathode)):

```bash
cd _site-src
npm install
npm run build      # clears ../assets, writes ../index.html + ../assets/
npm run dev        # Vite dev server
```

- `src/content.ts` is the single source of copy and links; `src/render.ts` bakes it into static
  HTML at build time (first paint + the no-JS / no-WebGL fallback). Cathode mounts over that HTML
  as *islands* (terminal, library grid, gauges, project windows).
- The fiddle counts shown on the page are derived from `fiddles/manifest.json` at build time —
  rebuild after republishing the gallery.
- `classic/` is the previous landing page, kept as an archive (`noindex`).
- The build writes into the repo root, which also holds the archives, so it never empties it.

## Security note

Dependabot alerts are deliberately **disabled** for this repository. The `fiddles/`
tree is an archive of ~40 historical learning projects (Angular/Ember/Meteor/React/
Node, some a decade old) whose committed lockfiles trip hundreds of advisories.
Nothing here installs or runs those dependencies — the site serves static files
only — and "fixing" the archives would falsify them. Live projects (the cathode
demo) are built elsewhere and copied in as static assets.
