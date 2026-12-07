---
title: "Demo: refraction of field lines at a dielectric boundary"
layout: course-section
parent: dielectrics
---

This page explains the field-line refraction picture in the section on dielectrics. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="dielectric-refraction"></div>

## What is shown

At a plane boundary between two linear dielectrics with permittivities $$\epsilon_1$$ and $$\epsilon_2$$ (and no free surface charge), the boundary conditions are

$$
E_{1\parallel}=E_{2\parallel},\qquad \epsilon_1E_{1\perp}=\epsilon_2E_{2\perp}.
$$

Writing $$\theta_1,\theta_2$$ for the angles of $$\vec E$$ with the normal, the first condition says $$E_1\sin\theta_1=E_2\sin\theta_2$$ and the second $$\epsilon_1E_1\cos\theta_1=\epsilon_2E_2\cos\theta_2$$. Dividing,

$$
\frac{\tan\theta_1}{\tan\theta_2}=\frac{\epsilon_1}{\epsilon_2}.
$$

So in the medium with the larger permittivity the lines are bent **away** from the normal. The field strength is

$$
\frac{E_2}{E_1}=\frac{\sin\theta_1}{\sin\theta_2}.
$$

## How the picture is drawn

Lines are drawn as straight segments at angle $$\theta_1$$ in the upper half and $$\theta_2$$ in the lower half, passing through equally spaced points on the boundary (as for lines of $$\vec D$$, whose normal component is continuous). The shading depth is only a visual cue for the value of $$\epsilon$$. The slider for $$\epsilon_2/\epsilon_1$$ is logarithmic from $$0.1$$ to $$10$$. The right panel is the graph of the refraction law.

## Things to try

- **Large $$\epsilon_2$$.** For $$\epsilon_2/\epsilon_1=10$$ the field in medium 2 is nearly parallel to the boundary. This is how a conductor ($$\epsilon\to\infty$$) ends up with field lines normal to its surface on the other side.
- **Normal incidence.** At small $$\theta_1$$ the lines barely bend but $$E_2/E_1\to\epsilon_1/\epsilon_2$$.
- **Equal permittivities.** The curve becomes the straight line $$\theta_2=\theta_1$$.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
