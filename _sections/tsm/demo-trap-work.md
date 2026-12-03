---
title: "How the single-bead demo works"
layout: course-section
parent: work-and-heat
---

This page explains the simulation of a bead in a stiffening optical trap, used in the section on work and heat: the model, how work and heat are measured in each run, where the "slow value" of the work comes from, and what the charts show. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="trap-work"></div>

## The model

A single bead of mass $m$ moves in one dimension in a harmonic trap whose stiffness $k(t)$ we control:

$$
H(x, p; k) = \frac{p^2}{2m} + \tfrac{1}{2}k\,x^2 .
$$

The bead is in water at temperature $T$, which acts as a heat bath. As in the heat-bath demo on the equipartition page, the effect of the water is modelled by a friction force and random kicks, so the bead obeys the **Langevin equation**

$$
\frac{dx}{dt} = \frac{p}{m}, \qquad
\frac{dp}{dt} = -k(t)\,x - \gamma p + \xi(t) ,
$$

where the random force $\xi(t)$ has zero average and strength fixed by the fluctuation–dissipation relation, $\langle \xi(t)\xi(t') \rangle = 2\gamma m k_BT\,\delta(t - t')$. (See the page on the heat-bath demo for more on this equation.)

The simulation uses units in which $m = 1$, $k_BT = 1$ and the initial stiffness is $k_1 = 1$.

### The protocol

Each run starts with the bead in equilibrium in the trap of stiffness $k_1$: its position and momentum are drawn from the Boltzmann distribution, which for a harmonic trap means independent Gaussians with

$$
\langle x^2 \rangle = \frac{k_BT}{k_1}, \qquad \langle p^2 \rangle = mk_BT .
$$

The stiffness is then increased **linearly in time** from $k_1$ to $k_2$ over a duration $\tau$:

$$
k(t) = k_1 + (k_2 - k_1)\,\frac{t}{\tau}, \qquad 0 \le t \le \tau .
$$

The run ends at $t = \tau$. The duration $\tau$ (from 0.1 to 50), the ratio $k_2/k_1$ and the friction $\gamma$ are set by the sliders.

## Work and heat in a single run

The energy of the bead can change in two ways, and these define work and heat for a single run.

**Work.** The stiffness $k$ is the variable we control from outside, like the position of a piston. When we change it by $dk$, the bead's energy changes by

$$
\text{đ}W = \frac{\partial H}{\partial k}\,dk = \tfrac{1}{2}x^2\,dk ,
$$

evaluated at the bead's position at that moment. Over the whole run,

$$
W = \int_{k_1}^{k_2} \tfrac{1}{2}x^2\,dk .
$$

Since $x$ is different in every run, so is $W$. Note that $W$ here is the work done **on** the bead (by whoever controls the laser), the opposite of the convention used for a gas elsewhere in the course.

**Heat.** The rest of the change in the bead's energy comes from the water: friction removes energy and the random kicks supply it. This is the heat $Q$ absorbed by the bead. Energy conservation in every run then gives

$$
\Delta U = W + Q ,
$$

where $U = H$ is the bead's energy. This is the first law for a single trajectory. Identifying work and heat in this way, run by run, is the starting point of **stochastic thermodynamics**.

## The slow and fast limits

Two limits can be worked out by hand. They are the reference values shown in the demo.

### Very slow stiffening

If $\tau$ is much longer than the time the bead takes to relax in the trap (a few times $1/\gamma$), the bead stays in equilibrium at all times: the process is quasi-static. The work done in each small step is then very close to its average,

$$
\text{đ}W = \tfrac{1}{2}\langle x^2 \rangle\,dk = \frac{k_BT}{2k}\,dk ,
$$

using equipartition, $\tfrac{1}{2}k\langle x^2 \rangle = \tfrac{1}{2}k_BT$, in the trap of the moment. Integrating,

$$
W_{\text{slow}} = \frac{k_BT}{2}\ln\frac{k_2}{k_1} .
$$

This is the dashed line on the histogram. For $k_2/k_1 = 4$ it is $k_BT\ln 2 \approx 0.693\,k_BT$.

Compare the isothermal compression of an ideal gas, where the work done *on* the gas is $Nk_BT\ln(V_1/V_2)$. The width of the region the bead explores is $\sqrt{\langle x^2 \rangle} \propto k^{-1/2}$, so

$$
W_{\text{slow}} = k_BT\ln\frac{\text{initial width}}{\text{final width}} ,
$$

exactly the result for a one-dimensional "gas" of a single particle compressed isothermally. Its energy $\langle U \rangle = k_BT$ (one half from $p$, one half from $x$) is the same at the start and the end, so all the work done on the bead leaves as heat to the water: $\langle Q \rangle = -W_{\text{slow}}$.

### Very fast stiffening

If $\tau$ is very short, the trap is stiffened before the bead has time to move. Its position $x_0$ is the same throughout, and

$$
W_{\text{fast}} = \tfrac{1}{2}(k_2 - k_1)\,x_0^2,
\qquad
\langle W_{\text{fast}} \rangle = \tfrac{1}{2}(k_2 - k_1)\frac{k_BT}{k_1} .
$$

For $k_2/k_1 = 4$ this is $1.5\,k_BT$. The average work is larger than in the slow process. The excess is not stored: once the run ends, the bead relaxes in the new trap and gives the extra energy to the water as heat. Intermediate durations give averages between these two limits.

### Fluctuations

In the fast limit, $W = \tfrac{1}{2}(k_2 - k_1)x_0^2$ with $x_0$ Gaussian, so $W$ has a broad, skewed distribution whose standard deviation, $\sqrt{2}\,\langle W \rangle$, is larger than its average. In about half of the runs the work is below the slow value, even though the average is more than twice as large.

In the slow limit, the work in each run is the sum of very many small, nearly independent contributions, so its fluctuations average out and the histogram narrows around $W_{\text{slow}}$.

## Many beads at once

With "Beads per run" set to $N > 1$, each run stiffens the trap on $N$ independent beads at once, and the histogram shows the work **per bead**, $W/N$. The average is unchanged, but the standard deviation of an average of $N$ independent values is smaller by a factor $\sqrt{N}$. For $N = 100$ the spread is a tenth of that for a single bead, and in a fast stiffening the chance that a run does less work than the slow value becomes negligibly small.

This is how the definite statements of thermodynamics emerge from fluctuating microscopic behaviour: for $N \sim 10^{23}$, the relative fluctuations are of order $10^{-12}$ and are never seen.

## The algorithm

The Langevin equation is integrated with the same **BAOAB** scheme as the heat-bath demo, with time step $\Delta t = 0.01$. Each time step for each bead does the following:

1. **Change the trap.** Raise the stiffness from $k$ to $k + \Delta k$ with the bead held where it is, and add the work $\tfrac{1}{2}x^2\,\Delta k$ to $W$.
2. **Move the bead** in the new trap by one BAOAB step (half kick, half drift, bath, half drift, half kick).
3. **Record the heat.** The energy change during step 2 is added to $Q$.

Step 3 includes the bath's contribution (the O part) and a very small numerical error from the B and A parts. Counting both as heat makes $\Delta U = W + Q$ hold exactly in the simulation, as it does in nature.

The simulation runs many beads at once: 400 single-bead runs at a time for $N = 1$, and 1000 or 4000 beads (100 or 40 runs) for $N = 10$ or 100. When they finish, the work of each run is added to the histogram and a new batch starts from fresh equilibrium states. The histogram keeps the most recent 40 000 runs.

## What the charts show

- **The trap** (top left): the current potential $\tfrac{1}{2}kx^2$ and the positions of 40 of the beads, with the bead that is tracked in the chart below it highlighted.
- **Energy bookkeeping** (bottom left): $W$, $Q$ and $\Delta U = U - U_0$ for the highlighted bead during the most recently completed run, plotted against time.
- **Work histogram** (right): the work per bead in each completed run, with the slow value (dashed) and the average of all runs so far (solid).

The speed control sets how much simulated time passes per second of real time: at 1× (the default), a run with $\tau = 1$ takes one second. Slow stiffenings ($\tau$ near 50) are worth watching at a higher speed.

## Exercises

1. Show that in a very slow stiffening the average heat absorbed by the bead is $\langle Q \rangle = -\tfrac{1}{2}k_BT\ln(k_2/k_1)$. Where does this energy go?
2. In the fast limit, show that the standard deviation of $W$ is $\sqrt{2}$ times its mean. (For a Gaussian $x$ with variance $\sigma^2$, $\langle x^4 \rangle = 3\sigma^4$.)
3. For $k_2/k_1 = 4$, find the probability that a fast stiffening does less work than $W_{\text{slow}}$. Compare with the demo.
4. What happens to the work if the trap is *weakened* instead, from $k_1$ to $k_1/4$? Is the work positive or negative? (You can think about it before trying it: the demo only stiffens the trap.)
5. Explain why the histogram for $N = 100$ beads per run is about ten times narrower than for $N = 1$.

<details markdown="1">
<summary>Answers</summary>

1. The energy $\langle U \rangle = k_BT$ is the same at the start and the end, so $\langle Q \rangle = -W_{\text{slow}}$: the work done on the bead is passed on to the water as heat, as in an isothermal compression of a gas.
2. $\langle x_0^4 \rangle = 3\sigma^4$ with $\sigma^2 = k_BT/k_1$, so $\langle W^2 \rangle = \tfrac{1}{4}(k_2-k_1)^2 \cdot 3\sigma^4$ and $\text{Var}(W) = \tfrac{1}{4}(k_2-k_1)^2 \cdot 2\sigma^4 = 2\langle W \rangle^2$.
3. We need $\tfrac{3}{2}x_0^2 < \ln 2$ (in units with $k_BT = k_1 = 1$), that is $\lvert x_0 \rvert < 0.680$. For a standard Gaussian this has probability about 0.50, as the demo shows.
4. Now $dk < 0$, so $\text{đ}W = \tfrac{1}{2}x^2\,dk < 0$ in every step: the work done on the bead is negative, meaning the bead does work on the laser. In the slow limit $W = \tfrac{1}{2}k_BT\ln(1/4) = -k_BT\ln 2$, the analogue of an isothermal expansion.
5. The work per bead is an average of 100 independent values, so its standard deviation is smaller by $\sqrt{100} = 10$.

</details>

<script src="{{ '/assets/js/demos.js' | relative_url }}" defer></script>
