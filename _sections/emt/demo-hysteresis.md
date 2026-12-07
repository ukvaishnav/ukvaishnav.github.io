---
title: "Demo: a hysteresis loop"
layout: course-section
parent: magnetic-materials
---

This page explains the model behind the hysteresis demo in the section on magnetic materials. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="hysteresis"></div>

## What is shown

The applied field is swept as $$H=H_{\max}\sin\phi$$ and the plot shows the magnetization $$M$$ against $$H$$. This is a **phenomenological model**, not a calculation from microscopic physics.

For a rising field, $$M$$ relaxes toward the ascending branch, for a falling field toward the descending branch:

$$
M_{\uparrow}(H)=M_s\tanh\frac{H-H_c}{w},\qquad M_{\downarrow}(H)=M_s\tanh\frac{H+H_c}{w},
$$

where $$H_c$$ is the coercive field and $$w$$ sets how sharply the magnetization switches. The magnetization never moves against the sweep direction, so after the first rise it traces the same loop cycle after cycle. On the first quarter cycle, starting from the demagnetized state, it follows a **virgin curve** $$M_s\tanh[H/(H_c+w)]$$.

## Energy lost per cycle

The work done by the source on a unit volume in changing $$B=\mu_0(H+M)$$ is $$\mu_0H\,dH+\mu_0H\,dM$$. The first term integrates to zero over a cycle, so the energy dissipated per cycle is

$$
W=\mu_0\oint H\,dM,
$$

the area of the loop in the $$(H,\mu_0M)$$ plane. The demo accumulates $$H\,dM$$ over each cycle and shows the result of the last complete cycle. For a loop that is nearly rectangular, with $$M$$ jumping from $$-M_s$$ to $$M_s$$ at $$H_c$$, the area is $$4\mu_0H_cM_s$$.

## Things to try

- **Soft and hard.** Reduce $$H_c$$ to $$0.05$$ (a soft magnet, for transformer cores) and compare the area with $$H_c=0.8$$ (a hard magnet, for permanent magnets).
- **Minor loops.** Lower $$H_{\max}$$ below $$H_c$$ and see that the magnet hardly switches at all.
- **Saturation.** Increase $$H_{\max}$$: the loop's width stops growing once $$M$$ saturates at $$M_s$$, but the loss keeps rising only through the tails.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
