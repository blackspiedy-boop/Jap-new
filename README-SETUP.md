# Sadhana — PWA Setup (read this before uploading to GitHub)

This folder is a **complete, ready-to-deploy PWA**. Every file in here has already
been tested together (manifest loads, service worker registers and goes active,
app works fully offline after first load). If you upload this folder exactly as-is,
it will work.

## What was wrong before

The app used to build its manifest and service worker **on the fly using
`blob:` URLs**. Browsers do not allow a service worker to be registered from a
`blob:` URL (Chrome/Firefox reject it by design, for security reasons) — so the
"install as app" / offline feature was silently failing every time, no matter
how the file was uploaded. That's not a spelling mistake you made — it was a
limitation in how the app was built. It's fixed now: everything below is a real,
static file, exactly the way GitHub Pages expects.

## Folder contents (do not rename anything)

```
index.html                 ← the app itself
manifest.json              ← the Web App Manifest (this is the one actually used)
manifest.webmanifest       ← identical copy, in case a tool/tutorial expects this name
service-worker.js          ← handles offline caching
icon-192.png                (192×192, regular icon)
icon-512.png                 (512×512, regular icon)
icon-512-maskable.png         (512×512, padded safe-zone version — required for Android adaptive icons)
apple-touch-icon.png           (180×180, for "Add to Home Screen" on iPhone/iPad)
favicon-32.png                  (small browser-tab icon)
```

All files sit in **one flat folder — no subfolders**. Every filename above is
**all lowercase, with hyphens** — no spaces, no capital letters, no
underscores. GitHub Pages is case-sensitive, so `Icon-192.png` and
`icon-192.png` are two different files to it. Keep the names exactly as they are.

## How to upload (step-by-step)

1. Create your GitHub repository (or open your existing one).
2. Upload **every file in this folder** to the root of the repo — `index.html`,
   both manifest files, `service-worker.js`, and all 5 `.png` icon files —
   as one flat set, all directly in the repo root. Do not put them inside a
   subfolder.
3. Turn on GitHub Pages for the repo (Settings → Pages → Deploy from branch →
   select your branch → root `/`).
4. Open the GitHub Pages URL GitHub gives you. It must load `index.html`
   automatically at that URL — that only happens because the file is named
   exactly `index.html`.
5. On Android Chrome, you should see an "Install app" option in the browser
   menu within a few seconds (the app also has its own "📲 Install Sadhana as
   an app" button on the Settings page once Chrome detects it's installable).
   On iPhone Safari, use Share → "Add to Home Screen" (iOS does not support
   the automatic install prompt — this is an Apple limitation, not a bug here).

## If something still doesn't show up as installable

Open the deployed site, then check in the browser's DevTools → Application tab:
- **Manifest** section should show the app name and all 3 icons with no errors.
- **Service Workers** section should show `service-worker.js` as "activated and
  is running".

If either of those shows red/error text, it almost always means a file was
renamed or placed in the wrong folder during upload — re-check against the
folder listing above, exactly as spelled.

## Updating the app later

Whenever you upload a new version of `index.html` (or change any icon), open
`service-worker.js` and bump this line:

```js
const SADHANA_CACHE_VERSION = "v1";
```

to `"v2"`, `"v3"`, etc. This tells every visitor's browser to fetch the fresh
files instead of serving an old cached copy. This is the single most common
reason a PWA appears "stuck" on an old version — don't skip it.
