---
title: The most probable distribution
layout: course-section
---

For an isolated system of $N$ particles with total energy $E$, many distributions $\{n_i\}$ of the particles among the levels are possible. Each is realised by $\Omega\{n_i\}$ microstates (previous section), and all microstates are equally likely. For a large system, one distribution has overwhelmingly more microstates than any other, and that is the one we observe. This section finds it, for classical particles, bosons and fermions.

## Maximising with constraints

We want to maximise $\ln\Omega\{n_i\}$ (equivalently the entropy $S = k_B\ln\Omega$) over the occupation numbers $n_i$, subject to two constraints:

$$
\sum_i n_i = N, \qquad \sum_i n_i\varepsilon_i = E .
$$

Without constraints we would set $\partial\ln\Omega/\partial n_i = 0$. With constraints, we use **Lagrange multipliers**. Form the function

$$
f = \ln\Omega - \alpha\left(\sum_in_i - N\right) - \beta\left(\sum_in_i\varepsilon_i - E\right),
$$

where $\alpha$ and $\beta$ are new unknowns. Setting $\partial f/\partial\alpha = 0$ and $\partial f/\partial\beta = 0$ gives back the two constraints, and setting $\partial f/\partial n_i = 0$ gives

$$
\frac{\partial\ln\Omega}{\partial n_i} = \alpha + \beta\varepsilon_i \qquad\text{for every } i .
$$

At the end, $\alpha$ and $\beta$ are chosen so that the constraints hold. (Geometrically: at the constrained maximum, the gradient of $\ln\Omega$ must be a combination of the gradients of the constraint functions, otherwise we could move along the constraint surface and increase $\ln\Omega$.)

We treat the $n_i$ as large, so that they can be varied continuously and Stirling's approximation applies, $\frac{d}{dn}\ln n! \approx \ln n$.

## Maxwell–Boltzmann

With corrected Boltzmann counting, $\ln\Omega = \sum_i\left(n_i\ln g_i - \ln n_i!\right)$, so

$$
\frac{\partial\ln\Omega}{\partial n_i} = \ln g_i - \ln n_i = \ln\frac{g_i}{n_i} = \alpha + \beta\varepsilon_i
\quad\Longrightarrow\quad
n_i = g_i\,e^{-\alpha - \beta\varepsilon_i} .
$$

The occupation of each state falls exponentially with its energy: this is the Boltzmann distribution, with $e^{-\alpha}$ fixed by $\sum n_i = N$.

## Bose–Einstein

With $\ln\Omega = \sum_i\left[\ln(n_i + g_i - 1)! - \ln n_i! - \ln(g_i - 1)!\right]$,

$$
\frac{\partial\ln\Omega}{\partial n_i} \approx \ln(n_i + g_i) - \ln n_i = \ln\frac{n_i + g_i}{n_i} = \alpha + \beta\varepsilon_i
\quad\Longrightarrow\quad
\frac{n_i}{g_i} = \frac{1}{e^{\alpha + \beta\varepsilon_i} - 1} .
$$

## Fermi–Dirac

With $\ln\Omega = \sum_i\left[\ln g_i! - \ln n_i! - \ln(g_i - n_i)!\right]$,

$$
\frac{\partial\ln\Omega}{\partial n_i} \approx -\ln n_i + \ln(g_i - n_i) = \ln\frac{g_i - n_i}{n_i} = \alpha + \beta\varepsilon_i
\quad\Longrightarrow\quad
\frac{n_i}{g_i} = \frac{1}{e^{\alpha + \beta\varepsilon_i} + 1} .
$$

## The three distributions together

All three can be written as

$$
\boxed{\;\frac{n_i}{g_i} = \frac{1}{e^{\alpha + \beta\varepsilon_i} + a}, \qquad
a = \begin{cases} +1 & \text{Fermi–Dirac (fermions)}, \\ \;\;\,0 & \text{Maxwell–Boltzmann (classical)}, \\ -1 & \text{Bose–Einstein (bosons)}. \end{cases}\;}
$$

The left side is the average number of particles **per single-particle state** at energy $\varepsilon_i$.

**What are $\alpha$ and $\beta$?** Substituting the most probable distribution back into $S = k_B\ln\Omega$ and comparing with $dS = dE/T - (\mu/T)\,dN$ (exercise 3), one finds

$$
\beta = \frac{1}{k_BT}, \qquad \alpha = -\frac{\mu}{k_BT} .
$$

So $e^{-\alpha} = e^{\beta\mu} = z$, the fugacity, and

$$
\frac{n_i}{g_i} = \frac{1}{e^{(\varepsilon_i - \mu)/k_BT} + a} .
$$

The Lagrange multiplier for the energy constraint is the inverse temperature; the one for the particle-number constraint is related to the chemical potential. In the next section we derive the same distributions more directly from the grand canonical ensemble, where $T$ and $\mu$ appear from the start.

## Exercises

1. Show that for fermions, $0 \le n_i/g_i \le 1$ for any $\alpha$ and $\beta$, while for bosons $n_i/g_i$ can be arbitrarily large. What restriction does $n_i \ge 0$ impose on $\alpha + \beta\varepsilon_i$ for bosons?
2. Show that all three distributions agree when $e^{\alpha + \beta\varepsilon_i} \gg 1$.
3. For the Maxwell–Boltzmann case, show that at the maximum $\ln\Omega = \alpha N + \beta E + N$. Use $S = k_B\ln\Omega$ and $(\partial S/\partial E)_N = 1/T$ to identify $\beta$, and $(\partial S/\partial N)_E = -\mu/T$ to identify $\alpha$. (The $\alpha$ and $\beta$ terms depend on $N$ and $E$ through the constraints, but their contributions vanish at the maximum.)
4. Why does the derivation require all $n_i \gg 1$? Is that true for a gas at room temperature?

<details markdown="1">
<summary>Answers</summary>

1. For fermions, $e^{\alpha + \beta\varepsilon} + 1 > 1$. For bosons, $n_i/g_i > 0$ requires $e^{\alpha + \beta\varepsilon_i} > 1$, i.e. $\alpha + \beta\varepsilon_i > 0$ for every level, so $\mu$ must lie below the lowest level.
2. When $e^{\alpha + \beta\varepsilon} \gg 1$, the $\pm1$ is negligible.
3. $\ln\Omega = \sum(n_i\ln g_i - n_i\ln n_i + n_i)$ with $\ln(g_i/n_i) = \alpha + \beta\varepsilon_i$ gives $\sum n_i(\alpha + \beta\varepsilon_i) + N$. Then $\partial\ln\Omega/\partial E = \beta$ and $\partial\ln\Omega/\partial N = \alpha$ (to leading order).
4. Stirling's approximation needs large $n_i$. In a gas most single-particle states are empty, so it fails state by state; but grouping nearby states into levels with $g_i \gg 1$ and $n_i \gg 1$ fixes this. The grand canonical derivation in the next section avoids the issue altogether.

</details>
