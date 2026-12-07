---
title: "Demo: motion in crossed electric and magnetic fields"
layout: course-section
parent: lorentz-force
---

This page explains the drift curves in the section on the Lorentz force. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="crossed-fields"></div>

## What is shown

With $$\vec E=E\hat y$$ and $$\vec B=B\hat z$$ the equations of motion in the plane are, with $$q/m=B=1$$,

$$
\dot v_x=v_y,\qquad \dot v_y=E-v_x .
$$

The substitution $$v_x=E+u_x$$ turns them into $$\dot u_x=v_y,\ \dot v_y=-u_x$$: uniform circular motion at the cyclotron frequency, superposed on a steady **drift** $$\vec v_d=\vec E\times\vec B/B^2$$ along $$+x$$. The speed in the drifting frame, $$u=\sqrt{(v_{x0}-E)^2+v_{y0}^2}$$, stays constant, and the path is a **trochoid**:

- Starting from rest: $$u=E$$, and the path is the **cycloid**, with cusps where the speed is zero.
- $$u>E$$: the path makes loops (prolate trochoid).
- $$u<E$$: a wavy path with no loops (curtate trochoid).
- $$u=0$$ (start with the drift velocity): a straight line.

The motion is integrated numerically (fourth-order Runge–Kutta, 1500 steps over three cyclotron periods) so that the demo works for any starting velocity; the curve drawn is the full path and the dot moves along it.

The drift does not depend on the charge or the mass: positive and negative charges both move along $$\vec E\times\vec B$$, so there is no current from this drift alone.

## Things to try

- **Rest start.** Leave both initial velocities at zero.
- **Start at the drift speed.** Set $$v_{x0}=E/B$$ (the same as the slider value of $$E/B$$): the particle sails straight through, which is the principle of a velocity selector.
- **Loops.** Give an initial $$v_y$$ larger than $$E/B$$ and see the loops appear.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
