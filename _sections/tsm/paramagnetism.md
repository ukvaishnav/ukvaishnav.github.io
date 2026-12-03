---
title: "Example: paramagnetism"
layout: course-section
---

A **paramagnet** is a material whose atoms carry permanent magnetic moments that do not interact with each other. With no field, the moments point in random directions and there is no magnetisation. A field $\mathbf B$ tends to line them up, while thermal agitation tends to randomise them. The canonical ensemble tells us who wins. We treat three models: moments that can only point up or down (spin $\tfrac12$), classical moments that can point in any direction (Langevin), and quantum moments of general angular momentum $J$ (Brillouin).

All three share two simplifications. The moments are **independent**, so $Z = z_1^N$. (Interactions between moments are what produce ferromagnetism, which we study in a later chapter.) And the atoms sit at fixed sites in a crystal, so they are **distinguishable**: no $1/N!$.

The energy of a magnetic moment $\boldsymbol\mu$ in a field $\mathbf B$ along $z$ is

$$
E = -\boldsymbol\mu\cdot\mathbf B = -\mu_zB .
$$

It is lowest when the moment points along the field.

## Spin $\tfrac12$: two orientations

Suppose each moment has only two possible values of $\mu_z$: $+\mu$ (along the field, energy $-\mu B$) and $-\mu$ (against it, energy $+\mu B$). Write

$$
x = \beta\mu B = \frac{\mu B}{k_BT},
$$

the ratio of the magnetic energy to the thermal energy. Then

$$
z_1 = e^{x} + e^{-x} = 2\cosh x .
$$

The probabilities of the two orientations are

$$
P(\uparrow) = \frac{e^{x}}{2\cosh x}, \qquad P(\downarrow) = \frac{e^{-x}}{2\cosh x},
$$

and the average moment along the field is

$$
\langle\mu_z\rangle = \mu P(\uparrow) - \mu P(\downarrow) = \mu\,\frac{e^x - e^{-x}}{e^x + e^{-x}} = \mu\tanh x .
$$

The magnetisation (total moment) is

$$
M = N\mu\tanh\!\left(\frac{\mu B}{k_BT}\right) .
$$

The same result follows from the partition function: since $E = -\mu_zB$, the average moment is $\langle\mu_z\rangle = \dfrac{1}{\beta}\dfrac{\partial\ln z_1}{\partial B}$.

**Limits.**

- **Weak field or high temperature** ($x \ll 1$): $\tanh x \approx x$, so
  $$
  M \approx \frac{N\mu^2B}{k_BT}, \qquad \chi = \frac{\partial M}{\partial B} = \frac{N\mu^2}{k_BT} .
  $$
  The susceptibility is inversely proportional to temperature. This is **Curie's law**, $\chi = C/T$, found experimentally by Pierre Curie in 1895.
- **Strong field or low temperature** ($x \gg 1$): $\tanh x \to 1$ and $M \to N\mu$. Every moment points along the field: **saturation**. The approach is exponential, $1 - \tanh x \approx 2e^{-2x}$, because reversing a moment costs a finite energy $2\mu B$.

The energy $U = -MB = -N\mu B\tanh x$ and the heat capacity $C = Nk_Bx^2/\cosh^2x$ are those of the two-level system, with a Schottky peak (see the microcanonical treatment of the two-level system, which gave the same results by counting).

(Localised spin-$\tfrac12$ moments like these are not the same as **Pauli paramagnetism**, which is the weak paramagnetism of the conduction electrons in a metal. Those electrons are not localised, obey Fermi–Dirac statistics, and give a susceptibility nearly independent of temperature; we treat it in the chapter on the Fermi gas.)

## Classical moments: the Langevin theory

Before quantum mechanics, Langevin (1905) treated each moment as a classical vector of fixed length $\mu$ that can point in any direction. With $\theta$ the angle to the field, $E = -\mu B\cos\theta$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ce-dipole.svg' | relative_url }}" alt="A magnetic moment arrow at angle theta to a vertical field B, drawn inside a sphere of possible directions">
  <figcaption>A classical magnetic moment can point in any direction. Its energy depends only on the angle $\theta$ to the field.</figcaption>
</figure>

The sum over states is now an integral over all directions, that is, over the solid angle $d\Omega = \sin\theta\,d\theta\,d\phi$. (The moment's direction is all that matters. Its angular momentum would contribute a factor to $z_1$ that does not depend on $B$, and so does not affect $\langle\mu_z\rangle$; as with position and momentum in the previous section, we can leave it out.) With $x = \beta\mu B$,

$$
z_1 = \int_0^{2\pi}d\phi\int_0^\pi\sin\theta\,d\theta\;e^{x\cos\theta}
= 2\pi\int_{-1}^{1}e^{xu}\,du = \frac{4\pi\sinh x}{x},
$$

using $u = \cos\theta$. The probability density of the direction is $e^{x\cos\theta}/z_1$, which favours directions near the field but allows all of them.

The average moment along the field is

$$
\langle\mu_z\rangle = \frac{1}{z_1}\int d\Omega\;\mu\cos\theta\;e^{x\cos\theta} = \mu\,\frac{\partial\ln z_1}{\partial x}
= \mu\left(\coth x - \frac1x\right) \equiv \mu\,L(x) .
$$

$L(x) = \coth x - 1/x$ is the **Langevin function**.

**Limits.** For small $x$, $\coth x \approx 1/x + x/3 - \cdots$, so $L(x) \approx x/3$ and

$$
M \approx \frac{N\mu^2B}{3k_BT} .
$$

Curie's law again, but with a factor $\tfrac13$: in three dimensions only one component of each randomly directed moment lies along the field, and $\langle\cos^2\theta\rangle = \tfrac13$. For large $x$, $L(x) \approx 1 - 1/x$: the magnetisation saturates, but only slowly, as $1 - k_BT/\mu B$. A classical moment can deviate from the field by an arbitrarily small angle at arbitrarily small energy cost, so the approach to saturation is a power law rather than exponential.

## Quantum moments of any $J$: the Brillouin theory

In quantum mechanics, an atom with total angular momentum quantum number $J$ has a magnetic moment whose component along the field is quantised:

$$
\mu_z = -g\mu_Bm_J, \qquad m_J = -J, -J+1, \dots, J ,
$$

where $\mu_B = e\hbar/2m_e$ is the Bohr magneton and $g$ is the Landé $g$-factor. (The minus sign comes from the negative charge of the electron.) There are $2J + 1$ orientations, with energies $E = g\mu_Bm_JB$. With $y = g\mu_BB/k_BT$,

$$
z_1 = \sum_{m_J=-J}^{J} e^{-m_Jy} = \frac{\sinh\left[\left(J + \tfrac12\right)y\right]}{\sinh(y/2)} ,
$$

a geometric series (exercise 3). Differentiating, $\langle\mu_z\rangle = \partial\ln z_1/\partial(\beta B)$, gives

$$
\langle\mu_z\rangle = g\mu_BJ\;B_J(x), \qquad x = Jy = \frac{g\mu_BJB}{k_BT},
$$

where

$$
B_J(x) = \frac{2J+1}{2J}\coth\!\left(\frac{2J+1}{2J}x\right) - \frac{1}{2J}\coth\!\left(\frac{x}{2J}\right)
$$

is the **Brillouin function**. The maximum moment is $\mu = g\mu_BJ$, reached at saturation.

**Two limits of $J$.**

- For $J = \tfrac12$ (and $g = 2$): $B_{1/2}(x) = 2\coth 2x - \coth x = \tanh x$. This is the spin-$\tfrac12$ result.
- For $J \to \infty$, with $\mu = g\mu_BJ$ fixed: $\tfrac{2J+1}{2J} \to 1$ and $\coth(x/2J) \approx 2J/x$, so $B_J(x) \to \coth x - 1/x = L(x)$. With very many closely spaced orientations, the quantum moment behaves like a classical one.

**Curie's law.** For small $x$, $B_J(x) \approx \dfrac{J+1}{3J}x$, which gives

$$
M \approx \frac{Ng^2\mu_B^2J(J+1)}{3k_BT}\,B = \frac{N\mu_{\text{eff}}^2B}{3k_BT}, \qquad \mu_{\text{eff}} = g\mu_B\sqrt{J(J+1)} .
$$

The effective moment involves $\sqrt{J(J+1)}$, the magnitude of the quantum angular momentum, rather than $J$. Measuring the Curie constant of a paramagnetic salt therefore determines $g^2J(J+1)$, and so identifies the state of its magnetic ions. Measurements on salts of Cr$^{3+}$, Fe$^{3+}$ and Gd$^{3+}$ (Henry, 1952) follow the Brillouin curves for $J = \tfrac32$, $\tfrac52$ and $\tfrac72$ closely, all the way to saturation.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ce-paramagnet.svg' | relative_url }}" alt="Left: average moment against x for spin one half, Brillouin with J = 2, and Langevin, all rising from zero to one, the spin-half curve fastest. Right: average moment against temperature at fixed field, with Curie-law curves for comparison">
  <figcaption>Left: magnetisation curves for the three models, as a fraction of the saturation moment. The spin-$\tfrac12$ moment saturates fastest; the classical (Langevin) moment slowest; the Brillouin curves lie between. Right: at fixed field, all fall off as $1/T$ at high temperature (Curie's law, dashed and dotted lines for slopes 1 and $\tfrac13$).</figcaption>
</figure>

## Summary

| Model | $z_1$ | $\langle\mu_z\rangle$ | High $T$ |
| --- | --- | --- | --- |
| Spin $\tfrac12$ | $2\cosh x$ | $\mu\tanh x$ | $\mu^2B/k_BT$ |
| Langevin (classical) | $4\pi\sinh x/x$ | $\mu L(x)$ | $\mu^2B/3k_BT$ |
| Brillouin ($J$) | $\sinh\!\big((J+\tfrac12)y\big)/\sinh(y/2)$ | $g\mu_BJ\,B_J(x)$ | $g^2\mu_B^2J(J+1)B/3k_BT$ |

(A note on the low-temperature behaviour: the alignment at large $B/T$ is produced by the field. Without a field, the moments of a paramagnet remain random at any temperature, and the correlation between neighbouring moments is zero. A ferromagnet is different: its moments align spontaneously, without a field, because of their interactions.)

## Exercises

1. Show that the entropy of $N$ spin-$\tfrac12$ moments is $S = Nk_B[\ln(2\cosh x) - x\tanh x]$, with $x = \mu B/k_BT$. Check the limits $T \to \infty$ and $T \to 0$.
2. **Adiabatic demagnetisation.** The entropy in exercise 1 depends on $B$ and $T$ only through $B/T$. A paramagnetic salt is magnetised at 1 K in a field of 1 T, isolated thermally, and the field is reduced slowly to 0.01 T. Estimate the final temperature. (In practice, interactions between the moments limit the cooling.)
3. Sum the geometric series to show $\sum_{m=-J}^{J}e^{-my} = \sinh[(J+\tfrac12)y]/\sinh(y/2)$.
4. Show that $B_{1/2}(x) = \tanh x$, using $\coth 2x = (1 + \tanh^2x)/(2\tanh x)$.
5. Expand $\coth x \approx 1/x + x/3$ to show that $B_J(x) \approx \dfrac{J+1}{3J}x$ for small $x$.
6. For Gd$^{3+}$ ($J = \tfrac72$, $g = 2$), find the effective moment in units of $\mu_B$, and the saturation moment.

<details markdown="1">
<summary>Answers</summary>

1. $S = k_B\ln Z + U/T$ with $\ln Z = N\ln(2\cosh x)$ and $U/T = -N\mu B\tanh x/T = -Nk_Bx\tanh x$. As $T \to \infty$, $x \to 0$ and $S \to Nk_B\ln 2$; as $T \to 0$, $\ln(2\cosh x) \approx x$ and $x\tanh x \approx x$, so $S \to 0$.
2. Constant $S$ means constant $B/T$: $T_f = 1\text{ K} \times 0.01/1 = 0.01$ K.
3. The series has first term $e^{Jy}$, ratio $e^{-y}$, and $2J + 1$ terms: $e^{Jy}(1 - e^{-(2J+1)y})/(1 - e^{-y})$. Multiply top and bottom by $e^{y/2}$.
4. $2\coth 2x - \coth x = (1 + \tanh^2 x)/\tanh x - 1/\tanh x = \tanh x$.
5. $\tfrac{2J+1}{2J}\left[\tfrac{2J}{(2J+1)x} + \tfrac{(2J+1)x}{6J}\right] - \tfrac{1}{2J}\left[\tfrac{2J}{x} + \tfrac{x}{6J}\right] = \tfrac{x}{12J^2}\left[(2J+1)^2 - 1\right] = \tfrac{J+1}{3J}x$.
6. $\mu_{\text{eff}} = 2\sqrt{\tfrac72\cdot\tfrac92}\,\mu_B = \sqrt{63}\,\mu_B \approx 7.94\,\mu_B$. Saturation: $g\mu_BJ = 7\mu_B$.

</details>
