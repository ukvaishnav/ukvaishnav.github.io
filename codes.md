---
layout: default
title: Codes
permalink: /codes/
---
<header class="section-masthead page-width">
  <div><p class="kicker">Codes</p><h1>Computational methods</h1><p class="lead">Algorithms, validation checks, and selected implementations used in numerical statistical physics.</p></div>
  <img src="{{ '/assets/images/sections/codes.svg' | relative_url }}" alt="Scientific code, sampled probability density, and numerical trajectory illustration">
</header>

<section class="simple-page page-width">
  <ul>
    {% assign items = site.codes | sort: "order" %}
    {% for item in items %}
    <li><a href="{{ item.url | relative_url }}">{{ item.title }}</a> · {{ item.language }}{% if item.status %} · {{ item.status }}{% endif %} <span class="simple-muted">— {{ item.description }}</span></li>
    {% endfor %}
  </ul>
</section>
