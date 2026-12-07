---
title: "Demo: standing waves and the reflection coefficient"
layout: course-section
parent: transmission-lines
---

This page explains the standing-wave picture in the section on transmission lines. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="standing-wave"></div>

## What is shown

A lossless line of characteristic impedance $$Z_0$$ is terminated in a load $$Z_L=R_L+jX_L$$. The voltage at distance $$d$$ from the load is the sum of an incident wave travelling toward the load and a reflected wave:

$$
V(d)=V^+\big(e^{j\beta d}+\Gamma\,e^{-j\beta d}\big),\qquad
\Gamma=\frac{Z_L-Z_0}{Z_L+Z_0},\quad \beta=\frac{2\pi}{\lambda}.
$$

The envelope of the oscillation, shown in orange, is

$$
\vert V(d)\vert=\vert V^+\vert\,\big\vert1+\Gamma\,e^{-2j\beta d}\big\vert ,
$$

with maximum $$1+\vert\Gamma\vert$$ and minimum $$1-\vert\Gamma\vert$$, and the **voltage standing-wave ratio** is

$$
\text{VSWR}=\frac{1+\vert\Gamma\vert}{1-\vert\Gamma\vert}.
$$

The first minimum from the load occurs at $$d_{\min}=(\theta_\Gamma-\pi)/4\pi\ \lambda$$ (taken modulo $$\lambda/2$$), where $$\theta_\Gamma$$ is the phase of $$\Gamma$$. The blue curve is the instantaneous voltage $$\mathrm{Re}[V(d)\,e^{-j\omega t}]$$ and the animation lets it oscillate inside the envelope. The right panel shows $$\Gamma$$ in the complex plane: the arrow has length $$\vert\Gamma\vert$$ and the dashed circle is the locus of constant VSWR.

## Things to try

- **Matched load.** $$R_L=1$$, $$X_L=0$$: $$\Gamma=0$$, a flat envelope, a purely travelling wave.
- **Short and open.** Make $$R_L$$ very small or very large: $$\vert\Gamma\vert\to1$$ and nodes appear, with $$\text{VSWR}\to\infty$$. The two cases have their nodes shifted by a quarter wavelength.
- **Reactive load.** With $$R_L=1$$ and $$X_L\neq0$$, $$\vert\Gamma\vert$$ is not zero even though the resistive part matches, and the pattern shifts along the line.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
