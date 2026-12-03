---
title: "Example: oscillators and diatomic molecules"
layout: course-section
---

This section uses the canonical ensemble for two closely related problems: the quantum harmonic oscillator, which gives the Einstein solid in a few lines, and the diatomic gas, whose molecules translate, rotate and vibrate. Both show how quantum mechanics "freezes out" degrees of freedom at low temperature, explaining why equipartition fails.

## The quantum harmonic oscillator

An oscillator of angular frequency $\omega$ has energy levels $\varepsilon_n = (n + \tfrac12)\hbar\omega$, $n = 0, 1, 2, \dots$, each non-degenerate. With $x = \beta\hbar\omega$,

$$
z_1 = \sum_{n=0}^{\infty}e^{-(n + \frac12)x} = e^{-x/2}\left(1 + e^{-x} + e^{-2x} + \cdots\right) = \frac{e^{-x/2}}{1 - e^{-x}} = \frac{1}{2\sinh(x/2)} .
$$

The average energy is

$$
\langle\varepsilon\rangle = -\frac{\partial\ln z_1}{\partial\beta} = \frac{\hbar\omega}{2}\coth\frac{\beta\hbar\omega}{2}
= \hbar\omega\left(\bar n + \frac12\right), \qquad \bar n = \frac{1}{e^{\beta\hbar\omega} - 1} .
$$

(Use $\coth(x/2) = 1 + 2/(e^x - 1)$.) Here $\bar n$ is the average quantum number, the mean number of quanta $\hbar\omega$ in the oscillator. Its form is that of the Bose–Einstein distribution with zero chemical potential, as we found by counting in the microcanonical ensemble. The heat capacity per oscillator is

$$
c = k_B\,\frac{x^2e^x}{(e^x - 1)^2}, \qquad x = \frac{\hbar\omega}{k_BT} = \frac{\Theta}{T} .
$$

**Limits.** At high temperature ($T \gg \Theta$), $\langle\varepsilon\rangle \to k_BT$ and $c \to k_B$, the classical equipartition values. At low temperature ($T \ll \Theta$), $\langle\varepsilon\rangle \to \tfrac12\hbar\omega$ and $c \approx k_B(\Theta/T)^2e^{-\Theta/T}$: the oscillator is stuck in its ground state, and adding a little energy cannot excite it. The degree of freedom is **frozen out**.

(For comparison, a classical oscillator has $z_1 = \frac1h\int dq\,dp\,e^{-\beta(p^2/2m + m\omega^2q^2/2)} = k_BT/\hbar\omega$, giving $\langle\varepsilon\rangle = k_BT$ at all temperatures. The quantum result reduces to this when $k_BT \gg \hbar\omega$.)

**The Einstein solid.** $N$ atoms vibrating independently in three directions are $3N$ distinguishable oscillators, so $Z = z_1^{3N}$ and

$$
C_V = 3Nk_B\,\frac{x^2e^x}{(e^x - 1)^2}, \qquad x = \frac{\Theta_E}{T} .
$$

This is the result found by counting microstates in the previous chapter, obtained here in a few lines. It approaches the Dulong–Petit value $3Nk_B$ at high temperature and falls exponentially at low temperature. Real solids show $C_V \propto T^3$ at low temperature instead, because their atoms do not vibrate independently. Their normal modes are sound waves with a range of frequencies, including very low ones that are never frozen out; this is the Debye model, treated in the chapter on the Bose gas.

## The diatomic gas

A diatomic molecule such as N$_2$ or HCl can **translate** (3 degrees of freedom), **rotate** about two axes perpendicular to the bond, and **vibrate** along the bond. To a good approximation, these motions are independent:

$$
h = h_{\text{trans}} + h_{\text{rot}} + h_{\text{vib}}
\quad\Longrightarrow\quad
z_1 = z_{\text{trans}}\,z_{\text{rot}}\,z_{\text{vib}} .
$$

For an ideal gas of $N$ molecules, $Z = z_1^N/N!$, and since $\ln Z$ is a sum, each kind of motion contributes separately to $U$ and $C_V$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ce-diatomic.svg' | relative_url }}" alt="Left: a dumbbell molecule with arrows for translation, rotation and vibration. Right: heat capacity per molecule against temperature on a log scale, with plateaus at 3/2, 5/2 and 7/2">
  <figcaption>Left: the motions of a diatomic molecule. Right: its heat capacity, calculated from the partition functions below with the characteristic temperatures of H$_2$. Rotation switches on around $\Theta_r$ and vibration around $\Theta_v$, giving plateaus at $\tfrac32$, $\tfrac52$ and $\tfrac72$. (Real hydrogen behaves somewhat differently at low temperature; see the note on ortho- and para-hydrogen below.)</figcaption>
</figure>

### Translation

This is the ideal gas: $z_{\text{trans}} = V/\lambda_T^3$, with $\lambda_T$ calculated using the mass of the whole molecule. It contributes $U = \tfrac32Nk_BT$ and $C_V = \tfrac32Nk_B$ at all accessible temperatures.

### Rotation

Treat the molecule as a rigid rotor with moment of inertia $I$. Its energy is $L^2/2I$, and quantum mechanics gives the eigenvalues of $L^2$ as $\hbar^2l(l+1)$ with $l = 0, 1, 2, \dots$, each with degeneracy $2l + 1$ (the values of $m_l$). So

$$
\varepsilon_l = \frac{\hbar^2}{2I}\,l(l+1) = k_B\Theta_r\,l(l+1), \qquad \Theta_r = \frac{\hbar^2}{2Ik_B},
$$

and

$$
z_{\text{rot}} = \sum_{l=0}^{\infty}(2l + 1)\,e^{-l(l+1)\Theta_r/T} .
$$

The **rotational temperature** $\Theta_r$ sets the scale on which rotation becomes important.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ce-rotational-levels.svg' | relative_url }}" alt="Left: rotational energy levels with increasing spacing and degeneracies 1, 3, 5, 7, 9. Right: bar charts of level populations at two temperatures, peaking at l = 1 and l = 2">
  <figcaption>Left: rotational levels, spaced ever more widely, with degeneracy $2l+1$. Right: the population of each level is the degeneracy times the Boltzmann factor. Because the degeneracy grows with $l$, the most populated level is not the ground state.</figcaption>
</figure>

**High temperature, $T \gg \Theta_r$.** Successive terms change slowly, so the sum can be replaced by an integral. With $u = l(l+1)$, $du = (2l+1)\,dl$:

$$
z_{\text{rot}} \approx \int_0^\infty e^{-u\Theta_r/T}\,du = \frac{T}{\Theta_r} .
$$

Then $\ln z_{\text{rot}} = -\ln\beta + \text{const}$, so each molecule has rotational energy $k_BT$ and the rotational heat capacity is $Nk_B$: two quadratic degrees of freedom, each with $\tfrac12k_BT$, as equipartition predicts. (A more careful evaluation of the sum gives $z_{\text{rot}} \approx T/\Theta_r + \tfrac13$.)

**Low temperature, $T \ll \Theta_r$.** Only the first two terms matter:

$$
z_{\text{rot}} \approx 1 + 3e^{-2\Theta_r/T}, \qquad
C_{\text{rot}} \approx 12Nk_B\left(\frac{\Theta_r}{T}\right)^2e^{-2\Theta_r/T} .
$$

The first excited level has $l(l+1) = 2$, so the exponent involves $2\Theta_r$. Rotation is frozen out.

**Identical nuclei.** For a molecule made of two identical atoms (H$_2$, N$_2$, O$_2$), turning it through $180°$ gives the same configuration, and quantum mechanics allows only half of the $l$ values for each nuclear spin state. At high temperature this simply divides $z_{\text{rot}}$ by 2, which does not change $U$ or $C_V$. At low temperature it matters: hydrogen exists as **para-hydrogen** (even $l$ only) and **ortho-hydrogen** (odd $l$ only), which convert into each other only very slowly. The measured heat capacity of hydrogen at low temperature agrees with theory only when it is treated as a mixture of the two.

### Vibration

For small oscillations, the bond is a spring, and the vibration is a quantum harmonic oscillator. With $\Theta_v = \hbar\omega/k_B$,

$$
z_{\text{vib}} = \frac{1}{2\sinh(\Theta_v/2T)}, \qquad
C_{\text{vib}} = Nk_B\,\frac{(\Theta_v/T)^2\,e^{\Theta_v/T}}{\left(e^{\Theta_v/T} - 1\right)^2} .
$$

At high temperature this contributes $Nk_B$ (kinetic and potential energy of the vibration, $\tfrac12k_BT$ each). At low temperature it is frozen out.

### Characteristic temperatures

| Molecule | $\Theta_r$ (K) | $\Theta_v$ (K) |
| --- | --- | --- |
| H$_2$ | 85.3 | 6332 |
| N$_2$ | 2.88 | 3374 |
| O$_2$ | 2.08 | 2256 |

Rotational temperatures are low, because molecules have large moments of inertia; hydrogen, the lightest, has the highest. Vibrational temperatures are thousands of kelvin, because bonds are stiff and the atoms light.

So at room temperature, for most diatomic gases, translation and rotation are fully active and vibration is almost completely frozen. The heat capacity is

$$
C_V \approx \frac52Nk_B ,
$$

not the $\tfrac72Nk_B$ that classical equipartition predicts. This discrepancy, noticed by Maxwell and Boltzmann, was one of the unsolved puzzles of nineteenth-century physics. Its resolution, that quantised motions with level spacing much larger than $k_BT$ cannot take up energy, was one of the early successes of quantum theory.

## Exercises

1. Show that $\dfrac{\hbar\omega}{2}\coth\dfrac{\beta\hbar\omega}{2} = \hbar\omega\left(\dfrac{1}{e^{\beta\hbar\omega} - 1} + \dfrac12\right)$.
2. Calculate the moment of inertia of H$_2$ from $\Theta_r = 85.3$ K, and hence the bond length.
3. What fraction of N$_2$ molecules are in an excited vibrational state at 300 K? At 3000 K?
4. Show that the most populated rotational level is approximately $l_{\max} \approx \sqrt{T/2\Theta_r} - \tfrac12$. Find it for N$_2$ at 300 K.
5. Find the rotational partition function of a molecule with $T = \Theta_r$ by summing the first few terms, and compare with $T/\Theta_r + \tfrac13$.
6. Explain why the heat capacity of a diatomic gas in the figure rises slightly above $\tfrac52$ before settling there. (Hint: compare the two-level Schottky peak.)

<details markdown="1">
<summary>Answers</summary>

1. $\coth(x/2) = (e^x + 1)/(e^x - 1) = 1 + 2/(e^x - 1)$.
2. $I = \hbar^2/2k_B\Theta_r = (1.055 \times 10^{-34})^2/(2 \times 1.381 \times 10^{-23} \times 85.3) = 4.7 \times 10^{-48}$ kg m$^2$. With $I = \tfrac12m_pd^2$ (reduced mass $m_p/2$), $d = \sqrt{2I/m_p} \approx 0.075$ nm.
3. The probability of the ground state is $1 - e^{-\Theta_v/T}$, so the excited fraction is $e^{-\Theta_v/T}$: $e^{-11.2} \approx 1.3 \times 10^{-5}$ at 300 K and $e^{-1.12} \approx 0.33$ at 3000 K.
4. Maximise $(2l + 1)e^{-l(l+1)\Theta_r/T}$ treating $l$ as continuous: $2 = (2l+1)^2\Theta_r/T$. For N$_2$ at 300 K, $l_{\max} \approx \sqrt{52} - 0.5 \approx 7$.
5. $1 + 3e^{-2} + 5e^{-6} + 7e^{-12} = 1 + 0.406 + 0.012 + 0.00004 \approx 1.418$, against $1.333$. The high-temperature formula is already reasonable at $T = \Theta_r$.
6. Near $T \sim \Theta_r$ the first few rotational levels behave somewhat like a Schottky system, whose heat capacity has a peak before falling to its limiting value.

</details>
