---
title: "The van der Waals equation from the partition function, and the lattice gas"
layout: course-section
---

The van der Waals equation was introduced in the section on [real gases and the van der Waals equation]({% include section-url.html slug="van-der-waals" %}) as an empirical improvement on $PV = NRT$, and its isotherms, critical point and Maxwell construction were worked out there. Here we derive it from the partition function. The derivation shows what kind of approximation it is (a **mean-field** approximation, the same one we will make for the Ising model), and it leads to the lattice gas, which makes the liquid–gas transition and the ferromagnet two versions of one problem.

## The partition function of a real gas

For $N$ identical molecules with pair potential $u(r)$, the momentum integrals are the same as for an ideal gas, and

$$
Z = \frac{1}{N!\lambda_T^{3N}}\,Q_N, \qquad
Q_N = \int d^3r_1\cdots d^3r_N\,\exp\left[-\beta\sum_{i<j}u(r_{ij})\right] .
$$

For an ideal gas $u = 0$ and $Q_N = V^N$. For a real gas the **configuration integral** $Q_N$ cannot be done exactly. A typical $u(r)$ has two parts: a hard core, so that molecules cannot come closer than a diameter $d$, and a weak attraction at longer range.

## The mean-field approximation

Van der Waals' idea, in statistical language, is to treat each part in the crudest reasonable way.

- **Hard cores.** Each molecule excludes the others from a sphere of radius $d$ around it. Two molecules exclude a volume $\frac43\pi d^3$ from each other; per molecule, half of that. So each molecule moves in an effective free volume $V - Nb$, with $b = \frac23\pi d^3$.
- **Attraction.** Assume the molecules are spread uniformly, with density $n = N/V$, ignoring any correlation between their positions. Each molecule then feels the same average potential from all the others, and the total attractive energy is
  $$
  U_{\text{attr}} = \frac12N\int_{r > d}n\,u(r)\,d^3r = -\frac{aN^2}{V}, \qquad a = -\frac12\int_d^\infty u(r)\,4\pi r^2dr > 0 .
  $$

With both approximations,

$$
Q_N \approx (V - Nb)^Ne^{\beta aN^2/V}, \qquad
F = -k_BT\ln Z = -Nk_BT\ln\frac{V - Nb}{N\lambda_T^3} - Nk_BT - \frac{aN^2}{V},
$$

using Stirling's formula for $N!$. The pressure is

$$
P = -\left(\frac{\partial F}{\partial V}\right)_{T,N} = \frac{Nk_BT}{V - Nb} - \frac{aN^2}{V^2},
$$

which is the van der Waals equation.

The key step was replacing the actual, fluctuating environment of each molecule by its average. This is what **mean-field theory** means, and it is exactly the approximation of the section on [mean-field theory]({% include section-url.html slug="mean-field-theory" %}), where each spin feels the average of its neighbours. Its strengths and its failures are the same in both cases.

## Mean-field exponents of the liquid–gas transition

Expand the van der Waals equation about the critical point. In reduced variables $p = P/P_c$, $\phi = v/v_c$ and $\tau = T/T_c$ (see the thermodynamics section),

$$
p = \frac{8\tau}{3\phi - 1} - \frac{3}{\phi^2} .
$$

On the critical isotherm, $\tau = 1$, write $\phi = 1 + x$ and expand: the terms in $x$ and $x^2$ cancel, leaving

$$
p - 1 \approx -\frac32x^3 .
$$

So $P - P_c \propto -(v - v_c)^3$: the critical isotherm is a cubic, the analogue of $h \propto m^3$ for a magnet, and $\delta = 3$. Similarly, just below $T_c$ the Maxwell construction gives

$$
\rho_{\text{liquid}} - \rho_{\text{gas}} \propto (T_c - T)^{1/2},
$$

so $\beta = \frac12$, and the compressibility diverges with $\gamma = 1$. These are the mean-field values. Experiments on real fluids give $\beta \approx 0.33$ and $\delta \approx 4.8$, the same numbers as the 3D Ising model. The van der Waals equation gets the existence of the critical point right, and the critical exponents wrong.

The loop in the van der Waals isotherm is also a mean-field artefact. The true free energy $F(V)$ at fixed $T$ must be convex, $\partial^2F/\partial V^2 = -\partial P/\partial V \ge 0$. The mean-field $F$ is not convex below $T_c$; the correct $F$ is found by replacing the non-convex part with a straight common tangent, which is the Maxwell construction: the system splits into liquid and gas.

## The lattice gas

A simpler model keeps the essential physics. Divide space into cells of the size of a molecule. Each cell $i$ is either empty ($n_i = 0$) or holds one molecule ($n_i = 1$); this is the hard core. Neighbouring occupied cells attract with energy $-\varepsilon$. In the grand canonical ensemble, with chemical potential $\mu$,

$$
H - \mu N = -\varepsilon\sum_{\langle ij\rangle}n_in_j - \mu\sum_in_i ,
$$

where $\langle ij\rangle$ means each pair of nearest neighbours counted once. (Without the attraction, this is the lattice gas solved in the section on [vapour pressure and the lattice gas]({% include section-url.html slug="vapour-pressure-lattice-gas" %}).)

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/pt-lattice-gas.svg' | relative_url }}" alt="Left: a grid of cells, some holding a particle. Right: the same grid with an up arrow in each occupied cell and a down arrow in each empty one">
  <figcaption>The lattice gas and the Ising model are the same model. An occupied cell is an up spin, an empty cell a down spin.</figcaption>
</figure>

Now substitute $n_i = \frac12(1 + \sigma_i)$, with $\sigma_i = \pm1$. Each site has $q$ neighbours, so $\sum_{\langle ij\rangle}(\sigma_i + \sigma_j) = q\sum_i\sigma_i$, and

$$
H - \mu N = -\frac\varepsilon4\sum_{\langle ij\rangle}\sigma_i\sigma_j - \left(\frac{q\varepsilon}{4} + \frac\mu2\right)\sum_i\sigma_i + \text{constant} .
$$

This is the Ising Hamiltonian of the next section, with

$$
J = \frac\varepsilon4, \qquad h = \frac{q\varepsilon}{4} + \frac\mu2 .
$$

The dictionary is exact:

| Lattice gas | Ising magnet |
| --- | --- |
| occupied / empty | $\sigma = +1$ / $\sigma = -1$ |
| density $n$ | $(1 + m)/2$ |
| chemical potential $\mu$ | field $h$ |
| liquid–gas coexistence | $h = 0$, $T < T_c$: $+m_0$ and $-m_0$ coexist |
| $\rho_{\text{liquid}} - \rho_{\text{gas}}$ | $m_0$ (in units of the density of a full lattice) |
| critical point | $h = 0$, $T = T_c$ |

Liquid and gas coexist at $\mu = -q\varepsilon/2$, the chemical potential that makes $h = 0$. The liquid is the "up" phase and the gas the "down" phase. Real fluids are not exactly lattice gases, but near the critical point the details do not matter: real fluids have the same critical exponents as the 3D Ising model. This is our first example of **universality**.

## Exercises

1. For a square-well potential, $u = \infty$ for $r < d$, $u = -u_0$ for $d < r < 2d$ and $u = 0$ beyond, find $a$ and $b$, and hence $k_BT_c = 8a/27b$ in terms of $u_0$.
2. Check that $p = 8\tau/(3\phi - 1) - 3/\phi^2$ gives $p - 1 \approx -\frac32x^3$ on the critical isotherm.
3. Show that the lattice gas has a particle–hole symmetry: interchanging occupied and empty cells maps $\mu$ to $-q\varepsilon - \mu$.
4. Use the lattice-gas dictionary and the mean-field result $k_BT_c = qJ$ of a later section to estimate $k_BT_c$ for a lattice gas with $q = 6$, in terms of $\varepsilon$.

<details>
<summary>Answers</summary>

1. $b = \frac23\pi d^3$; $a = \frac12u_0\cdot\frac43\pi(8d^3 - d^3) = \frac{14}{3}\pi d^3u_0$. Then $k_BT_c = \frac{8a}{27b} = \frac{8 \times 14/3}{27 \times 2/3}u_0 = \frac{56}{27}u_0 \approx 2.1\,u_0$.
2. $\frac{8}{2 + 3x} = 4\left(1 - \frac32x + \frac94x^2 - \frac{27}{8}x^3\right)$ and $\frac{3}{(1+x)^2} = 3(1 - 2x + 3x^2 - 4x^3)$. Subtracting: $1 + 0\cdot x + 0\cdot x^2 + (-\frac{27}{2} + 12)x^3 = 1 - \frac32x^3$.
3. With $n_i' = 1 - n_i$ and $N_s$ sites ($qN_s/2$ bonds), $\sum n_in_j = \sum n_i'n_j' - q\sum n_i' + \frac{qN_s}{2}$ and $\sum n_i = N_s - \sum n_i'$, so $-\varepsilon\sum n_in_j - \mu\sum n_i = -\varepsilon\sum n_i'n_j' - (-q\varepsilon - \mu)\sum n_i' + \text{const}$.
4. $J = \varepsilon/4$ gives $k_BT_c = 6\varepsilon/4 = 1.5\,\varepsilon$ in mean field. (The exact 3D value is $4.51J = 1.13\,\varepsilon$.)

</details>
