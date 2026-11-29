# Light academic redesign

This version keeps the animated `U|k⟩` identity and rebuilds the rest of the
site as a light, text-first academic website.

## What changed

- The dark page shell has been removed. Research articles, notes, teaching
  pages, and code pages now sit on a continuous off-white reading surface.
- The homepage is a compact academic introduction followed by selected
  research, lecture notes, and teaching material.
- Research uses illustrated highlight rows and a dedicated project layout.
- Notes are grouped by subject and use PDF-first course pages.
- Teaching uses the same resource-page structure as Notes.
- Codes use a matching method-directory and resource-page structure.
- Seven original editable SVG illustrations were added under
  `assets/images/`.
- The `U|k⟩` animation and JavaScript transition remain intact.
- A responsive mobile navigation menu was added.

## Main files to edit later

- Homepage: `index.md`
- Research index: `publications.md`
- Notes index: `notes.md`
- Teaching index: `teaching.md`
- Codes index: `codes.md`
- Research content: `_research/`
- Notes content: `_notes/`
- Teaching content: `_teaching/`
- Code descriptions: `_codes/`
- Global appearance: `assets/css/style.css`
- Homepage animation: `assets/js/site.js`
- Research illustrations: `assets/images/research/`
- Section illustrations: `assets/images/sections/`

## Run locally

```bash
bundle exec jekyll clean
bundle exec jekyll serve --livereload --port 4001
```

Then open `http://localhost:4001/`.

Restart Jekyll after changing `_config.yml`. If an old stylesheet appears,
run `bundle exec jekyll clean` and hard-refresh the browser.

