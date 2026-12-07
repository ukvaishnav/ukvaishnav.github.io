---
title: Mean-field theory
layout: course-section
---

Exact solutions of the Ising model exist only in one and two dimensions. To get a picture of the transition in any dimension, Pierre Weiss in 1907 (before the Ising model existed) replaced the interaction of each spin with its fluctuating neighbours by an interaction with their **average**. The resulting theory is simple, predicts a phase transition with all the right qualitative features, and is quantitatively wrong in an instructive way.

## The mean-field approximation

Write each spin as its average plus a fluctuation, $\sigma_i = m + \delta\sigma_i$, with $m = \langle\sigma_i\rangle$ the same on every site. A bond is then

$$
\sigma_i\sigma_j = m^2 + m(\delta\sigma_i + \delta\sigma_j) + \delta\sigma_i\,\delta\sigma_j .
$$

The approximation is to **drop the last term**, the product of two fluctuations: we ignore the correlation between neighbours. Putting $\delta\sigma = \sigma - m$ back,

$$
\sigma_i\sigma_j \approx m(\sigma_i + \sigma_j) - m^2 .
$$

On a lattice where each site has $q$ neighbours there are $Nq/2$ bonds, and $\sum_{\langle ij\rangle}(\sigma_i + \sigma_j) = q\sum_i\sigma_i$. So

$$
H_{\text{MF}} = -(h + qJm)\sum_i\sigma_i + \frac{NqJ}{2}m^2 .
$$

The spins are now **independent**, each in an effective field

$$
h_{\text{eff}} = h + qJm,
$$

the applied field plus a **molecular field** $qJm$ produced by the neighbours. For a single spin in a field, $\langle\sigma\rangle = \tanh\beta h_{\text{eff}}$. But $\langle\sigma\rangle$ is $m$ itself, so $m$ must satisfy the **self-consistency equation**

$$
\boxed{\;m = \tanh\left[\beta(qJm + h)\right] .\;}
$$

## The transition

In zero field the equation is $m = \tanh(\beta qJm)$. It can be solved graphically, by looking for the crossings of the line $y = m$ with the curve $y = \tanh(\beta qJm)$. The slope of the curve at the origin is $\beta qJ$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/pt-mf-graphical.svg' | relative_url }}" alt="Three plots of the line y = m and the curve y = tanh of T_c m over T. Above T_c they cross only at zero. At T_c the curve is tangent to the line at zero. Below T_c there are two more crossings at plus and minus m_0">
  <figcaption>Graphical solution of the mean-field equation in zero field. Above $T_c$ the only solution is $m = 0$. Below $T_c$ the curve is steeper than the line at the origin, and two new solutions $\pm m_0$ appear; $m = 0$ (open circle) becomes unstable.</figcaption>
</figure>

- If $\beta qJ < 1$, the curve is less steep than the line, and the only solution is $m = 0$.
- If $\beta qJ > 1$, there are three solutions, $0$ and $\pm m_0$.

The changeover is at

$$
\boxed{\;k_BT_c = qJ .\;}
$$

To see which solution is the equilibrium, we need the free energy.

## The mean-field free energy

The free energy per spin of independent spins with average $m$ is energy minus $T$ times entropy. The energy, from $H_{\text{MF}}$ with $\langle\sigma\rangle = m$, is $-\frac12qJm^2 - hm$ per spin. The entropy of $N$ independent spins with a fraction $\frac{1+m}{2}$ up is the mixing entropy

$$
s(m) = -k_B\left[\frac{1 + m}{2}\ln\frac{1 + m}{2} + \frac{1 - m}{2}\ln\frac{1 - m}{2}\right] .
$$

So

$$
f(m) = -\frac12qJm^2 - hm - Ts(m) .
$$

(This is the **Bragg–Williams** approximation.) Setting $df/dm = 0$ gives $qJm + h = k_BT\tanh^{-1}m$, which is the self-consistency equation. Below $T_c$, $f$ has two minima at $\pm m_0$ and a maximum at $m = 0$.

Expanding for small $m$, using $s(m) = k_B\left[\ln2 - \frac12m^2 - \frac1{12}m^4 - \cdots\right]$:

$$
f(m) = -k_BT\ln2 + \frac12k_B(T - T_c)m^2 + \frac{k_BT}{12}m^4 - hm + \cdots
$$

This is exactly the **Landau free energy** of the section on [Landau theory]({% include section-url.html slug="landau-theory" %}), with the coefficient of $m^2$ changing sign at $T_c$. Mean-field theory gives a microscopic derivation of Landau's expansion, and therefore the same predictions.

## Critical behaviour

**Order parameter.** Just below $T_c$, $m$ is small. Expand $\tanh x \approx x - x^3/3$ in $m = \tanh(T_cm/T)$:

$$
m \approx \frac{T_c}{T}m - \frac13\left(\frac{T_c}{T}\right)^3m^3
\quad\Longrightarrow\quad
m_0^2 \approx 3\frac{T_c - T}{T_c}, \qquad m_0 \approx \sqrt3\left(1 - \frac{T}{T_c}\right)^{1/2} .
$$

So $\beta = \frac12$.

**Susceptibility.** Differentiate the self-consistency equation with respect to $h$. Above $T_c$, with $m \to 0$:

$$
\chi = \frac{\partial m}{\partial h} = \beta(qJ\chi + 1)
\quad\Longrightarrow\quad
\chi = \frac{1}{k_B(T - T_c)} .
$$

This is the **Curie–Weiss law**: the Curie law $1/k_BT$ with $T$ replaced by $T - T_c$. Below $T_c$ the same calculation, with $1 - m_0^2$ factors, gives $\chi = 1/[2k_B(T_c - T)]$. So $\gamma = 1$ on both sides.

**Critical isotherm.** At $T = T_c$, $\beta qJ = 1$, and $\tanh^{-1}m - m = \beta h$ gives $m^3/3 \approx h/k_BT_c$, so $m \propto h^{1/3}$ and $\delta = 3$.

**Heat capacity.** The energy per spin is $u = -\frac12qJm^2$ (at $h = 0$). Above $T_c$ it is zero; below, $u \approx -\frac32k_B(T_c - T)$. So $C = 0$ above $T_c$ and $C = \frac32Nk_B$ just below: a **jump**, and $\alpha = 0$.

| Exponent | Mean field | 2D Ising (exact) | 3D Ising |
| --- | --- | --- | --- |
| $\alpha$ | 0 (jump) | 0 (log) | 0.110 |
| $\beta$ | 1/2 | 1/8 | 0.326 |
| $\gamma$ | 1 | 7/4 | 1.237 |
| $\delta$ | 3 | 15 | 4.79 |

## How good is mean-field theory?

The critical temperatures for several lattices:

| Lattice | $d$ | $q$ | $k_BT_c/J$, mean field | $k_BT_c/J$, exact or numerical |
| --- | --- | --- | --- | --- |
| chain | 1 | 2 | 2 | 0 (no transition) |
| honeycomb | 2 | 3 | 3 | 1.519 |
| square | 2 | 4 | 4 | 2.269 |
| triangular | 2 | 6 | 6 | 3.641 |
| simple cubic | 3 | 6 | 6 | 4.511 |
| body-centred cubic | 3 | 8 | 8 | 6.355 |
| face-centred cubic | 3 | 12 | 12 | 9.794 |

Mean-field theory always **overestimates** $T_c$, because it ignores fluctuations, and fluctuations destroy order. It is worst in low dimensions, where each spin has few neighbours and a fluctuating neighbour matters a lot; in 1D it predicts a transition that does not exist. It improves as $q$ increases, since the average of many neighbours fluctuates less. The exponents are wrong in $d = 2$ and $d = 3$. A more careful analysis (the Ginzburg criterion) shows that mean-field exponents become exact only for $d > 4$: $d = 4$ is the **upper critical dimension** of the Ising model.

Why do fluctuations matter so much near $T_c$? Because the correlation length diverges there. Mean-field theory assumes each spin sees an average environment, but near $T_c$ the environment of a spin is itself correlated over a distance $\xi$ much larger than the spacing between neighbours, and it is not an average at all.

## Explore

The demo solves the mean-field equation for a chosen lattice. The left panel shows the graphical solution, the right panels the free energy $f(m)$ and the spontaneous magnetisation compared with the exact result.

- Lower the temperature through $T_c = qJ/k_B$ and watch the single minimum of $f(m)$ split into two; the solution $m = 0$ becomes a maximum.
- Below $T_c$, switch on a small field. The two minima become unequal, and for a strong enough field the shallower one disappears altogether.
- Compare the mean-field and exact magnetisation for the square lattice: mean field puts $T_c$ 76% too high, and approaches $T_c$ with a square root instead of Onsager's much steeper eighth root.

<div class="eq-demo" data-demo="mean-field"></div>

## Exercises

1. Show that the Bragg–Williams free energy, minimised over $m$, gives the self-consistency equation.
2. Derive $\chi = 1/[2k_B(T_c - T)]$ just below $T_c$.
3. Show that at $T_c$, $m \approx (3h/k_BT_c)^{1/3}$.
4. Find the mean-field $T_c$ of the antiferromagnet ($J < 0$) on the square lattice, by dividing it into two sublattices with magnetisations $m_A$ and $m_B$. (The answer is the **Néel temperature**.)
5. The jump in heat capacity in mean field is $\frac32Nk_B$ whatever the lattice. Show this.

<details>
<summary>Answers</summary>

1. $df/dm = -qJm - h + k_BT\tanh^{-1}m = 0$, since $ds/dm = -\frac{k_B}2\ln\frac{1+m}{1-m} = -k_B\tanh^{-1}m$.
2. $\chi = \beta(1 - m_0^2)(qJ\chi + 1)$, so $\chi = \beta(1 - m_0^2)/[1 - \beta qJ(1 - m_0^2)]$. With $m_0^2 \approx 3\epsilon$, $\epsilon = 1 - T/T_c$, and $\beta qJ \approx 1 + \epsilon$: the denominator is $1 - (1 + \epsilon)(1 - 3\epsilon) \approx 2\epsilon$, giving $\chi \approx 1/(2k_BT_c\epsilon)$.
3. At $\beta qJ = 1$: $\tanh^{-1}m - m \approx m^3/3 = \beta_ch$.
4. Each A spin has four B neighbours: $m_A = \tanh[\beta(4Jm_B + h)]$ and $m_B = \tanh[\beta(4Jm_A + h)]$. With $J < 0$ and $m_B = -m_A$ at $h = 0$: $m_A = \tanh(4\beta\lvert J\rvert m_A)$, so $k_BT_N = 4\lvert J\rvert$.
5. Below $T_c$, $u = -\frac12qJm_0^2 \approx -\frac12qJ\cdot3(1 - T/T_c) = -\frac32k_BT_c(1 - T/T_c)$, using $qJ = k_BT_c$, so $du/dT = \frac32k_B$, independent of $q$.

</details>

<script src="{{ '/assets/js/demos-ising.js' | relative_url }}" defer></script>
