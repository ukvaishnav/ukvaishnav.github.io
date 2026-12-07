---
title: Diamagnetism and paramagnetism
layout: course-section
---

## Magnetisation and susceptibility

A magnetic material in an applied field $$\vec H$$ acquires a magnetic moment per unit volume, the **magnetisation**

$$\vec M = \frac{\vec m}{V}.$$

For weak fields, $$\vec M = \chi\vec H$$, defining the dimensionless **susceptibility** $$\chi$$. The total field inside the material is the applied field plus the induced one:

$$\vec B = \mu_0(\vec H + \vec M) = \mu_0(1 + \chi)\vec H = \mu_0\mu_r\vec H,$$

where $$\mu_r = 1 + \chi$$ is the relative permeability.

- $$\chi > 0$$: $$\vec M \parallel \vec H$$; the material is attracted to a field.
- $$\chi < 0$$: $$\vec M$$ opposes $$\vec H$$; the material is repelled.

| Class | $$\chi$$ | Origin |
|---|---|---|
| Diamagnet | small, negative ($$\sim -10^{-5}$$) | orbital response of paired electrons |
| Paramagnet | small, positive ($$10^{-5}$$–$$10^{-3}$$) | unpaired electron spins |
| Ferromagnet | large, positive, with hysteresis | long-range spin alignment |
| Antiferromagnet | small, positive | antiparallel spin alignment |
| Perfect diamagnet (superconductor) | $$-1$$ | screening currents |

## Diamagnetism

Present in all matter, but visible only when it is not masked by the other types. It is observed in materials whose electrons are all paired (noble gases, ionic crystals, many organic molecules). The electron orbits around the nucleus respond to an applied field: by Lenz's law, the induced orbital current produces a field opposing the applied one. The susceptibility is $$\chi < 0$$ and $$\vert \chi\vert  \ll 1$$.

**Langevin's result** for $$n$$ atoms per unit volume with $$Z$$ electrons each:

$$\boxed{\;\chi_\text{dia} = -\frac{\mu_0Ze^2n}{6m}\,\langle r^2\rangle\;}$$

where $$\langle r^2\rangle$$ is the mean square radius of the electron orbits. The susceptibility is **independent of temperature**, because it comes from the orbital motion, not from the thermal alignment of permanent moments.

A **perfect diamagnet** has $$\chi = -1$$, so $$B_\text{in} = 0$$. The only example is a superconductor in the Meissner state: all field lines are expelled.

## Paramagnetism

Observed in materials whose atoms have **unpaired electrons**, hence a permanent magnetic moment from the spin (and in some cases orbital motion). The permanent dipoles are randomly oriented at $$H = 0$$. A field tends to align them, while thermal motion tends to disorder them. The competition gives, for moments $$\mu_m = g\,m_s\mu_B$$:

$$\boxed{\;\chi_\text{para} = \frac CT, \qquad C = \frac{\mu_0n\mu_m^2}{3k_B}\;}$$

This is **Curie's law** with $$C$$ the **Curie constant**. The susceptibility decreases as $$1/T$$. The **Bohr magneton** is the natural unit of an electron's moment:

$$\mu_B = \frac{e\hbar}{2m} = 9.27\times10^{-24}\ \text{A m}^2.$$

![Susceptibility versus temperature for diamagnetic, paramagnetic, ferromagnetic and antiferromagnetic materials](/assets/images/cmp/susceptibility.svg)

**Derivation sketch.** For a two-level moment (energies $$\mp\mu_mB$$ with Boltzmann weights) the mean moment is $$\mu_m\tanh(\mu_mB/k_BT)$$. For $$\mu_mB \ll k_BT$$ this gives $$M = n\mu_m^2B/k_BT$$, i.e. $$\chi = \mu_0n\mu_m^2/k_BT$$. Averaging over all orientations of a classical moment (or over the $$2J+1$$ states for angular momentum $$J$$) replaces $$\mu_m^2$$ by $$\mu_m^2/3$$ (or $$g^2\mu_B^2J(J+1)/3$$), which is the form of the Curie constant quoted above. At low temperature or high field the magnetisation saturates at $$n\mu_m$$, so Curie's law fails once $$\mu_mB \sim k_BT$$.

**Conduction electrons (Pauli paramagnetism).** In a metal, only electrons within $$k_BT$$ of the Fermi level can flip their spin, so the susceptibility is $$\chi_P = \mu_0\mu_B^2D(E_F)$$, independent of temperature and far smaller than the Curie value (see [Sommerfeld theory](../sommerfeld/)).

**Demo:** *Magnetisation versus $$B/T$$ for a paramagnet (the Brillouin function), showing Curie's law at small field and saturation at large field* (in preparation)

## Going deeper

*To be written: Hund's rules and the effective moment of ions; Brillouin function; Van Vleck paramagnetism; Landau diamagnetism of free electrons; adiabatic demagnetisation and cooling.*

## Exercises

1. A paramagnetic sample has susceptibility $$\chi = 2\times10^{-4}$$ at 300 K. What is it at 150 K, assuming Curie's law? *(NET-type)*
2. Which of these has a temperature-independent susceptibility: (a) Curie paramagnet, (b) diamagnet, (c) ferromagnet above $$T_c$$?
3. Why is the susceptibility of a superconductor $$-1$$?
4. Find $$\mu_B$$ from $$e$$, $$\hbar$$ and $$m$$.

<details markdown="1"><summary>Answers</summary>

1. $$\chi\propto1/T$$, so $$\chi = 4\times10^{-4}$$.
2. (b), the diamagnet.
3. Because $$B_\text{in} = 0$$ means $$M = -H$$ and $$\chi = M/H = -1$$.
4. $$\mu_B = (1.6\times10^{-19})(1.055\times10^{-34})/(2\times9.11\times10^{-31}) = 9.27\times10^{-24}$$ A m².

</details>
