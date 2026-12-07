---
title: "Demo: Laplace's equation in a box"
layout: course-section
parent: separation
---

This page explains the series solution drawn in the section on separation of variables. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="box-fourier"></div>

## What is shown

A square box (side $$a=b=1$$) has three grounded sides and the top held at $$V_0$$. The potential satisfying Laplace's equation is the Fourier series

$$
V(x,y)=\frac{4V_0}{\pi}\sum_{n\ \text{odd}}\frac1n\,\sin\frac{n\pi x}{a}\;\frac{\sinh(n\pi y/a)}{\sinh(n\pi b/a)} .
$$

The demo sums the terms with $$n\le N$$, where $$N$$ is the slider. Because $$\sinh$$ overflows for large $$n$$, the ratio is computed as

$$
\frac{\sinh(n\pi y)}{\sinh(n\pi)}=\frac{e^{n\pi(y-1)}-e^{-n\pi(y+1)}}{1-e^{-2n\pi}} ,
$$

which never involves a large number.

The left panel colours $$V$$ from $$0$$ (light) to $$V_0$$ (blue) and darkens thin bands at multiples of $$0.1\,V_0$$ to show equipotentials. Pixels where the partial sum is outside $$[0,V_0]$$ are painted orange. The right panel plots $$V(x)$$ along a horizontal cut at height $$y/b$$ (the slider), against the sum with 200 terms as an approximation to the exact answer.

## What to notice

Below the top edge the factor $$\sinh(n\pi y)/\sinh(n\pi)\sim e^{-n\pi(1-y)}$$ suppresses high terms exponentially, so very few terms are needed. At $$y=b$$ the suppression disappears and the series is the Fourier series of a step function, whose partial sums show the **Gibbs phenomenon**: an overshoot of about $$9\%$$ of the jump that moves toward the corners and does not shrink as terms are added.

## Things to try

- **Few terms.** With $$N=1$$ the picture is already roughly right inside the box; the top edge is a single arch.
- **Gibbs ringing.** Set the cut to $$y/b=1$$ and increase $$N$$: the ripples get narrower but the overshoot stays near $$1.18\,V_0$$. Now lower the cut to $$0.9$$: the ripples disappear.
- **Near the corners.** The orange regions show where the truncated series is unphysical; the true potential never exceeds $$V_0$$ (maximum principle).

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
