# mcsoko.com

Personal site for Michael Sokolowski — Senior Solutions Engineer.

A static [Jekyll](https://jekyllrb.com/) site deployed by GitHub Pages from the
`main` branch. No build step beyond Jekyll, no JavaScript framework, no
third-party runtime dependencies.

---

## Quick start

```bash
bundle install
bundle exec jekyll serve --livereload
# http://127.0.0.1:4000
```

Build only:

```bash
bundle exec jekyll build        # output in _site/
```

---

## How this site is deployed

GitHub Pages builds this repository with its **own built-in Jekyll**
(3.10.x at the time of writing — check `<meta name="generator">` on the live
site). It ignores `Gemfile`, so two rules keep local and production output
identical:

1. **Only use plugins on the
   [GitHub Pages allowlist](https://pages.github.com/versions/).**
   This site uses exactly one: `jekyll-sitemap`.
2. **Avoid Jekyll 4-only Liquid.** No `{% render %}`, no Sass modules.
   Everything here is Jekyll 3.10-compatible.

`CNAME` holds the custom domain. Nothing about the hosting setup changed in
this redesign — pushing to `main` publishes.

> If you ever want Jekyll 4 in production, add a GitHub Actions Pages workflow
> **and** switch *Settings → Pages → Source* to "GitHub Actions". Don't add the
> workflow without flipping that setting, or deploys will fail.

To build locally against the exact production toolchain instead, replace the
`jekyll` + `jekyll-sitemap` gems in the `Gemfile` with:

```ruby
gem "github-pages", group: :jekyll_plugins
```

---

## Editing content

**All visible copy lives in `_data/`.** You should rarely need to touch HTML.

| File | What it controls |
| --- | --- |
| `_data/profile.yml` | Name, professional label, hero copy, location, photo, **résumé availability** |
| `_data/sections.yml` | Headings, kickers and standing copy for each section |
| `_data/expertise.yml` | The "What I do" cards |
| `_data/highlights.yml` | Career highlight items (section not currently on the page; re-add `sections/highlights.html` to `index.html` to show it) |
| `_data/stats.yml` | The numeric statistics strip, shown inside the highlights section (see below) |
| `_data/experience.yml` | Career timeline |
| `_data/projects.yml` | Technical projects (see below) |
| `_data/interests.yml` | "Beyond technology" copy and workshop photos |
| `_data/social.yml` | Social / contact links |
| `_data/nav.yml` | Navigation items |

Site-wide metadata (title, description, canonical URL, social image) lives in
`_config.yml`. **Restart `jekyll serve` after changing `_config.yml`** — it is
the one file Jekyll does not hot-reload.

### Publishing the résumé

1. Save the PDF as `assets/resume/michael-sokolowski-resume.pdf`.
2. In `_data/profile.yml`, set `resume.available: true`.

Every résumé link and button — hero, introduction, experience, contact —
appears automatically. While `available` is `false` they are all hidden, so
there is never a broken download link.

To use a different filename, change `resume.path` in the same file. It is
referenced in exactly one place.

### Publishing a project

Projects are hidden by default. In `_data/projects.yml`, set
`published: true` on an entry.

**If no project is published, the entire Projects section and its navigation
link disappear.** Nothing is ever shown as finished work unless you say so.

Optional per-project fields (`image`, `diagram`, `repo_url`, `demo_url`,
`status`) simply do not render when empty — no placeholder links.

### The statistics strip

`_data/stats.yml` drives the numbers under "Career highlights".

* Only entries with `enabled: true` render.
* The strip hides entirely unless at least `min_to_show` (default 3) are
  enabled, so it never appears as a single lonely number.
* Each entry carries a `note` explaining where the figure came from.

Placeholder entries are included with `enabled: false` and an empty `value` —
fill in a figure you have verified, flip the flag, done.

Do not publish confidential revenue, quota, customer counts, or any figure
tied to a specific employer's non-public results.

---

## Images

Full-resolution originals live in `assets/images/` and are **excluded from the
build** (see `exclude:` in `_config.yml`). The site serves optimized
derivatives from `assets/img/`.

### Replacing the headshot

Drop a square source image in, then:

```bash
for w in 400 560 800 1120; do
  magick assets/images/headshot.png -resize ${w}x${w}^ -gravity center \
    -extent ${w}x${w} -strip -quality 86 assets/img/headshot-${w}.jpg
  magick assets/images/headshot.png -resize ${w}x${w}^ -gravity center \
    -extent ${w}x${w} -strip -quality 80 -define webp:method=6 \
    assets/img/headshot-${w}.webp
done
```

### Adding a workshop photo

```bash
SRC=assets/images/your-photo.jpg
NAME=your-photo
for w in 600 1200; do
  magick "$SRC" -auto-orient -resize ${w}x -strip -quality 84 assets/img/${NAME}-${w}.jpg
  magick "$SRC" -auto-orient -resize ${w}x -strip -quality 78 \
    -define webp:method=6 assets/img/${NAME}-${w}.webp
done
```

Then add an entry to `gallery.photos` in `_data/interests.yml` with
`basename`, `widths`, intrinsic `width`/`height`, `alt` and `caption`.
`_includes/picture.html` builds the `<picture>` element, WebP sources, srcset
and lazy loading from that.

### Social preview and favicon

The 1200×630 social card is generated from `_src/og-image.svg`:

```bash
rsvg-convert -w 1200 -h 630 _src/og-image.svg -o /tmp/og.png
magick /tmp/og.png -strip -colors 255 -define png:compression-level=9 \
  assets/img/og-image.png
```

The favicon monogram is `assets/img/icons/favicon.svg` (hand-authored paths,
font-independent). Raster sizes:

```bash
rsvg-convert -w 32  -h 32  assets/img/icons/favicon.svg -o assets/img/icons/favicon-32.png
rsvg-convert -w 192 -h 192 assets/img/icons/favicon.svg -o assets/img/icons/icon-192.png
rsvg-convert -w 512 -h 512 assets/img/icons/favicon.svg -o assets/img/icons/icon-512.png
rsvg-convert -w 180 -h 180 assets/img/icons/favicon.svg -o /tmp/at.png
magick /tmp/at.png -background '#0B101A' -alpha remove -alpha off \
  assets/img/icons/apple-touch-icon.png
```

Requires `imagemagick` and `librsvg` (`brew install imagemagick librsvg`).

---

## Design system

Tokens are CSS custom properties at the top of `assets/css/main.css`.

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0B101A` | Page background |
| `--bg-alt` | `#0D1320` | Alternating sections |
| `--surface` | `#151E2E` | Cards |
| `--text` | `#F1F5F9` | Headings, primary text |
| `--text-secondary` | `#A0AEC0` | Body copy |
| `--text-dim` | `#7E8CA3` | Small labels (AA at these sizes) |
| `--muted` | `#64748B` | **Decorative only** — below AA for small text |
| `--accent` | `#8CB4E2` | Links, icons, emphasis |
| `--border` | `#263244` | Hairlines |

Typography is self-hosted **Inter** (variable, latin + latin-ext subsets in
`assets/fonts/`). No Google Fonts request, no third-party connection. The
monospace used for small technical labels is the system stack.

Icons are [Lucide](https://lucide.dev) (ISC), inlined at build time by
`_includes/icon.html` — no icon font, no runtime request. To add one, drop
the `<svg>` body into the `case` block there.

JavaScript (`assets/js/site.js`, ~5 KB unminified) is strictly progressive
enhancement: header state, mobile menu, scroll spy, reveal-on-scroll, footer
year. **The page is fully readable and navigable with JavaScript disabled.**

---

## Structure

```
_config.yml              Site settings, build config, exclusions
_data/                   All site content (see table above)
_includes/
  head.html              Meta, Open Graph, JSON-LD
  nav.html, footer.html
  icon.html              Inline Lucide icon set
  picture.html           Responsive <picture> builder
  section-head.html
  sections/              One include per homepage section
_layouts/
  default.html, page.html
_src/                    Build sources, not published (og-image.svg)
assets/
  css/main.css           Whole stylesheet
  js/site.js
  fonts/                 Self-hosted Inter
  img/                   Optimized, published images
  images/                Originals — excluded from the build
  resume/                Drop the résumé PDF here
index.html               Homepage — composes the section includes
404.html
about.md                 Redirect: /about/ -> /#about
robots.txt, site.webmanifest, favicon.ico, CNAME
asteroid/, platformer/   Standalone side projects, published as-is
new/                     Retired design experiments, excluded from the build
```

---

## Accessibility and performance notes

* Targets WCAG 2.2 AA. Single `<h1>`, no heading-level skips, semantic
  landmarks, skip link, visible focus rings on every interactive element.
* All decorative SVG is `aria-hidden`; icon-only links carry visually hidden
  text labels.
* `prefers-reduced-motion: reduce` disables the starfield drift and all
  reveal/transition animation.
* Images ship as WebP with JPEG fallback, carry intrinsic `width`/`height`
  to prevent layout shift, and lazy-load below the fold.
* No analytics, no trackers, no third-party requests of any kind.

Verify a change with:

```bash
bundle exec jekyll build
npx --yes @lhci/cli autorun --collect.url=http://127.0.0.1:4000/ \
  --collect.numberOfRuns=1 --upload.target=filesystem
```
