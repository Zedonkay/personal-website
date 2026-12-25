# Agent notes

Jekyll (al-folio) site; see the README for the layout. These notes exist because past agent sessions lost
time to the same few things.

## Building and looking at the site

- Docker is not usable on the main workstation and the system Ruby is 3.0 (too old). Do not probe for Ruby
  managers: `source scripts/dev-env` gives a cached Ruby 3.3 + gems; `scripts/build` builds into `_site`;
  `scripts/build --serve PORT` builds, serves in the background and returns as soon as the server answers.
  No `sleep` needed after starting a server.
- Reuse the same output directory between builds. A fresh one makes jekyll-imagemagick redo ~140 WebP
  conversions (about 15s per build).
- Screenshots: `node scripts/shots.mjs _site OUT_DIR [--pages ...] [--widths ...]` takes all main pages at
  three widths in parallel (~8s). Avoid `waitUntil: "networkidle"` in ad-hoc Playwright code on this site:
  analytics beacons keep the network busy, so it costs seconds per page.

## After pushing

- `scripts/wait-ci [SHA]` polls the commit's workflows and the Pages deploy and exits the moment they finish
  or fail. Do not `sleep 200` and check: a deploy takes about 70s, and a failed one fails in under 20s.

## Where things are (do not `find /`)

- Design work in progress: branch `proposal/ground-up-redesign` (`docs/redesign/`), worktree
  `~/Documents/personal-website-polish` (branch `polish/current-design`).
- The taste-finder skill and its screenshot tooling: `~/Documents/taste-finder`.
- Built site: `_site/`; cached toolchain and serve directories: `~/.cache/personal-website/`.

## Long-running tool calls

- Any `await` on an external capture or browser step (Figma `generate_figma_design` captures, Playwright
  `browser_run_code`) must have its own timeout, e.g. `Promise.race` with a 90s timer. A closed page or a
  pending permission prompt otherwise leaves the call hanging until the 1-hour tool limit; this happened
  three times in one session (3.3 hours).
