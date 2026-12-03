---
title: Pauli paramagnetism
layout: course-section
---

Each conduction electron carries a spin magnetic moment of one Bohr magneton, $\mu_B = e\hbar/2m_e$. In the chapter on the canonical ensemble we found that $N$ independent spin-$\tfrac12$ moments in a field $B$ have magnetisation $M = N\mu_B\tanh(\mu_BB/k_BT)$, and in weak fields obey Curie's law,

$$
\chi_{\text{Curie}} = \frac{N\mu_B^2}{k_BT} .
$$

If the conduction electrons of a metal behaved like this, their susceptibility at room temperature would be large and would fall as $1/T$. Experiments show instead a small paramagnetic susceptibility that hardly changes with temperature. Pauli explained this in 1927, in one of the first applications of Fermi–Dirac statistics. As with the heat capacity, the explanation is that only the electrons near the Fermi surface can respond.

## Two spin populations

In a field $B$ along $z$, an electron whose moment points along the field has its energy lowered by $\mu_BB$, and one whose moment points against the field has it raised by $\mu_BB$:

$$
\varepsilon_\pm = \frac{p^2}{2m} \mp \mu_BB .
$$

(We ignore the effect of the field on the orbital motion; see the end of the section.) Each spin direction has half the density of states $g(\varepsilon)$ of the whole gas, shifted in energy:

$$
g_+(\varepsilon) = \tfrac12g(\varepsilon + \mu_BB), \qquad g_-(\varepsilon) = \tfrac12g(\varepsilon - \mu_BB) .
$$

The two populations can exchange electrons (a spin can flip), so in equilibrium they share **one chemical potential** $\mu$. Then

$$
N_\pm = \int_0^\infty g_\pm(\varepsilon)\,\bar n(\varepsilon)\,d\varepsilon,
\qquad M = \mu_B\left(N_+ - N_-\right) .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/fg-pauli.svg' | relative_url }}" alt="Density of states for the two spin directions drawn back to back, the one for moments along the field shifted down by mu_B B and the other shifted up. Both are filled to the same chemical potential, so the band for moments along the field holds more electrons">
  <figcaption>Pauli paramagnetism at $T = 0$. The field shifts the band of electrons with moments along $\mathbf B$ (blue) down by $\mu_BB$, and the other (orange) up by $\mu_BB$. Both fill to the same level $\mu$, so there is an excess of $\frac12g(\varepsilon_F)\mu_BB$ electrons in the blue band (the dark strip) and the same deficit in the orange one.</figcaption>
</figure>

## The susceptibility at $T = 0$

The field is always weak compared with the Fermi energy: $\mu_BB$ is about $6 \times 10^{-5}$ eV for $B = 1$ T, against several eV for $\varepsilon_F$. Expanding to first order in $B$,

$$
N_+ - N_- = \frac12\int_0^\mu\left[g(\varepsilon + \mu_BB) - g(\varepsilon - \mu_BB)\right]d\varepsilon \approx \mu_BB\int_0^\mu g'(\varepsilon)\,d\varepsilon = \mu_BB\,g(\varepsilon_F),
$$

since $g(0) = 0$ and $\mu = \varepsilon_F$ to first order. Therefore

$$
M = \mu_B^2g(\varepsilon_F)\,B, \qquad
\boxed{\;\chi_{\text{P}} = \mu_B^2\,g(\varepsilon_F) = \frac{3N\mu_B^2}{2\varepsilon_F}\;}
$$

using $g(\varepsilon_F) = 3N/2\varepsilon_F$ for the 3D gas. This is the **Pauli susceptibility**. It is independent of temperature (to leading order), and compared with the Curie value,

$$
\frac{\chi_{\text{P}}}{\chi_{\text{Curie}}} = \frac32\frac{k_BT}{\varepsilon_F} = \frac32\frac{T}{T_F} .
$$

The physical picture is the same as for the heat capacity. To flip its spin, an electron must move to an empty state of the other spin. Only the electrons within about $\mu_BB$ of the Fermi surface can do so; the rest are locked in by the exclusion principle. The effective number of "free" moments is about $g(\varepsilon_F)k_BT$ at temperature $T$, a fraction $T/T_F$ of the total, and each contributes the Curie value $\mu_B^2/k_BT$. The temperature cancels.

**Numbers.** For sodium, $n = 2.65 \times 10^{28}$ m$^{-3}$ and $\varepsilon_F = 3.2$ eV. In SI units the dimensionless susceptibility is $\mu_0\chi$ per unit volume:

$$
\mu_0\chi_{\text{P}} = \mu_0\frac{3n\mu_B^2}{2\varepsilon_F} \approx 8 \times 10^{-6},
$$

while the Curie value at 300 K would be about $7 \times 10^{-4}$, nearly a hundred times larger.

## Any temperature

The same calculation at finite temperature gives a formula that contains both limits. To first order in $B$,

$$
N_+ - N_- \approx \mu_BB\int_0^\infty g'(\varepsilon)\,\bar n(\varepsilon)\,d\varepsilon
= \mu_BB\int_0^\infty g(\varepsilon)\left(-\frac{\partial\bar n}{\partial\varepsilon}\right)d\varepsilon,
$$

after integrating by parts. So

$$
\chi = \mu_B^2\int_0^\infty g(\varepsilon)\left(-\frac{\partial\bar n}{\partial\varepsilon}\right)d\varepsilon .
$$

- **Degenerate limit**, $T \ll T_F$: $-\partial\bar n/\partial\varepsilon$ is a sharp peak at $\varepsilon_F$, and $\chi = \mu_B^2g(\varepsilon_F)$, Pauli's result. The Sommerfeld expansion gives a correction of relative order $(T/T_F)^2$.
- **Classical limit**, $T \gg T_F$: $\bar n = ze^{-\beta\varepsilon}$, so $-\partial\bar n/\partial\varepsilon = \beta\bar n$ and $\chi = \beta\mu_B^2\int g\bar n\,d\varepsilon = N\mu_B^2/k_BT$: Curie's law.

In between, $\chi$ crosses over smoothly from a constant to $1/T$ around $T \approx T_F$. For metals this crossover is never reached, but it can be seen in liquid helium-3, whose Fermi temperature is only a few kelvin. (The nuclear moments of $^3$He make the liquid paramagnetic. Its susceptibility follows Curie's law at higher temperatures and becomes nearly constant at the lowest temperatures, well below 1 K. Interactions make the crossover temperature lower than the ideal-gas $T_F$.)

## Diamagnetism of the orbits

A magnetic field also changes the orbital motion of the electrons. Classically, this has no effect on the equilibrium magnetisation at all (the Bohr–van Leeuwen theorem). Quantum mechanically, the orbits are quantised into Landau levels, and Landau showed in 1930 that for free electrons this gives a diamagnetic susceptibility

$$
\chi_{\text{L}} = -\frac13\chi_{\text{P}} .
$$

The total susceptibility of the free-electron gas is therefore $\frac23\chi_{\text{P}}$. In real metals the band structure changes both terms, and the ionic cores add their own diamagnetism, but the overall size, around $10^{-5}$, is as estimated here.

## Exercises

1. Show directly from $N_\pm = \frac12\int_0^\mu g(\varepsilon \pm \mu_BB)\,d\varepsilon$ with $g \propto \sqrt\varepsilon$ that, at $T = 0$ and to first order in $B$, $N_+ - N_- = \frac{3N}{2}\mu_BB/\varepsilon_F$.
2. At $T = 0$, find the field at which the gas becomes fully polarised (all moments along the field), in terms of $\varepsilon_F$. Evaluate it for sodium. Is the linear approximation justified in laboratory fields?
3. Show that the general formula for $\chi$ gives Curie's law in the classical limit.
4. A 2D electron gas has constant density of states $g$. Show that its Pauli susceptibility at $T = 0$ is $\mu_B^2g$, and that this is exact at all temperatures in the degenerate regime (up to exponentially small terms).
5. Estimate the temperature at which the Curie susceptibility of the conduction electrons in copper would equal their Pauli susceptibility.

<details markdown="1">
<summary>Answers</summary>

1. $N_\pm = \frac12\Sigma(\mu \pm \mu_BB)$ with $\Sigma(\varepsilon) = N(\varepsilon/\varepsilon_F)^{3/2}$. Then $N_+ - N_- \approx \Sigma'(\varepsilon_F)\mu_BB = g(\varepsilon_F)\mu_BB = \frac{3N}{2\varepsilon_F}\mu_BB$.
2. Full polarisation when the upper band is just empty: all $N$ electrons in one spin band, filled to $\mu$ with $\mu + \mu_BB = 2^{2/3}\varepsilon_F$ and $\mu - \mu_BB = 0$ at the band bottom. So $\mu_BB = 2^{-1/3}\varepsilon_F \approx 0.79\,\varepsilon_F$. For sodium, $B \approx 0.79 \times 3.2\text{ eV}/\mu_B \approx 4 \times 10^4$ T. Laboratory fields of order 10 T are tiny by comparison.
3. With $\bar n = ze^{-\beta\varepsilon}$, $-\partial\bar n/\partial\varepsilon = \beta\bar n$, and $\int g\bar n\,d\varepsilon = N$.
4. $\chi = \mu_B^2\int g(-\partial\bar n/\partial\varepsilon)d\varepsilon = \mu_B^2g[\bar n(0) - \bar n(\infty)] = \mu_B^2g\,\bar n(0)$, and $\bar n(0) = 1/(e^{-\beta\mu} + 1) = 1 - O(e^{-T_F/T})$.
5. $N\mu_B^2/k_BT = \frac32N\mu_B^2/\varepsilon_F$ at $T = \frac23T_F \approx 5 \times 10^4$ K. (Of course, the Pauli formula no longer holds there.)

</details>
