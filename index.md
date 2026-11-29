---
layout: default
title:
---
<section class="home-intro page-width">
  <div class="home-copy">
    <h1>Umesh Kumar</h1>
    <p class="kicker">Statistical physicist · ICTS–TIFR</p>
    <p class="home-role">I study how heat, fluctuations, and collective behaviour emerge from the microscopic dynamics of many-body systems.</p>
    <p>I recently submitted my Ph.D. thesis at ICTS–TIFR, Bengaluru, on transport and hydrodynamic behaviour in classical many-body systems. My work combines large-scale simulation with scaling theory, kinetic arguments, and fluctuating hydrodynamics, applied to nonlinear lattices, blast waves, and anomalous heat conduction.</p>
    <p>I am continuing this work as a Research Associate at ICTS–TIFR, and extending these questions into the quantum regime: how energy flows through open quantum systems when the environment has memory.</p>
    <!-- <div class="text-links"><a href="{{ '/publications/' | relative_url }}">Research</a><a href="{{ '/notes/' | relative_url }}">Lecture notes</a><a href="{{ '/assets/files/Umesh_Kumar_CV_2026.pdf' | relative_url }}">Curriculum vitae</a></div> -->
  </div>
  <div class="animation-panel">
    <div class="hero-mark" aria-label="Animated U ket k logo showing two quantum transitions">
      <svg id="quantum-animation" class="quantum-animation" viewBox="0 0 500 500" role="img" aria-labelledby="quantum-animation-title">
        <title id="quantum-animation-title">U ket k logo with orbiting points and a photon transition</title>
        <circle class="quantum-orbit orbit-outer" cx="250" cy="250" r="200" />
        <circle class="quantum-orbit orbit-middle" cx="250" cy="250" r="140" />
        <circle class="quantum-orbit orbit-inner" cx="250" cy="250" r="90" />
        <path id="photon-path" class="photon-path" pathLength="1" d="" />
        <circle id="emitter-particle" class="quantum-particle emitter-particle" cx="250" cy="60" r="6" />
        <circle id="absorber-particle" class="quantum-particle absorber-particle" cx="250" cy="160" r="6" />
        <text class="quantum-logo-text" x="250" y="250" text-anchor="middle" dominant-baseline="middle"><tspan class="quantum-logo-u">U</tspan><tspan class="quantum-logo-k">|k⟩</tspan></text>
      </svg>
    </div>
  </div>
</section>

<section class="home-section page-width">
  <div class="section-heading"><div><p class="kicker">Timeline</p><h2>What I have done so far</h2></div><a class="section-link" href="{{ '/assets/files/Umesh_Kumar_CV_2026.pdf' | relative_url }}">Full CV</a></div>
  {% comment %} Entries come from _data/timeline.yml (newest first). {% endcomment %}
  <ol class="timeline">
    {% for e in site.data.timeline %}
    <li class="timeline-item">
      <span class="timeline-when">{{ e.when }}</span>
      <div class="timeline-body">
        <p class="timeline-kind kind-{{ e.kind | slugify }}">{{ e.kind }}</p>
        <h3>{% if e.link %}<a href="{% if e.link contains '://' %}{{ e.link }}{% else %}{{ e.link | relative_url }}{% endif %}">{{ e.title }}</a>{% else %}{{ e.title }}{% endif %}</h3>
        {% if e.detail %}<p>{{ e.detail }}</p>{% endif %}
      </div>
    </li>
    {% endfor %}
  </ol>
</section>

<section class="home-section home-research">
  <div class="page-width">
    <div class="section-heading"><div><p class="kicker">Research</p><h2>Selected projects</h2></div><a class="section-link" href="{{ '/publications/' | relative_url }}">All research</a></div>
    {% assign ordered = site.research | sort: "order" %}
    <div class="feature-grid">
      {% for item in ordered %}
        <a class="feature-card" href="{{ item.url | relative_url }}">
          <img src="{{ item.thumbnail | relative_url }}" alt="{{ item.thumbnail_alt }}">
          <div><p class="kicker">{{ item.topic }}</p><h3>{{ item.short_title }}</h3><p>{{ item.description }}</p><span>Explore project</span></div>
        </a>
      {% endfor %}
    </div>
  </div>
</section>

{% include shown-notes.html %}
{% assign latest = shown_notes | sort: "date" | reverse %}
{% if latest.size > 0 %}
<section class="home-section page-width">
  <div class="section-heading"><div><p class="kicker">Notes</p><h2>Latest notes</h2></div><a class="section-link" href="{{ '/notes/' | relative_url }}">All notes</a></div>
  <ul class="home-notes">
    {% for item in latest limit:5 %}
    <li><a href="{{ item.url | relative_url }}">{{ item.title }}</a> · {{ item.category }} · {{ item.date | date: "%-d %b %Y" }}</li>
    {% endfor %}
  </ul>
</section>
{% endif %}

