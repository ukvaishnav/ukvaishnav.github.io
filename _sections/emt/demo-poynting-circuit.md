---
title: "Demo: where the energy flows in a circuit"
layout: course-section
parent: conservation-laws
---

This page explains the Poynting-vector picture in the section on conservation laws. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="poynting-circuit"></div>

## What is shown

A battery is connected to a resistor $$R$$ by two long parallel wires with total resistance $$R_w$$. The current is $$I=V/(R+R_w)$$. Between the wires there is an electric field (from the potential difference across the gap) and a magnetic field (from the current), perpendicular to each other and to the line joining the battery and the resistor. Their cross product, the **Poynting vector** $$\vec S=\vec E\times\vec B/\mu_0$$, points from the battery to the resistor, and integrating it over the cross-section of the gap gives the power

$$
P(x)=V_g(x)\,I ,
$$

where $$V_g(x)=V-IR_w\,x/\ell$$ is the voltage across the gap at position $$x$$ along the wires. The orange arrows have a length proportional to $$P(x)$$.

If the wires have resistance there is also a component of the electric field along the wire, so the Poynting vector has a small component *into* the wire surface. That sideways flow supplies the Joule heating: its total equals $$I^2R_w$$, and the power in the gap falls from $$VI$$ at the battery to $$I^2R$$ at the resistor. The blue arrows show the flow into the wires.

The readout checks the books: $$VI=I^2R_w+I^2R$$.

## Things to try

- **Ideal wires.** Set $$R_w=0$$: the arrows have equal length and no energy enters the wires. Energy is carried by the *fields* in the empty space, not by the electrons in the wire.
- **Resistive wires.** Increase $$R_w$$ and watch the power in the gap decay along the line as energy leaks into the wire.
- **Direction.** Nothing changes if the battery is reversed: the current and the field both reverse, so $$\vec S$$ stays pointing toward the load.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
