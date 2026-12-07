---
title: "Demo: field lines of point charges"
layout: course-section
parent: coulomb
---

This page explains how the field-line picture in the section on Coulomb's law is drawn. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="field-lines"></div>

## What is drawn

Each charge $$q_i$$ sits at a position $$\vec r_i$$ in the plane. The electric field of the arrangement at any point is the superposition

$$
\vec E(\vec r)=\sum_i q_i\,\frac{\vec r-\vec r_i}{\vert\vec r-\vec r_i\vert^{3}},
$$

in units where $$1/4\pi\epsilon_0=1$$. A **field line** is a curve that is everywhere tangent to $$\vec E$$. The picture is a two-dimensional cut through a three-dimensional field of point charges, so the density of lines is only a rough guide to the field strength; it is not exact in 2D, where the field of a point charge falls as $$1/r^2$$ but a line density in the plane falls as $$1/r$$.

## The algorithm

1. Lines start on the positive charges (on the negative ones, followed backwards, if there are no positive charges). The number of lines starting on a charge is proportional to its charge, with the starting directions spread evenly around a small circle of radius $$0.025$$.
2. Each line is followed in steps of fixed length $$\mathrm{d}s$$ along the unit vector $$\hat E$$, using the midpoint rule: evaluate $$\hat E$$ at the current point, move half a step, re-evaluate $$\hat E$$ there, and take the whole step with that direction.
3. A line stops when it comes within $$0.03$$ of another charge, when it leaves the frame, or after a fixed number of steps.
4. A small arrowhead is drawn about a third of the way along each line.

Dragging a charge simply recomputes all the lines.

## Things to try

- **Dipole.** Lines leave $$+$$ and end on $$-$$. Far from both, the lines look like those of a dipole (section on multipoles).
- **Unequal charges.** Set the second charge to $$-0.5$$: only some of the lines from the positive charge find a negative end; the rest escape to infinity, as they must, since the total charge is positive.
- **Like charges.** There is a point between them where $$\vec E=0$$ (a saddle). Lines peel away on either side of it. Drag one charge closer and watch the saddle move.
- **Total charge.** Make the total charge zero with unequal values of the charges that are free to move: all lines now end on charges and none escape.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
