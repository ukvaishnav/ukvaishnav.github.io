---
title: "Demo: energy bookkeeping in an RC circuit"
layout: course-section
parent: capacitors
---

This page explains the curves in the section on capacitors. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="rc-energy"></div>

## What is shown

A capacitor $$C$$ is charged from a battery $$V_0$$ through a resistor $$R$$, or discharged through it. With $$\tau=RC$$:

$$
\text{charging:}\quad V_C=V_0\,(1-e^{-t/\tau}),\qquad I=\frac{V_0}{R}\,e^{-t/\tau},
$$
$$
\text{discharging:}\quad V_C=V_0\,e^{-t/\tau},\qquad I=\frac{V_0}{R}\,e^{-t/\tau}\ (\text{opposite direction}).
$$

**Energy bookkeeping while charging**, in units of $$CV_0^2$$:

- Work done by the battery: $$\displaystyle\int V_0I\,dt=CV_0^2\,(1-e^{-t/\tau})$$.
- Energy stored in the capacitor: $$\tfrac12CV_C^2=\tfrac12CV_0^2\,(1-e^{-t/\tau})^2$$.
- Heat in the resistor: $$\displaystyle\int I^2R\,dt$$, which equals the difference of the other two.

At $$t\to\infty$$ the battery has done work $$CV_0^2$$, the capacitor stores $$\tfrac12CV_0^2$$ and the resistor has dissipated $$\tfrac12CV_0^2$$. The result does not depend on $$R$$: a smaller $$R$$ gives a larger current for a shorter time and the same heat.

While discharging, the stored energy $$\tfrac12CV_0^2$$ is all dissipated in the resistor.

The time slider is in units of $$RC$$; the sliders for $$R$$ and $$C$$ only change the time-constant shown in the readout, because all the curves are plotted against $$t/RC$$.

## Things to try

- **Half the work is lost.** At large $$t$$, check that the heat curve levels off at half the battery curve.
- **Increase $$R$$.** Nothing changes in the plots; only the time constant in the readout grows. Efficiency does not depend on $$R$$ for a fixed voltage step (the section on capacitors explains how to improve it with a slowly rising voltage).
- **Discharging.** Switch the process and compare the heat with the energy stored at $$t=0$$.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
