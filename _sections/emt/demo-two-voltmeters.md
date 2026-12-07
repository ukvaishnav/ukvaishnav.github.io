---
title: "Demo: two voltmeters, one pair of points"
layout: course-section
parent: induction
---

This page explains the apparent paradox in the section on electromagnetic induction. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="two-voltmeters"></div>

## What is shown

A ring contains two resistors $$R_1$$ (upper arc) and $$R_2$$ (lower arc) and surrounds a region of changing magnetic flux. Two voltmeters are connected to the same two points $$a$$ and $$b$$ on the ring, one with its leads passing over the top and the other under the bottom, so that neither meter's circuit encloses the flux.

Faraday's law gives an EMF $$\mathcal E=-d\Phi/dt$$ around the ring, which drives the current

$$
I=\frac{\mathcal E}{R_1+R_2}.
$$

The upper meter, together with the upper arc, forms a loop that encloses no flux, so it reads the potential drop across $$R_1$$: $$V_1=IR_1$$. The lower meter, with the lower arc, also encloses no flux and reads $$V_2=-IR_2$$ with the opposite sign, because the current runs the other way through $$R_2$$ as seen from $$a$$ to $$b$$. Their difference is

$$
V_1-V_2=I(R_1+R_2)=\mathcal E .
$$

## Why this is not a paradox

With a non-conservative electric field, $$\oint\vec E\cdot d\vec l\neq0$$ and "the potential difference between $$a$$ and $$b$$" depends on the path. The meters measure $$\int\vec E\cdot d\vec l$$ along *their own leads*. The result is a property of the whole circuit including the meters, not of the two points alone.

## Things to try

- **Equal resistors.** Both meters read $$\pm\mathcal E/2$$.
- **One very small resistor.** The meter across it reads nearly zero, the other nearly the whole EMF.
- **Flux off.** Set the EMF to its minimum: both readings fall in proportion, and the potential becomes path independent again.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
