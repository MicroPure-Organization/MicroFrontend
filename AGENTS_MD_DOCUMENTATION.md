<!-- 
NOTE: This file serves as the English documentation and explanation for `AGENTS.md` (which is maintained in Chinese to maximize token efficiency and context retention). Any updates or new rules added to `AGENTS.md` must also be translated and updated in this file.
-->

# Agent Programming Guidelines

## Core Principles

### Single Responsibility Principle (SRP)

* Every function, class, and module should have one clear reason to change.
* Avoid "god functions" that handle multiple concerns.
* If you describe a function with "and", it likely violates SRP.
* Prefer composition over large multi-purpose units.

### Simplicity over Cleverness

* Prefer readable code over "clever" abstractions.
* Avoid premature optimization.
* If a junior engineer can’t understand it in 30 seconds → simplify.

### Explicit Over Implicit

* Make dependencies visible.
* Avoid hidden state changes.
* Avoid "magic behavior" (implicit globals, side effects).
* Isolate I/O, network, and filesystem operations where possible.

## Architecture Rules

### Separation of Concerns

Split logic into clear layers:

* UI / interface layer
* Business logic layer
* Data / persistence layer
* Utility/helpers (pure functions)
**Agent rule:** Never mix data access with business logic unless explicitly justified.

### Feature-based Modularity

* Prefer modular files over large monoliths.
* Keep file sizes reasonable (soft rule: <300–500 lines).
* Group by feature, not by type (often better for scaling systems).
* Prefer modular monolith over microservices unless scale demands it.

## System-Specific Rules

### Ecosystem & Tooling Defaults

* **Prioritize SASS:** Use SASS (`.scss`) for styling instead of standard CSS or inline styles.
* **SASS compatibility:** The current Jekyll build uses Ruby Sass. Use `rgba(0, 0, 0, 0.15)` for transparent colors, not unsupported `rgb(0 0 0 / 15%)` syntax. Validate through the Makefile's Jekyll build.
* **Use `_projects`:** Leverage the modular project auto-registration system in the `_projects/` directory for new projects.
* **System Expansion:** Work within the existing systems and expand them if needed, rather than creating completely new parallel architectures.
* **Calendar pages:** Keep layout and modal styling out of `navigation/calendar.md`; use semantic classes and SCSS instead of utility-heavy inline markup.
* **Cross-origin APIs:** Spring endpoints consumed from `pages.opencodingsociety.com` should explicitly allow credentialed cross-origin requests.
* **Documentation:** Create detailed documentation for difficult or complex implementations as necessary.
* **Commenting:** Add comments for non-trivial logic, but keep them minimal and focused on *why* rather than *what*.
* **Ask Questions:** If system-level constraints, requirements, or patterns are unclear, pause and ask the user questions before proceeding.

### Project Workflow

* **Deployment runtime:** The Jekyll GitHub Actions build pins `ubuntu-24.04` and Ruby `4.0` to match the current Bundler 4 lockfile. Validate the runner, Ruby, and Bundler together when upgrading; do not pair Ruby 3.1 with `ubuntu-latest` (Ubuntu 26.04 has no matching prebuilt Ruby).

* Treat [Makefile](Makefile) as the single source of truth; common targets are `make`/`make serve-current`, `make dev`, `make stop`, `make convert`, and `make convert-single` (details in [README.md](README.md)).
* Order matters: stop → build projects → convert notebooks/docx → split courses → jekyll serve (follow [Makefile](Makefile)).
* Project builds must run the [SASS import generator](scripts/generate_sass_imports.py) to create `_sass/projects/_all.scss`; `build-registered-projects` owns this dependency so Jekyll can resolve `projects/all`.
* Use template-generated project Makefiles. Do not add local npm manifests, `.gitignore` files or Makefile overrides for shared browser libraries. Keep shared runtime libraries in `assets/js/vendor/` with licenses and version documentation; ordinary builds need no npm installation.

### Sources vs Generated Files

* Sources live in [notebook sources](_notebooks/) and [docx sources](_docx/); converted Markdown is written to [generated posts](_posts/) (generated, do not hand-edit).
* Course-split outputs (`*_csp.md`/`*_csa.md`/`*_csse.md`/`*_content.md`) are generated; never edit them. See [scripts/split_multi_course_files.py](scripts/split_multi_course_files.py).
* Conversion behavior is defined in [scripts/convert_notebooks.py](scripts/convert_notebooks.py) and [scripts/convert_docx.py](scripts/convert_docx.py).
* GameBuilder lesson notebooks are authored in [_projects/systems/gamebuilder/notebooks/](_projects/systems/gamebuilder/notebooks/); `_notebooks/projects/gamebuilder/` contains build copies. Project Makefiles are generated from [_projects/_template/Makefile](_projects/_template/Makefile), so persistent build/watch fixes belong in the template. Use a subshell for `cd` inside conversion loops so processing several notebooks does not change the loop's working directory.

### Project Registry & Styling

* New projects must follow [_projects/REGISTRATION.md](_projects/REGISTRATION.md); architecture reference in [_projects/ARCHITECTURE.md](_projects/ARCHITECTURE.md).
* Use SCSS-first styling; theme and styling conventions are in [README.md](README.md).

### Backend Boundary

* **MicroPure accounts:** Login, signup, profile, and the interest quiz (`_projects/systems/micropure`, pages at `/micropure/login/` etc.) need a MicroPure accounts backend. The new `mpg-api.opencodingsociety.com` server is not assumed to provide these routes; while `micropure_account_api_url` in `_config.yml` is empty, accounts are off: the pages say they are coming soon and send nothing. `micropureAccountURI` in `assets/js/api/config.js` uses only that configured value on every host and never falls back to localhost or the shared OCS service. The backend contract is in `_projects/systems/micropure/README.md` (`/api/login`, `/api/micropure/signup|profile|quiz`, service id `micropure-accounts`).
* **Site domain:** This repository (MicroPure-Organization/MicroFrontend) is served at `mpg.opencodingsociety.com` (`CNAME`; the custom domain itself is set in the repo's Settings → Pages, since `CNAME` has no effect with Actions deploys), and its general API calls go to `https://mpg-api.opencodingsociety.com` (`pythonURI` in `assets/js/api/config.js`; localhost still uses `localhost:8587`). Every link must use `relative_url` or `site.baseurl`: the "Compute and apply baseurl" step in `.github/workflows/jekyll-gh-pages.yml` gives this repository an empty `baseurl`, because the site is served at the root of the custom domain (with `/MicroFrontend` every style, script and image 404s there and pages render unstyled). `url` in `_config.yml` is `https://mpg.opencodingsociety.com`, so canonical links and the sitemap point at the domain. The MicroPure redesign home (`_projects/systems/micropure/index.md`) has permalink `/`; its sub-pages live under `/micropure/...` (avoiding the template's `/login`, `/signup`, `/profile`). The earlier SRFSC redesign and its capstone page were replaced; `/capstone/srfsc/` now forwards to `/capstone/micropure/`.
* **Site navigation:** When `micropure_navigation.header_links` is set in `_config.yml`, `_includes/themes/minima/header.html` replaces the OCS `minima.nav_pages` and Login with those MicroPure links plus a Login button (to the MicroPure login), and does not load the OCS `login.js`/`dm-notifications.js`. On pages containing `.mp-app`, `sass/main.scss` restyles the header to the company site's look (white bar, ink links, outlined Login). With `placement: header` (current) the left sidebar is only the page's "On this page" list (`mpSections.js`, built from `h2.mp-panel__title`); `sidebar`/`top` draw the full nav (`mp-nav.html`). Top-left: with an empty `logo`, the µ + MicroPure + Genomics text mark; `mpNav.js` swaps links with `data-profile-url` for the member's name. Calendar entries are in `_data/micropure/calendar.yml`, the research library in `_data/micropure/research.yml`, and the team in `_data/micropure/team.yml` (shared with `/capstone/micropure/`).
* **MicroPure page grammar:** The redesign pages use only OCS grammar (`ocs__container`, `ocs__card`, `ocs__grid--card`, `ocs__hub-card`, `ocs__calendar`, `ocs__event-list`, `ocs__table`, ...), with no plain CSS and no inline styles; all styling lives in `_projects/systems/micropure/sass/`. Brand colors appear only in `_tokens.scss`, mapped onto the OCS preference tokens (`--pref-*`, `--panel`, `--ui-border`, ...), so a saved theme still wins; the one exception is the deep-blue brand panels (home hero, page banners, hub cards), which are fixed artwork. Project Sass covers only what the grammar cannot express yet (sidebar layout, 3-column hub, 7-day month, form field layout). `tests/test_micropure_navigation.rb` enforces this. Use `ocs__grid--card` for content grids: `ocs__grid--standard` is the clickable, fixed-width grid and overflows narrow cards.
* **MicroPure SEO:** jekyll-seo-tag writes titles, descriptions, canonical links and social cards from each page's front matter (every MicroPure page needs a `title` and a 50+ character `description`; account pages set `noindex: true`). `micropure_seo.index_only_micropure` in `_config.yml` makes `_includes/head-custom.html` add `noindex` to every page outside `/`, `/micropure/...` and `/capstone/micropure/` (the leftover OCS template pages; standalone pages with their own `<head>` are not covered). Rich results come from `navigation/mp-structured-data.html` (included by `mp-footer.html`): breadcrumbs on every page, the EHP video (home, technology), people (team), papers (research) and calendar `Event` entries that have a `location`; the Organization data is `mp-organization-ld.html`. `lang` must stay `en` (`locale: en_US` is the social-card locale). Tab icons are the µ from the company logo (`images/favicon.svg`, PNGs rendered from it). `tests/test_micropure_navigation.rb` (`test_seo_baseline`) checks all of this.
* **MicroPure settings and preferences:** The settings page (`navigation/settings.md`, `mpSettings.js`, `/micropure/settings/`) changes the display name (needs the accounts service) and holds the OCS preferences panel (`navigation/mp-preferences.html`). `js/preferences.js` and `js/preferences-layout.js` are unchanged copies of Open-Coding-Society/pages `assets/js/pages/dashboard/` (commit 5755dc3), and `assets/js/user-preferences.js` is that commit's site-wide engine; update by copying again. The OCS Spring calls are stubbed, so preferences live in localStorage only; "Create with AI" is left out (it needs `/api/user/ai-theme`). Keep every element id in the panel: `preferences.js` reads them by id. The language menu is built by `mpSettings.js` from `SitePreferences.LANGUAGES` in `assets/js/user-preferences.js` (local change to the upstream copy): every Google Translate page-widget language (189). That list is also the widget's `includedLanguages`, so a code missing from it is silently ignored. Hebrew must be `iw` (the widget ignores `he`; a saved `he` is mapped to `iw`). Under a saved theme the engine forces text colors on every heading, paragraph, span and div, so `sass/_theme-bridge.scss` moves the MicroPure surfaces onto `--panel` / `--ui-bg` / `--ui-border` and keeps the deep-blue panels white-on-blue.
* **Kanban board component:** `assets/js/kanban-board.js`, `_includes/ocs_kanban_board.html`, `_includes/ocs_kanban_board_data.html`, `_data/kanban.yml` and `_sass/open-coding/elements/kanban/` are copies of Open-Coding-Society/pages (commit 13083e5). Local changes (marked "Local change (MicroFrontend)" in the code): a card lists the issue author first among its people, and a Priority field value sets `data-priority` (critical/high/medium/low), colored by the added `kanban/_priority.scss`. Keep these changes when copying upstream again. The board must be a public, organization-owned project so the page can read it without signing in.

* The backend service lives under [node_backend/README.md](node_backend/README.md) and is separate from the site build pipeline; read it before making backend changes.

## Coding Standards

### Naming Conventions

Names should:

* Explain *intent*, not implementation.
* Avoid abbreviations unless standard.
* Be consistent across the codebase.
* Example: Use `normalizeUserTransactionData()` instead of `procData2()`.

### Error Handling

* **Fail Fast:** Validate inputs early, raise errors immediately with clear messages, and don't silently ignore failures.
* **Defensive Programming:** Assume inputs are invalid or malicious, add guards for edge cases, and never trust external data sources.
* **Discipline:** Never swallow exceptions silently. Always include context in errors and use typed/custom errors where appropriate.

### Logging Rules

* Log meaningful events, not noise.
* Logs should answer: *what happened and why?*
* Avoid logging sensitive data.

## Testing Rules

### Behavior-driven Tests

* Tests should describe behavior, not implementation.
* Every critical logic path should be testable.
* Prefer unit tests for logic, integration tests for flows.

### Critical Path Coverage Required

* **Agent rule:** If code changes behavior, update or add tests.
* Ensure deterministic behavior (avoid randomness unless explicitly required, fix seeds when needed).

## Agent Behavior Rules

### Plan Before Coding

* For non-trivial tasks: write a short plan before coding.
* Break into steps before implementation.

### Minimize Diffs

* Prefer minimal diffs over refactors unless required.
* Don’t rewrite working code without reason.

### Follow Existing Patterns

* Match existing codebase style and structure.
* Don’t introduce new architecture unless necessary.
* **Verify Assumptions:** If unclear, infer cautiously and flag assumptions. Never silently guess critical requirements.

### Self-Updating and Continuous Learning

* **Update this file:** As you iterate, make mistakes, and learn new system patterns or constraints, actively update `AGENTS.md` (and its optimized counterpart) with important notes so the system improves over time.

## Anti-Patterns

### God Functions

* Avoid functions that do too many things. Stick to SRP.

### Hidden Side Effects

* Ensure predictability by keeping side effects explicit and well-documented.

### Over-engineering

* **YAGNI (You Aren’t Gonna Need It):** Don’t build features unless required now. Avoid speculative generalization.
* Optimize only after correctness is guaranteed (Profile before optimizing).
