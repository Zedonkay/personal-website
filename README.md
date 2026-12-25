# Personal Website

Repo for [my personal website](https://ishayushikhare.com), based on [al-folio](https://github.com/alshedivat/al-folio).

## Layout

| Path              | What it is                                                     |
| ----------------- | -------------------------------------------------------------- |
| `src/`            | Jekyll site: config, gems, pages, posts, templates, assets     |
| `workers/hits/`   | Cloudflare Worker: SmallCounter log backup (D1 + R2)           |
| `docs/setup/`     | How this site is deployed (GitHub Pages, Cloudflare, branches) |
| `docs/theme/`     | al-folio install / customize / FAQ guides                      |
| `docker/`         | Local Docker environment                                       |
| `scripts/`        | Build, deploy, and citation helpers                            |
| `config/`         | Prettier, npm, pre-commit, PurgeCSS, lychee                    |
| `src/_config.yml` | Jekyll config                                                  |

## Links

- **Live site:** [ishayushikhare.com](https://ishayushikhare.com)
- **Theme:** [al-folio](https://github.com/alshedivat/al-folio)

## Setup

If you see "There isn't a GitHub Pages site here" when visiting the site, follow the setup guide:

📖 **[GitHub Pages setup](docs/setup/github-pages.md)**

Other setup docs:

- [Quick start](docs/setup/quick-start.md) — daily branch workflow
- [Deployment workflow](docs/setup/deployment.md) — branch-based deployment
- [Cloudflare DNS](docs/setup/cloudflare-dns.md) — custom domain DNS
- [Hit log](docs/setup/hits-log.md) — SmallCounter backup (D1 + R2)
- [Code scanning](docs/setup/code-scanning.md) — CodeQL

Theme documentation (al-folio):

- [Install](docs/theme/INSTALL.md)
- [Customize](docs/theme/CUSTOMIZE.md)
- [FAQ](docs/theme/FAQ.md)

## Waiting on CI

After a push, wait for the commit's workflows (and the Pages deploy they trigger) instead of sleeping a fixed time; it exits non-zero as soon as anything fails:

```bash
scripts/wait-ci          # HEAD
scripts/wait-ci <sha>
```

## Local development

```bash
docker compose -f docker/compose.yml up
```

Then open [http://localhost:8080](http://localhost:8080). Slimmer image: `docker compose -f docker/compose.slim.yml up`.

Screenshot the built site (10 pages × mobile/tablet/desktop in ~8s; prints overflow and console errors):

```bash
npm --prefix config install && npx --prefix config playwright install chromium   # once
node scripts/shots.mjs _site /tmp/shots --widths mobile,desktop --pages home,blog
```

Jekyll is always run from the repository root:

```bash
BUNDLE_GEMFILE=src/Gemfile bundle exec jekyll build --config src/_config.yml
```

Formatting and a Jekyll build run on every `git push` (husky + Cursor hook):

```bash
npm --prefix config install
npm --prefix config run format:check
npm --prefix config run build
```

Root-level files that have to stay there: `README.md`, `LICENSE`, `requirements.txt`, plus Git/GitHub/Cursor/devcontainer metadata (`.gitignore`, `.github/`, `.cursor/`, `.husky/`, `.devcontainer/`).

## Tech

- [Jekyll](https://jekyllrb.com/) static site
- [al-folio](https://github.com/alshedivat/al-folio) theme
- Deployed via GitHub Actions (see [docs/setup/deployment.md](docs/setup/deployment.md))
