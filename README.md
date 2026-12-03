# codex-work-plugin

A read-only **Work** page for the Codex desktop app (Linux): your trackers next to your chats.

- **Issues** from GitLab, GitHub and Linear as a list, a board (by status label) or a timeline, filtered by assignee, label, priority and milestone.
- **Merge requests** with overview, changes (diff), commits and pipeline; pipelines with their stages and jobs.
- **Views** you define per project or group, team members and board columns; saved locally.
- **Add to chat** puts an item's reference and summary in the Codex composer.
- Links open in Codex's built-in browser; Shift/Ctrl/Cmd+click opens the system browser.

View only, in three layers: the bundle carries no editing UI, the page only sends GET requests, and the runtime refuses any `glab`/`gh` call or HTTP request that writes (Linear: GraphQL queries only, no mutations). It uses your existing `glab` / `gh` login, or a token read from an environment variable you name (the token itself never reaches the page).

With [codex-insights-plugin](https://github.com/LuuKhoaHoc/codex-insights-plugin) installed too, a merge request's page lists the test cases of the Insights topic it touches as a QC checklist.

The page follows Codex's language (English and Vietnamese).

## Install

```bash
codex plugin marketplace add LuuKhoaHoc/codex-work-plugin
codex plugin add codex-work@codex-work-plugin
bash ~/.codex/plugins/cache/codex-work-plugin/codex-work/*/scripts/install.sh
```

Then restart Codex desktop. A Work button appears in the left rail.

`install.sh` sets up the **codex-panels runtime**, shared with codex-insights-plugin:

- adds `--remote-debugging-port=9230` to `~/.config/codex-flags.conf` (read by the `chatgpt` launcher), so Codex opens a DevTools port on `127.0.0.1`;
- installs a user service, `codex-panels`, that waits for Codex and injects the panels of every enabled codex-panels plugin.

Codex has no UI extension API, so the page is injected through that port; Codex's own files are not modified. Any process running as your user can drive Codex through the port while it is open: if that is not acceptable on your machine, do not install this.

Needs Python 3.11+ (standard library only) and `glab` and/or `gh` for GitLab/GitHub. Set `CODEX_CDP_PORT` before `install.sh` for another port.

## Uninstall

```bash
bash ~/.codex/plugins/cache/codex-work-plugin/codex-work/*/scripts/uninstall.sh   # --keep-port if codex-insights stays
codex plugin remove codex-work@codex-work-plugin
```

## How it works

```
runtime/launcher.py    the service: finds enabled plugins in ~/.codex/plugins/cache, waits for Codex
runtime/controller.py  connects over CDP, injects host.js and the bundles, runs read-only tracker calls
runtime/host.js        rail buttons and page layout inside Codex
dist/                  core.js/core.css (React, UI kit, tracker adapters), work.js
src/work/              the Work page (issues, reviews, page shell)
src/core/              UI kit and data helpers, shared with codex-insights-plugin
```

Both plugins carry the same runtime; when both are installed, one controller serves them and the newest runtime wins.

## Build

The bundles are prebuilt in `dist/`. To rebuild, check out [omp-desktop](https://github.com/apoc/omp-desktop) (it supplies React, Babel and the tracker adapters) and run:

```bash
OMP_SRC=/path/to/omp-desktop/src node build/build.mjs
node test/ref-url.test.mjs && node test/strip-log.test.mjs
```

## Credits

Tracker adapters, icons and i18n come from [omp-desktop](https://github.com/apoc/omp-desktop) (MIT). See [NOTICE](NOTICE) for bundled third-party code. MIT licensed.
