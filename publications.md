---
layout: default
title: Research
permalink: /publications/
description: Research on how transport, fluctuations, and hydrodynamics emerge from the microscopic dynamics of many-body systems driven out of equilibrium.
---
<header class="section-masthead page-width">
  <div>
    <p class="kicker">Research</p>
    <h1>From microscopic dynamics to macroscopic laws</h1>
    <p class="lead">Diffusion, heat conduction, and hydrodynamics are written for smooth fields, but nature is made of particles. My research asks when, and how, those macroscopic laws emerge from the deterministic motion of many interacting particles, and what replaces them when they fail.</p>
  </div>
  <img src="{{ '/assets/images/sections/research.svg' | relative_url }}" alt="Three research themes linked by an arrow from microscopic dynamics to macroscopic laws: a driven nonlinear chain, a blast wave with impurities in its hot core, and a curvature chain with quadratically dispersing modes">
</header>

<section class="index-introduction page-width">
  <h2>Approach</h2>
  <div class="research-approach">
    <p>I work with simple models, such as chains of oscillators and gases of hard spheres, that are small enough to simulate exactly yet rich enough to show nontrivial collective behaviour. Each project combines three tools:</p>
    <ul>
      <li><strong>Large-scale simulation:</strong> molecular dynamics, event-driven algorithms, and long-time averaging on high-performance clusters.</li>
      <li><strong>Scaling and kinetic theory:</strong> dimensional arguments, harmonic balance, and Boltzmann-type reasoning to predict exponents and profiles.</li>
      <li><strong>Hydrodynamics:</strong> Euler, Navier–Stokes, and nonlinear fluctuating hydrodynamics as the coarse-grained description to test against.</li>
    </ul>
  </div>
</section>

<section class="index-introduction page-width">
  <h2>Projects</h2>
  <p>Each project below has its own page with an accessible account of the question, the central result, the methods, and the publication.</p>
</section>

<section class="project-index page-width">
  {% assign items = site.research | sort: "order" %}
  {% for item in items %}
    <article class="project-row">
      <a class="project-row-image" href="{{ item.url | relative_url }}"><img src="{{ item.thumbnail | relative_url }}" alt="{{ item.thumbnail_alt }}"></a>
      <div><p class="kicker">{{ item.topic }}{% if item.status %} · {{ item.status }}{% endif %}</p><h2><a href="{{ item.url | relative_url }}">{{ item.short_title }}</a></h2><p>{{ item.description }}</p><div class="text-links"><a href="{{ item.url | relative_url }}">Project overview</a>{% if item.doi %}<a href="{{ item.doi }}">Journal</a>{% endif %}{% if item.arxiv %}<a href="{{ item.arxiv }}">arXiv</a>{% endif %}</div></div>
    </article>
  {% endfor %}
</section>

<section class="index-introduction page-width">
  <h2>Now exploring</h2>
  <div class="research-approach">
    <p>I am carrying these questions into <strong>open quantum systems</strong>. When heat flows through a quantum chain coupled to environments that retain memory, the usual Markovian description breaks down. I want to understand transport in this non-Markovian regime and how it could be probed on present-day noisy quantum hardware.</p>
    <p>A natural bridge from my classical work is the quantum version of nonlinear chains such as the Fermi–Pasta–Ulam–Tsingou model, where the questions of thermalization and anomalous transport take a new form. I am also interested in stochastic thermodynamics and active matter, where fluctuations at small scales are central.</p>
  </div>
</section>

<section class="index-introduction page-width">
  <h2>Publications</h2>
  <div class="research-approach">
    <ol class="publication-list">
      {% assign pubs = site.research | sort: "order" %}
      {% for item in pubs %}
        <li>
          <span class="publication-title">{{ item.title }}</span>
          <span class="publication-citation">{{ item.citation }}</span>
          <span class="text-links">{% if item.doi %}<a href="{{ item.doi }}">Journal</a>{% endif %}{% if item.arxiv %}<a href="{{ item.arxiv }}">arXiv</a>{% endif %}<a href="{{ item.url | relative_url }}">Summary</a></span>
        </li>
      {% endfor %}
    </ol>
    <p>A complete and up-to-date list is on <a href="https://scholar.google.com/citations?user=Y6BcZg4AAAAJ&amp;hl=en">Google Scholar</a>.</p>
  </div>
</section>
