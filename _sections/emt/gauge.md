---
title: "Potentials and gauge transformations"
layout: course-section
---

## Potentials for time-dependent fields

Since $$\nabla\cdot\vec B=0$$, we can still write $$\vec B=\nabla\times\vec A$$. Faraday's law then reads $$\nabla\times\left(\vec E+\partial_t\vec A\right)=0$$, so the bracket is a gradient:

$$
\vec B=\nabla\times\vec A,\qquad \vec E=-\nabla V-\frac{\partial\vec A}{\partial t}.
$$

These satisfy the two homogeneous Maxwell equations automatically. The other two become equations for $$V$$ and $$\vec A$$:

$$
\nabla^2V+\frac{\partial}{\partial t}(\nabla\cdot\vec A)=-\frac\rho{\epsilon_0},
$$

$$
\left(\nabla^2-\frac1{c^2}\frac{\partial^2}{\partial t^2}\right)\vec A-\nabla\left(\nabla\cdot\vec A+\frac1{c^2}\frac{\partial V}{\partial t}\right)=-\mu_0\vec J .
$$

Four functions replace six, but the equations are coupled. Choosing a gauge decouples them.

## Gauge transformations

For any function $$\Lambda(\vec r,t)$$,

$$
\vec A\to\vec A+\nabla\Lambda,\qquad V\to V-\frac{\partial\Lambda}{\partial t}
$$

leaves $$\vec E$$ and $$\vec B$$ unchanged. The physics lives in the fields; the potentials carry a redundancy we can fix for convenience.

## Coulomb gauge

Choose $$\nabla\cdot\vec A=0$$. Then

$$
\nabla^2V=-\frac\rho{\epsilon_0},
$$

so $$V$$ is the instantaneous Coulomb potential of the present charge distribution. This looks acausal, but $$V$$ alone is not measurable: $$\vec E$$ also involves $$\partial_t\vec A$$, and the combination respects causality. The equation for $$\vec A$$ remains awkward:

$$
\left(\nabla^2-\frac1{c^2}\frac{\partial^2}{\partial t^2}\right)\vec A=-\mu_0\vec J+\frac1{c^2}\nabla\frac{\partial V}{\partial t}.
$$

## Lorenz gauge

Choose $$\nabla\cdot\vec A+\dfrac1{c^2}\dfrac{\partial V}{\partial t}=0$$. Both equations become wave equations with sources:

$$
\Box^2V=-\frac\rho{\epsilon_0},\qquad \Box^2\vec A=-\mu_0\vec J,\qquad
\Box^2=\nabla^2-\frac1{c^2}\frac{\partial^2}{\partial t^2}.
$$

This treats $$V$$ and $$\vec A$$ on the same footing and is the natural choice for relativity and radiation (the section on [retarded potentials and radiation]({{ '/teaching/emt/radiation/' | relative_url }})). The condition does not fix $$\Lambda$$ completely: any further $$\Lambda$$ with $$\Box^2\Lambda=0$$ keeps it.

<div class="eq-demo" data-demo="gauge-compare"></div>

{% include find-page.html slug="demo-gauge-compare" %}
*What you are seeing:* The same plane wave described in two gauges: the potentials differ, the fields don't.

*How it works:* the model and the equations behind it are explained on the page [Demo: one wave in two gauges]({{ found_page.url | relative_url }}).

## Going deeper

- Gauge invariance and charge conservation are tied: the coupling $$\int(\rho V-\vec J\cdot\vec A)$$ changes by a total derivative under a gauge transformation only if $$\partial_t\rho+\nabla\cdot\vec J=0$$.
- In quantum mechanics a gauge transformation also multiplies the wavefunction by $$e^{iq\Lambda/\hbar}$$. Requiring this local phase freedom is the modern starting point of electrodynamics (and of the Standard Model).
- The Coulomb gauge separates the instantaneous Coulomb interaction from the transverse radiation field; it is the usual gauge for quantizing the field (Jackson §6.3).

## Exercises

1. For what $$\alpha$$ is $$\vec A=\alpha x\hat x+2y\hat y-3z\hat z$$ in the Coulomb gauge?
2. $$V=0$$ and $$\vec A=-\dfrac{1}{4\pi\epsilon_0}\dfrac{qt}{r^2}\hat r$$. Find the fields and sources, and a gauge function that brings the potentials to a familiar form.
3. $$V=0$$ and $$\vec A=A_0\cos(kz-\omega t)\hat x$$. Which gauge conditions hold? Find $$\vec E$$ and $$\vec B$$.
4. $$V=0$$ and $$\vec A=A_0\sin(kx-\omega t)\hat y$$. Find $$\langle\vec S\rangle$$.
5. Find $$\vec B$$ for $$\vec A=k(y\hat x-x\hat y)$$. Is it in the Coulomb gauge?
6. When does a gauge transformation preserve the Lorenz condition?

<details markdown="1">
<summary>Answers</summary>

1. $$\nabla\cdot\vec A=\alpha+2-3=0$$, so $$\alpha=1$$.
2. $$\vec B=0$$ and $$\vec E=-\partial_t\vec A=\dfrac{q}{4\pi\epsilon_0r^2}\hat r$$: a point charge, $$\rho=q\delta^3(\vec r)$$, $$\vec J=0$$. The gauge function $$\Lambda=-\dfrac{1}{4\pi\epsilon_0}\dfrac{qt}{r}$$ gives $$V=q/4\pi\epsilon_0r$$ and $$\vec A=0$$.
3. Both: $$\nabla\cdot\vec A=0$$ and $$\partial_tV=0$$. $$\vec E=-A_0\omega\sin(kz-\omega t)\hat x$$ and $$\vec B=-A_0k\sin(kz-\omega t)\hat y$$, a plane wave along $$+z$$.
4. $$\vec E=A_0\omega\cos(\cdot)\hat y$$ and $$\vec B=A_0k\cos(\cdot)\hat z$$, so $$\langle\vec S\rangle=\dfrac{A_0^2\omega k}{2\mu_0}\hat x$$.
5. $$\vec B=-2k\hat z$$; yes, $$\nabla\cdot\vec A=0$$.
6. If and only if $$\Box^2\Lambda=0$$.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
