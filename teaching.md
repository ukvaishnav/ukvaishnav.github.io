---
layout: default
title: Teaching
permalink: /teaching/
# ─────────────────────────────────────────────────────────────
# PURPOSE OF THIS TAB (note to self)
# 1. What goes here: finished courses, and courses in preparation.
#   Teaching history is on the home-page timeline and in the CV.
# 2. Only COMPLETE courses are listed (front matter `complete: true`).
#   Courses being written (front matter `preparing: true`) are listed
#   under "In preparation"; all other course files are not listed.
#   Each course: a contents page (_teaching/<course>.md) and one page
#   per section (_sections/<course>/<section>.md), read in order.
#   See _teaching/01-thermodynamics-and-statistical-mechanics.md.
# Standalone topic notes belong on the Notes tab, not here.
# ─────────────────────────────────────────────────────────────
---
<header class="section-masthead page-width">
  <div>
    <p class="kicker">Teaching</p>
    <h1>Course notes</h1>
    <p class="lead">I have taught physics since 2014, from IIT-JEE classrooms to graduate tutorials. Alongside teaching, I write lecture notes and build small interactive demonstrations.</p></div>
  <img src="{{ '/assets/images/sections/teaching.svg' | relative_url }}" alt="Line illustration of a lecture board with equations and diagrams">
</header>

<section class="simple-page page-width">
  <h2 id="courses">Courses</h2>
  {% assign courses = site.teaching | where: "complete", true | sort: "order" %}
  {% if courses.size > 0 %}
  <p>Each course reads like a short book: a contents page, then one page per section, in order, with interactive demos where they help.</p>
  <ul>
    {% for item in courses %}
    <li><a href="{{ item.url | relative_url }}">{{ item.title }}</a>{% if item.taught %} · {{ item.taught }}{% endif %}{% if item.level %} · {{ item.level }}{% endif %}</li>
    {% endfor %}
  </ul>
  {% else %}
  <p>Complete course notes will appear here as each course is finished. Notes on individual topics are posted on the <a href="{{ '/notes/' | relative_url }}">Notes</a> page as they are written.</p>
  {% endif %}

  {% assign preparing = site.teaching | where: "preparing", true | sort: "order" %}
  {% if preparing.size > 0 %}
  <h2 id="in-preparation">In preparation</h2>
  <ul>
    {% for item in preparing %}
    <li><a href="{{ item.url | relative_url }}">{{ item.title }}</a>{% if item.level %} · {{ item.level }}{% endif %}</li>
    {% endfor %}
  </ul>
  {% endif %}
</section>
