English | [Polski](README.pl.md)

# przestaw.github.io

Personal portfolio, project directory, and engineering tutorials for **Przemysław Stawczyk** ([https://przestaw.github.io/](https://przestaw.github.io/)). Built as a static bilingual site (English and Polish) with [Zensical](https://zensical.org/).

## Repository Structure

```text
.
├─ .github/workflows/pages.yml    # Automated GitHub Pages build & deploy
├─ mkdocs.yml                     # Zensical site & navigation configuration
├─ requirements.txt               # Pinned Zensical version
├─ content/workctl/               # Git submodule; only README EN/PL are included
├─ theme/
│  └─ zensical_przestaw/          # Git submodule: przestaw/zensical_przestaw
└─ docs/
   ├─ index.md                    # English home page
   ├─ projects/index.md           # English project & publication directory
   ├─ boost-python/               # Git submodule: przestaw/Boost-Python_tutorial
   ├─ blog/                       # Blog (EN): index.md, posts/, img/; native Zensical blog plugin
   ├─ pl/
   │  ├─ index.md                 # Polish home page
   │  ├─ projekty/index.md        # Polish project & publication directory
   │  ├─ blog/index.md            # Polish note: the blog is in English, link to /blog/
   │  └─ boost-python/index.md    # Polish Boost.Python tutorial (includes README.pl.md)
   ├─ stylesheets/blog.css        # Blog cards, link rows, figures and home-page blog strip
   └─ javascripts/portfolio-config.js # Consumer-owned portfolio navigation data
```

- `docs/` serves the default **English** version at `/`.
- `docs/pl/` serves the **Polish** version at `/pl/` without requiring an external translation plugin.

## Submodules

| Path | Repository | Purpose |
| ---- | ---------- | ------- |
| `content/yocto` | [`przestaw/yocto-tutorial`](https://github.com/przestaw/yocto-tutorial/tree/master) | Course, code and diagrams. The pages in `docs/yocto/` and `docs/pl/yocto/` link to Markdown on the tutorial's `master` branch. Update the submodule pin after publishing a revision. |
| `docs/boost-python` | [`przestaw/Boost-Python_tutorial`](https://github.com/przestaw/Boost-Python_tutorial) | English (`README.md`) and Polish (`README.pl.md`) `Boost.Python` tutorial |
| `theme/zensical_przestaw` | [`przestaw/zensical_przestaw`](https://github.com/przestaw/zensical_przestaw) | Reusable dark theme layer and opt-in portfolio surface (`theme.custom_dir`) |
| `content/workctl` | [`przestaw/cli-tools-MCP`](https://github.com/przestaw/cli-tools-MCP) | `README.md` and `README.pl.md` at `/workctl/` and `/pl/workctl/`; source code stays outside `docs/` |

The site pins each submodule to a reviewed commit. CI checks out those pins, not the latest branch heads.
After a workctl documentation release, update its gitlink and rebuild; do not copy README content into this repository.
Only the two wrapper pages include workctl Markdown. Its source, tests, configuration examples and internal plans are
not copied into the published artifact.

Clone with `--recurse-submodules`, or initialize submodules in an existing checkout:

```sh
git submodule update --init --recursive
```

## Local Preview

```sh
python -m venv .venv
# Linux / macOS:
.venv/bin/pip install -r requirements.txt
.venv/bin/zensical serve

# Windows (PowerShell):
.\.venv\Scripts\pip install -r requirements.txt
.\.venv\Scripts\zensical serve
```

Open `http://127.0.0.1:8000/` in a browser. Run a clean production build into `site/` with:

```sh
zensical build --clean
```

## Publishing

Contact goes through the linked profiles, not published email addresses or phone links.
CI checks built HTML, search data and text assets before upload. It rejects email addresses and
`mailto:`/`tel:` contact links; hiding them with CSS or JavaScript is not a privacy control.
This check does not remove information from Git history or external profiles.

`.github/workflows/pages.yml` builds and deploys the site to GitHub Pages (`https://przestaw.github.io/`) on pushes to `main`/`master` and manual `workflow_dispatch` runs:

1. Checks out the repository and submodules recursively (`submodules: recursive`).
2. Sets up Python 3.12 and installs `requirements.txt`.
3. Runs `zensical build --clean` and deploys `site/` via `actions/deploy-pages`.
