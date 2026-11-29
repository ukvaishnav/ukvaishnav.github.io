# Editing this website

You can edit almost everything without touching HTML or CSS.

## Add a research page

Duplicate a file in `_research`, rename it, and edit the Markdown below the
second `---`. The fields between the two `---` lines control the title and
summary.

The same pattern applies to:

- `_notes`
- `_teaching`
- `_codes`

GitHub Pages rebuilds the site automatically after you commit and push.

## Preview locally

Install Ruby and Bundler once, then run:

```bash
bundle install
bundle exec jekyll serve
```

Open `http://localhost:4000`.

## Change the appearance

Colors and typography are at the top of `assets/css/style.css`. The shared
navigation and footer live in `_includes`.

Do not publish confidential research code or unpublished results in this public
repository. Link to a separate public repository only when a code release is
ready.

## Notes, courses and demos

- **Notes tab** (`_notes/`): one file per note. Fill in `title`, `category`
  and `date` (YYYY-MM-DD), then write the note below the front matter
  (Markdown; maths in `$...$`). The Notes tab links to that page.
  An empty file is a draft and is not listed.
- **Teaching tab** (`_teaching/`): courses with `complete: true` are listed under
  Courses; courses with `preparing: true` under In preparation. Course files
  with `published: false` are not built at all.
  A course reads like a book. The course file holds the story ("How this
  course came about", below the front matter) and the contents in
  `chapters:` → `sections:`. Each section is its own page:
  `_sections/<course file name>/<section>.md`, listed in the course as
  `page: <section>`. Write the section below its front matter (Markdown,
  maths in `$...$`). A section is linked once it has some text. Previous /
  Next links follow the order of the contents. A section can also have `demo: <name>`.
- **Demos** (`_demos/`): one page per interactive demo, with
  `course: <course file name>` for the back link. See `_demos/beats.html`.
  Use `.html` (not `.md`) for demos so the JavaScript is left untouched.

## Timeline on the home page

Edit `_data/timeline.yml`, newest event first. Each event has `when`, `kind`
(Research, Teaching or Education), `title`, and optional `detail` and `link`.

## Publishing changes

After editing, run:

    git add -A
    git commit -m "Add note on ..."
    git push

The live site at https://ukvaishnav.in updates about a minute later.

## Codes

Each code page is a file in `_codes/`. A page with `published: false` in its
front matter is not built and not listed (used for pages still in
preparation). Delete that line when the page is ready.

