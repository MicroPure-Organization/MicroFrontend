# MicroPure Genomics redesign

A student capstone redesign of [micropuregenomics.com](https://micropuregenomics.com/), served at
the site root (`/`) with sub-pages under `/micropure/`. It replaced the earlier SRFSC redesign and
keeps its structure: a home hub that branches to every page, the site top bar, an "On this page"
sidebar, a calendar, and member login.

| Page | URL | Source |
| --- | --- | --- |
| Home hub | `/` | `index.md` |
| Technology | `/micropure/technology/` | `navigation/technology.md` |
| Research | `/micropure/research/` | `navigation/research.md`, data in `_data/micropure/research.yml` |
| Calendar | `/micropure/calendar/` | `navigation/calendar.md`, data in `_data/micropure/calendar.yml` |
| About | `/micropure/about/` | `navigation/about.md` |
| Team | `/micropure/team/` | `navigation/team.md`, data in `_data/micropure/team.yml` |
| Partner | `/micropure/partner/` | `navigation/partner.md` |
| Login, Sign up, Profile, Settings | `/micropure/login/` ... | `navigation/{login,signup,profile,settings}.md` |

Content facts come from micropuregenomics.com. Edit the data files to change the calendar, the
research library, or the team; the pages and the capstone page (`/capstone/micropure/`) pick them up.

## OCS grammar and Sass only

Pages are built from the shared OCS grammar (`_sass/open-coding/README.md`): `ocs__container`,
`ocs__card`, `ocs__grid--card`, `ocs__hub-grid`/`ocs__hub-card`, `ocs__nav-card`, `ocs__stats`,
`ocs__calendar`, `ocs__event-list`, `ocs__table`, `ocs__entity-list`, `ocs__keypoints`,
`ocs__badge`, `ocs__status-pill`, `ocs__callout`, and `ocs__btn` (selected items add `accent fill`).
There is no plain CSS and no inline style; all styling is Sass in `sass/`.

- **Brand through tokens.** `sass/_tokens.scss` sets the OCS preference tokens (`--pref-*`,
  `--panel`, `--ui-bg`, `--ui-border`, `--text-muted`) to the MicroPure palette on MicroPure pages,
  so every OCS element shows the brand and a visitor's saved theme still wins. Do not write colors
  anywhere else.
- **One documented exception.** The deep-blue brand panels (home hero, page banners, hub cards) are
  fixed artwork with white text and gold highlights (`mp-panel` in `_tokens.scss`).
- **Project Sass only where the grammar has no element yet:** the "On this page" sidebar layout,
  the optional nav bar, the 3-column hub, the 7-day month (OCS calendar shows a school week), and
  form field layout.

`tests/test_micropure_navigation.rb` checks that pages stay this way.

## Top bar, sidebar, and brand

`micropure_navigation` in the repository root `_config.yml` controls the top bar links
(`header_links`), the full link list (`links`), the brand text mark, the "On this page" sidebar
(`sections`), and where the nav sits (`placement`). The top bar is the standard OCS site header
(OCS tinted glass, `_sass/open-coding/navbar.scss`); it takes the brand only through the tokens, and
MicroPure adds just the µ text mark in its logo slot. Do not restyle it in project Sass. The header
keeps the OCS default tokens (`$mp-header-tokens` in `_tokens.scss`): without them the light brand
tokens turn the OCS glass gray.

## Page polish rules

- Every page has `categories: [Capstone]` for the full-width layout; without it the OCS layout
  narrows the page to about 690px and doubles its height.
- Page banners (`mp-banner.html`) size to their text (no fixed height) and show the page's picture,
  `images/card-<panel>.svg`, the same one as its home hub card. Account pages have no picture.
- OCS card grids stretch to fill their row (`auto-fit` in `_base.scss`); grid-cell headings are
  compact and in the text color; Team cells show an initials avatar (`mp-person.html`).
- Form fields use the page tokens (`_forms.scss`), not the site's dark global input style.

## Home page

The home page (`index.md`) must fit one laptop screen with no scrolling: the hero (headline, one
sentence, two buttons, and the cartridge picture) and six picture cards, each with a title, a
one-sentence description, and a short status line (text in `_data/micropure/home.yml`). Keep words
few and leave figures (funding totals, counts) to the inner pages.
Pictures are original SVG illustrations in `images/` (`hero-cartridge.svg`, `card-<page>.svg`).

## Calendar

`_data/micropure/calendar.yml` holds dated entries (`date`, `title`, `type`, `detail`, optional
`amount` and `href`). Types are Funding, Company, Press, and Event; each has its own color. Entries
dated today or later show under "Coming up" on the calendar; the newest past entry is the
Calendar card's status line on the home page. No backend is needed.

## Member accounts

Login, sign-up, profile, and settings talk to the MicroPure backend
(`MicroPure-Organization/MicroBackend`, routes in `api/micropure.py`) at the origin in
`micropure_account_api_url` in `_config.yml` (scheme and host, no `/api` or trailing slash).
Set it to `""` to switch accounts off: the pages then say accounts are coming soon and send
nothing anywhere. The pages expect:

- `GET /api/login` returns `{ "service": "micropure-accounts", "status": "ready", "accounts_available": true }`.
- `POST /api/login` with `{ uid, password }` sets the auth cookie; `DELETE /api/login` signs out.
- `POST /api/micropure/signup` with `{ name, uid, password }` creates a member.
- `GET /api/micropure/quiz` returns `{ questions: [{ id, label, multiple, options: [{ value, label }] }] }`;
  one question must have the id `interests`.
- `GET /api/micropure/profile` returns the member (`uid`, `name`, `account_role`, `participation_role`,
  `answers`, `completed`, `updated_at`, `recommendations: [{ title, path }]`); `PUT` saves `{ name, answers }`.
  Recommendation paths must be one of `technology/`, `research/`, `calendar/`, `team/`, `partner/`.

The backend must allow the frontend origin with credentialed CORS
(`Access-Control-Allow-Credentials: true`) and set its auth cookie for that origin.

Settings → Preferences (theme, text, language, voice) works without an account; it saves in the
browser only.

## Tests

- `bundle exec ruby tests/test_micropure_navigation.rb` (nav, top bar, config, settings page, calendar data)
- `node --test tests/test_micropure_*.mjs` (member API, account config, calendar helpers, contact draft)
