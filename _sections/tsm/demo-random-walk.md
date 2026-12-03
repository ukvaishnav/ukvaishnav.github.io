---
title: "Demo: random walkers"
layout: course-section
parent: random-walk
---

This page explains the simulation in the section on the random walk: what it computes, how, and where the theory curves come from. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="random-walk"></div>

## What is simulated

The simulation follows $M$ walkers (200, 2000 or 20 000) on a one-dimensional lattice. All start at $x = 0$. At each step, every walker moves one site to the left or to the right. The walkers do not interact, so they are $M$ independent copies of the same random process: an **ensemble**. Statistics over the walkers at a given step are ensemble averages.

There are two kinds of walk.

**Independent steps.** Each step is to the right with probability $p$ and to the left with probability $1 - p$, regardless of what happened before. This is the Markovian walk of the section on the random walk.

**Persistent steps.** The first step is to the left or right with probability $\tfrac12$. Every later step repeats the walker's previous step with probability $a$ and reverses it with probability $1-a$. This is the walk with one-step memory described in the section on random walks in two dimensions, with memory, and diffusion. With $a = \tfrac12$ it is the same as the unbiased walk with independent steps.

## The algorithm

Each walker's position is stored as an integer $x_i$, together with its last step $s_i = \pm1$. One step of the simulation is:

1. For each walker, draw a random number $u$ uniformly between 0 and 1.
2. Independent steps: $s_i = +1$ if $u < p$, otherwise $s_i = -1$.
   Persistent steps: $s_i$ keeps its previous value if $u < a$, otherwise $s_i \to -s_i$.
3. Update the position, $x_i \to x_i + s_i$.

After each step, the mean and variance of the positions are computed over all walkers:

$$
\bar x = \frac{1}{M}\sum_{i=1}^M x_i, \qquad \overline{x^2} - \bar x^{\,2} = \frac{1}{M}\sum_{i=1}^M x_i^2 - \bar x^{\,2} .
$$

The paths of the first 25 walkers are also stored, to draw the left-hand chart.

The "Speed" control sets how many steps are taken per second of real time. The simulation stops after the chosen number of steps; press Reset to start again.

## The theory curves

**Independent steps.** The dashed lines use the exact results

$$
\langle x_n \rangle = (2p-1)\,n, \qquad \operatorname{Var}(x_n) = 4p(1-p)\,n,
$$

and the histogram is compared with the exact distribution

$$
P(x_n = m) = \binom{n}{\frac{n+m}{2}}\, p^{(n+m)/2}(1-p)^{(n-m)/2},
$$

for $m$ with the same parity as $n$. The binomial coefficient is computed from logarithms of the gamma function, $\ln\binom{n}{k} = \ln\Gamma(n+1) - \ln\Gamma(k+1) - \ln\Gamma(n-k+1)$, because for 1600 steps the factorials themselves overflow.

**Persistent steps.** The mean is zero, and the variance (derived in the section on walks with memory, with $r = 2a - 1$) is

$$
\operatorname{Var}(x_n) = n\,\frac{1+r}{1-r} - \frac{2r(1-r^n)}{(1-r)^2} .
$$

There is no simple closed formula for the distribution, so the histogram is compared with a Gaussian of mean zero and this variance:

$$
P(x_n = m) \approx \frac{2}{\sqrt{2\pi\operatorname{Var}(x_n)}}\, e^{-m^2/2\operatorname{Var}(x_n)} .
$$

The factor 2 is there because only every other site can be occupied after $n$ steps. This approximation is poor for the first few steps but becomes very good once $n$ is much larger than the memory length $1/(1-\lvert r\rvert)$.

## The histogram

After $n$ steps, only sites whose parity matches $n$ can be occupied, so the histogram has one bar for each such site. When the distribution becomes wide, neighbouring occupied sites are grouped into a single bar, so that there are never more than about 60 bars; the theory curve is summed over the same groups. The horizontal range covers $4.5$ standard deviations on either side of the mean, and the vertical scale is fixed by the height of the theory curve, so the bars can be compared with it directly.

## Things to try

- **Fluctuations of the statistics.** With 200 walkers, the histogram and the variance curve are noisy; with 20 000 they follow the theory closely. The noise in a quantity averaged over $M$ independent walkers falls as $1/\sqrt{M}$: a hundred times more walkers gives ten times less noise.
- **Drift against spreading.** With $p = 0.6$, the mean grows as $0.2n$ while the spread grows as $\sqrt{0.96\,n}$. For small $n$ the walkers spread out more than they drift; after about 100 steps the drift clearly wins.
- **Strong bias.** With $p = 0.95$, the variance $4p(1-p)n = 0.19n$ is small and the histogram is a narrow peak moving steadily to the right. Nearly every walker steps right nearly every time.
- **Memory.** In persistent mode, compare $a = 0.2$ and $a = 0.8$. The variance grows linearly in both cases, with slope about $a/(1-a)$: 0.25 and 4.
- **Parity.** Set the number of steps to 100 and watch the histogram in the first few steps: only alternate sites are occupied.

<script src="{{ '/assets/js/demos.js' | relative_url }}" defer></script>
