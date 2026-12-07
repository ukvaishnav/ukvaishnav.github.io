---
title: "Demo: a rod on rails with R, C or L"
layout: course-section
parent: induction
---

This page explains the motion of the sliding rod in the section on electromagnetic induction. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="rod-rails"></div>

## What is shown

A rod of mass $$m$$ and length $$\ell$$ slides without friction on two rails in a uniform field $$B$$ perpendicular to the plane. It is given initial speed $$v_0$$ and then left alone. The circuit is closed by a resistor, a capacitor or an inductor. The motional EMF is $$B\ell v$$ and the magnetic force on the rod is $$-B\ell I$$, so

$$
m\,\frac{dv}{dt}=-B\ell\,I .
$$

**Resistor.** $$I=B\ell v/R$$, so $$v=v_0e^{-t/\tau}$$ with $$\tau=mR/(B\ell)^2$$. All the kinetic energy becomes heat.

**Capacitor.** With a small series resistance $$R_s$$ (the plot uses $$R_s=0.05\ \Omega$$), $$q=-m(v-v_0)/B\ell$$ from integrating the equation of motion, and the circuit equation $$B\ell v-q/C=R_s\,dq/dt$$ then gives

$$
v=v_\infty+(v_0-v_\infty)\,e^{-t/\tau_C},\qquad v_\infty=\frac{v_0}{1+(B\ell)^2C/m},\quad \tau_C=\frac{R_sC}{1+(B\ell)^2C/m}.
$$

The rod loses speed almost at once to $$v_\infty$$, then coasts at constant speed: the capacitor has charged until its voltage equals the EMF and no current flows.

**Inductor.** $$L\,dI/dt=B\ell v$$ gives $$m\,d^2v/dt^2=-(B\ell)^2v/L$$: simple harmonic motion with

$$
\omega=\frac{B\ell}{\sqrt{mL}},\qquad v=v_0\cos\omega t .
$$

Kinetic energy and magnetic energy $$\tfrac12LI^2$$ pass back and forth without loss.

## Things to try

- **Compare the three at equal $$B\ell$$.** The resistor is the only one that dissipates energy.
- **Large capacitance.** As $$C$$ grows, $$v_\infty\to0$$: a big capacitor looks like a short circuit for a sudden change and stops the rod.
- **Inductor.** Double $$L$$ and see the oscillation period grow by $$\sqrt2$$.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
