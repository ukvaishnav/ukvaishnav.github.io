---
title: "Demo: the Ehrenfest urn"
layout: course-section
parent: boltzmann-entropy
---

This page explains the simulation in the section on counting microstates and Boltzmann's entropy. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="ehrenfest-urn"></div>

## The model

The simulation is a version of the **Ehrenfest urn model**, introduced by Paul and Tatiana Ehrenfest in 1907 to show how irreversible behaviour can arise from rules that have no preferred direction in time. Originally it was described with two urns and numbered balls; here the urns are the two halves of a box and the balls are molecules.

There are $N$ molecules, each in either the left or the right half. One step of the simulation is:

1. Choose one of the $N$ molecules at random, each with probability $1/N$.
2. Move it to the other half.

That is all. The positions drawn inside each half are random and only for display; the model keeps track of nothing but which half each molecule is in.

This is a crude stand-in for real molecular motion, in which molecules wander back and forth through the middle of the box. It keeps the essential feature: the rule treats every molecule the same, and has no bias towards either half.

## What is measured

The macrostate is the number $n$ of molecules in the left half. The number of microstates with $n$ molecules on the left is

$$
W(n) = \binom{N}{n},
$$

out of $2^N$ microstates in all. The charts show:

- **Molecules in the left half**, $n$, against the number of steps. The dashed line is $N/2$; the shaded band is $N/2 \pm \sqrt{N}/2$, one standard deviation of the binomial distribution.
- **Entropy**, $S/k_B = \ln W(n)$, divided by its maximum value $\ln W(N/2)$. It starts at zero when all molecules are on one side, since $W(N) = 1$.
- **How often each $n$ occurs.** The bars count, for each value of $n$, the fraction of steps the system has spent there, starting from the first time $n$ reaches $N/2$ (so that the approach from the initial state is not included). The dots show the binomial probabilities $W(n)/2^N$. For large $N$ the horizontal axis is zoomed to $\pm 4.5$ standard deviations around $N/2$, and neighbouring values of $n$ may be grouped into one bar.

The line of numbers below the charts gives the current step, the number of times the system has returned to having all molecules on one side, the probability $W(n)/2^N$ of the current macrostate, and the entropy.

The binomial coefficients are calculated from logarithms of factorials, $\ln W(n) = \ln N! - \ln n! - \ln(N - n)!$, so that they do not overflow even for $N = 1000$.

## Why the histogram matches the binomial distribution

In the long run, every one of the $2^N$ microstates is visited equally often. To see this, note that the rule is symmetric: the probability of moving from any microstate to a neighbouring one (differing in one molecule) is $1/N$, the same as for the reverse move. A random process with symmetric transition probabilities, in which every state can eventually be reached, spends equal time in every state. So the fraction of time spent with $n$ molecules on the left is $W(n)/2^N$, which is the microcanonical postulate in action.

The **average drift** also follows from counting. When there are $n$ molecules on the left, the next step moves one to the right with probability $n/N$ and one to the left with probability $(N - n)/N$. The expected change in $n$ is

$$
\langle \Delta n \rangle = \frac{N - n}{N} - \frac{n}{N} = -\frac{2}{N}\left(n - \frac{N}{2}\right) .
$$

The system is pulled towards $N/2$ in proportion to how far it is from it, not by any force but because there are more molecules on the crowded side to choose from. On average, $n - N/2$ decays as $(1 - 2/N)^t \approx e^{-2t/N}$, so the approach to equilibrium takes about $N/2$ steps.

## Recurrence

By the same symmetry, the average time between visits to any particular microstate is $2^N$ steps. The macrostate "all on one side" contains two microstates (all left, all right), so it recurs about every $2^{N-1}$ steps.

- For $N = 10$, this is about 500 steps: set a high speed and watch the counter of returns to all on one side.
- For $N = 20$, it is about $5 \times 10^5$ steps, which takes a while even at the highest speed.
- For $N = 100$, it is about $6 \times 10^{29}$ steps. At 20 000 steps per second, that is about $10^{18}$ years, roughly $10^8$ times the age of the universe.

## Things to try

- **All on the left, $N = 100$.** Watch $n$ fall towards 50 and the entropy rise to near its maximum within a few hundred steps, then fluctuate slightly.
- **$N = 10$ against $N = 1000$.** The fluctuations in $n$ are about $\sqrt{N}/2$ molecules, so relative to $N/2$ they shrink as $1/\sqrt N$. For $N = 1000$ the entropy curve looks flat at its maximum.
- **The entropy can decrease.** For small $N$, the entropy dips visibly and often. The second law is a statement about overwhelming probability, and for small systems "overwhelming" is not very strong.
- **A random start.** Choose "a random split": the system starts near equilibrium, and the histogram builds up from the first step.

<script src="{{ '/assets/js/demos.js' | relative_url }}" defer></script>
