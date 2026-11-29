---
layout: default
title: Notes
permalink: /notes/
# ─────────────────────────────────────────────────────────────
# PURPOSE OF THIS TAB (note to self)
# 1. What goes here: short, self-contained notes on single
#   topics, readable on their own and not tied to a course.
# 2. Each entry answers "Can I read something good on X?"
#   → topic, one-line summary, PDF link. Nothing about my role.
# Course-wise material (syllabus + lecture PDFs) belongs on
#   the Teaching tab, not here.
#
# HOW TO ADD A NOTE: copy any file in _notes/, rename it, and
#   edit the front matter:
#     title:       Beats
#     category:    Waves and oscillations   (new categories are fine)
#     date:        2026-11-27
#     description: One line          (optional, shown on the note's own page)
#   Write the note itself below the front matter; the Notes tab links
#   to that page. Notes are grouped by category, newest first.
#   An empty note file is a draft and is not listed.
#   A note with `hidden: true` is never listed.
# ─────────────────────────────────────────────────────────────
---
<header class="section-masthead page-width">
  <div>
    <p class="kicker">Notes</p>
    <h1>Short notes on single topics</h1>
    <p class="lead">Short, self-contained notes on individual topics, added as they are written. Some of them will grow into courses; complete course notes are on the <a href="{{ '/teaching/' | relative_url }}">Teaching</a> page.</p>
  </div>
  <img src="{{ '/assets/images/sections/notes.svg' | relative_url }}" alt="Open lecture notes surrounded by statistical and quantum physics diagrams">
</header>

{% include shown-notes.html %}
{% assign shown = shown_notes %}

{% comment %} Categories appear in this order; any other category follows after them. {% endcomment %}
{% assign preferred = "Statistical physics|Waves and oscillations|Electromagnetism|Quantum mechanics|Condensed matter|Classical mechanics|Mathematical methods" | split: "|" %}
{% assign present = shown | map: "category" | uniq %}
{% assign ordered = "" | split: "" %}
{% for c in preferred %}{% if present contains c %}{% assign ordered = ordered | push: c %}{% endif %}{% endfor %}
{% for c in present %}{% unless ordered contains c %}{% assign ordered = ordered | push: c %}{% endunless %}{% endfor %}

<section class="simple-page page-width">
  {% if shown.size == 0 %}<p>Notes will appear here as they are written.</p>{% endif %}
  {% for group in ordered %}
  <h2 id="{{ group | slugify }}">{{ group }}</h2>
  <ul>
    {% assign items = shown | where: "category", group | sort: "date" | reverse %}
    {% for item in items %}
    <li><a href="{{ item.url | relative_url }}">{{ item.title }}</a> · {{ item.date | date: "%-d %b %Y" }}</li>
    {% endfor %}
  </ul>
  {% endfor %}
</section>
