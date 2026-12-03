---
title: "How the heat-bath demo works"
layout: course-section
parent: equipartition
---

This page explains the second simulation in the section on the equipartition theorem: 500 particles in a potential well, kept at temperature $T$ by a heat bath. It covers the model, the Langevin equation that represents the bath, the algorithm that integrates it, and what the charts show. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="potential-well"></div>

## The model

Each of $M = 500$ particles moves in one dimension with the Hamiltonian

$$
H = \frac{p^2}{2m} + V(q), \qquad V(q) = \tfrac{1}{2}\lvert q\rvert^{\alpha} ,
$$

with $m = 1$. The exponent $\alpha$ is set by a slider (from 1 to 8). The particles do **not** interact with each other. Instead, each is in contact with a heat bath at temperature $T$.

Since the particles are independent, the 500 of them are simply 500 copies of the same system: an **ensemble**. Averaging over them at one instant is an ensemble average, exactly as described in the section on internal energy.

## The predictions

From the generalised equipartition theorem, the kinetic and potential energies of each particle in equilibrium are

$$
\left\langle \frac{p^2}{2m} \right\rangle = \tfrac{1}{2}k_BT, \qquad \langle V \rangle = \frac{k_BT}{\alpha} .
$$

The same result follows directly from the Boltzmann distribution, which gives the probability density of finding a particle at position $q$:

$$
P(q) \propto e^{-V(q)/k_BT} .
$$

<details>
<summary>Calculating ⟨V⟩ from the Boltzmann distribution</summary>

With $\beta = 1/k_BT$,

$$
\langle V \rangle = \frac{\int_{-\infty}^{\infty} V\,e^{-\beta V}\,dq}{\int_{-\infty}^{\infty} e^{-\beta V}\,dq}
= -\frac{\partial}{\partial\beta}\ln Z_q,
\qquad
Z_q = \int_{-\infty}^{\infty} e^{-\beta \lvert q\rvert^{\alpha}/2}\,dq .
$$

Substituting $u = \beta^{1/\alpha} q$ shows that $Z_q = C\,\beta^{-1/\alpha}$, where $C$ does not depend on $\beta$. Hence $\ln Z_q = \ln C - \tfrac{1}{\alpha}\ln\beta$, and

$$
\langle V \rangle = \frac{1}{\alpha\beta} = \frac{k_BT}{\alpha} .
$$

</details>

The dashed lines in the energy chart are these two predictions; the dashed curve on the histogram is $P(q)$.

## Modelling the heat bath: the Langevin equation

A heat bath is a very large system (a surrounding gas or liquid, say) that exchanges energy with our particle. We do not simulate the bath itself. Instead we replace its effect by two forces:

1. a **friction** force $-\gamma p$, which removes energy from the particle, and
2. a **random force** $\xi(t)$, which kicks the particle at random and feeds energy in.

Adding these to Newton's equations gives the **Langevin equation**:

$$
\frac{dq}{dt} = \frac{p}{m}, \qquad
\frac{dp}{dt} = -V'(q) - \gamma p + \xi(t) .
$$

The random force has zero average and no memory: its values at different times are uncorrelated,

$$
\langle \xi(t) \rangle = 0, \qquad \langle \xi(t)\,\xi(t') \rangle = 2\gamma m k_BT\,\delta(t - t') .
$$

The strength of the random kicks is tied to the friction and to the temperature. This is the **fluctuation–dissipation relation**: friction and random kicks both come from collisions with the molecules of the bath, so they are not independent. It is exactly this balance that makes the particle settle into the Boltzmann distribution at temperature $T$, whatever state it starts in. With too little noise the particle would cool below $T$; with too much it would heat above it. We will derive this when we study non-equilibrium statistical mechanics and the Fokker–Planck equation.

The friction coefficient $\gamma$ (the slider "coupling to the bath") sets how fast the particles exchange energy with the bath. The time to reach equilibrium is of order $1/\gamma$, but the final state does not depend on $\gamma$ at all.

## The algorithm

The Langevin equation is integrated in time steps of $\Delta t = 0.01$ using a scheme known as **BAOAB**. Each step is split into five parts, each of which can be solved exactly on its own:

| Part | Name | Update |
|---|---|---|
| B | half kick | $p \to p + \tfrac{1}{2}\Delta t\,F(q)$ |
| A | half drift | $q \to q + \tfrac{1}{2}\Delta t\,p/m$ |
| O | bath | $p \to c_1\,p + \sqrt{(1 - c_1^2)\,m k_BT}\;\eta$ |
| A | half drift | $q \to q + \tfrac{1}{2}\Delta t\,p/m$ |
| B | half kick | $p \to p + \tfrac{1}{2}\Delta t\,F(q)$ |

Here $F(q) = -V'(q) = -\tfrac{\alpha}{2}\lvert q\rvert^{\alpha - 1}\operatorname{sgn}(q)$ is the force from the potential, $c_1 = e^{-\gamma\Delta t}$, and $\eta$ is a fresh random number from a Gaussian distribution with mean 0 and variance 1.

The B and A parts are the ordinary Newtonian motion, split symmetrically (this is the same splitting as the velocity-Verlet method). The O part is the effect of the bath alone. Without the potential, the Langevin equation for $p$ can be solved exactly over a time $\Delta t$: the friction shrinks the momentum by the factor $c_1 = e^{-\gamma\Delta t}$, and the random force adds a Gaussian kick whose variance, $(1 - c_1^2)\,mk_BT$, is exactly what keeps $\langle p^2 \rangle = mk_BT$ once the momentum has reached equilibrium.

Splitting the step this way, with the bath in the middle, makes the simulated positions follow the Boltzmann distribution very accurately even for a fairly large time step.

The Gaussian random numbers are produced from pairs of uniform random numbers $u_1, u_2 \in (0, 1)$ by the **Box–Muller** formula,

$$
\eta = \sqrt{-2\ln u_1}\,\cos(2\pi u_2) .
$$

## What the charts show

**Energy chart.** At every frame the simulation computes the averages over all 500 particles,

$$
\overline{\text{KE}} = \frac{1}{M}\sum_{i=1}^{M} \frac{p_i^2}{2m}, \qquad
\overline{V} = \frac{1}{M}\sum_{i=1}^{M} V(q_i) .
$$

These ensemble averages fluctuate because $M$ is finite. In equilibrium the spread of $p^2/2m$ about its average is $k_BT/\sqrt{2}$, so the average over 500 particles fluctuates by about $(k_BT/\sqrt{2})/\sqrt{500} \approx 0.03\,k_BT$. To make the trend clearer, each curve is smoothed with an exponential moving average, $s \to s + 0.15\,(\text{new value} - s)$, applied once per frame.

**Histogram.** The positions are sorted into 41 equal bins between $-q_{\max}$ and $q_{\max}$, where $V(q_{\max}) \approx 6k_BT$. A particle is very unlikely to be outside this range in equilibrium, since $e^{-6} \approx 0.0025$. The bar heights are smoothed over frames in the same way (factor 0.1). The dashed curve is $e^{-V(q)/k_BT}$, normalised so that it predicts the expected number of particles in each bin. The vertical scale is fixed by this curve, so it stays put while the histogram changes; bars taller than the panel, such as the two spikes of the displaced starting state, are cut off at the top. The faint grey curve in the background is the potential $V(q)$.

As in the other demo, the time axis always shows the whole run: when the chart fills up, every other point is dropped and points are recorded half as often from then on.

## Starting states

- **Displaced, at rest.** Every particle starts at rest at $q = \pm q_0$, with the sign chosen at random, where $V(q_0) = 3k_BT$, that is $\lvert q_0\rvert = (6k_BT)^{1/\alpha}$. All the energy is potential, and there is four times too much of it for $\alpha = 4$.
- **At the bottom, at rest.** Every particle starts at $q = 0$, $p = 0$, with no energy at all. The bath must heat the particles up.

### Why the averages oscillate at first

In the displaced start every particle has the same energy and they all begin moving at the same moment, so they swing back and forth together. The average kinetic and potential energies then oscillate in step with the particles. Two effects make the oscillation die away:

1. **Dephasing.** The random kicks from the bath soon give each particle a slightly different energy. Unless $\alpha = 2$, the period of oscillation in the well depends on the energy, so the particles drift out of step with each other. Their individual oscillations then average out.
2. **Relaxation.** The bath removes the excess energy on a time scale of about $1/\gamma$.

For $\alpha = 2$ every particle has the same period, so dephasing comes only from the random kicks, and the oscillations last noticeably longer. Try it.

## Limitations

- **Time step.** For large $\alpha$ and high temperature the well becomes very steep, the particles oscillate fast, and the fixed step $\Delta t = 0.01$ becomes less accurate. Over the range of the sliders the error in the averages is well below the statistical fluctuations.
- **The bath is a model.** The Langevin equation does not describe how any particular bath works; it captures only the two essential effects of one, friction and random kicks, in the right balance. For equilibrium properties that is all that matters.

## Exercises

1. Show that, with no potential, the O step leaves the distribution of $p$ unchanged if $p$ is already Gaussian with variance $mk_BT$.
2. Using the Boltzmann distribution, show that $\langle q^2 \rangle = k_BT/k$ for the harmonic potential $V = \tfrac{1}{2}kq^2$.
3. For $\alpha = 1$, find $\langle \lvert q\rvert \rangle$ in equilibrium. Check your answer against the width of the histogram.
4. Explain why changing $\gamma$ changes how fast the system reaches equilibrium but not the final averages.
5. Suppose the random force were removed ($T = 0$ noise) but the friction kept. What would the system do, and what would the histogram look like at long times?

<details>
<summary>Answers</summary>

1. If $p$ has variance $mk_BT$, then $c_1p$ has variance $c_1^2\,mk_BT$, and adding an independent Gaussian with variance $(1-c_1^2)\,mk_BT$ gives total variance $mk_BT$. A sum of Gaussians is Gaussian, with mean 0, so the distribution is unchanged.
2. $P(q) \propto e^{-kq^2/2k_BT}$ is a Gaussian with variance $k_BT/k$.
3. $P(q) \propto e^{-\lvert q\rvert/2k_BT}$, an exponential distribution in $\lvert q\rvert$ with mean $\langle \lvert q\rvert \rangle = 2k_BT$. (Consistent with $\langle V \rangle = \tfrac{1}{2}\langle\lvert q\rvert\rangle = k_BT = k_BT/\alpha$.)
4. The equilibrium distribution, $e^{-H/k_BT}$, contains only the temperature. The friction and the noise strength enter it only through their ratio, which the fluctuation–dissipation relation fixes in terms of $T$.
5. Friction alone removes energy steadily, so every particle spirals down to $q = 0$, $p = 0$: the system cools to zero temperature, and the histogram becomes a single spike at the centre.

</details>

<script src="{{ '/assets/js/demos.js' | relative_url }}" defer></script>
