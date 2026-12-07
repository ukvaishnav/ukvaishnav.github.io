---
title: Ferromagnetism and antiferromagnetism
layout: course-section
---

In a paramagnet the moments act independently. In ferromagnets and antiferromagnets, an interaction between neighbouring spins orders them below a critical temperature, even with no applied field.

## Ferromagnetism

Below the **Curie temperature** $$T_c$$ the spins align parallel over large regions, giving a spontaneous magnetisation. The cause is a long-range **spin–spin (exchange) interaction**, a quantum effect from the Pauli principle and Coulomb repulsion, with energy

$$H = -J\sum_{\langle ij\rangle}\vec S_i\cdot\vec S_j, \qquad J > 0.$$

(The strength is of order electron-volts, much larger than the magnetic dipole–dipole energy, about $$10^{-4}$$ eV.)

### Domains

A ferromagnet is usually not magnetised as a whole. It splits into **domains**, each magnetised to saturation but pointing in different directions, so the sample has net moment near zero. This lowers the energy of the stray field (the magnetostatic energy), at the cost of the wall energy between domains. A field changes the net magnetisation by moving the walls and rotating the domains. The result is **hysteresis**: the magnetisation depends on the history of the field.

![Domain structure of a ferromagnet, and the susceptibility above the Curie temperature](/assets/images/cmp/domains.svg)

### The Weiss mean-field model

Weiss proposed that each moment feels, in addition to the applied field, an internal "molecular" field proportional to the magnetisation:

$$\vec B_\text{eff} = \vec B + \lambda\mu_0\vec M,$$

with $$\lambda$$ the **Weiss constant**. In the paramagnetic regime, Curie's law with the effective field gives $$M = C(B + \lambda\mu_0M)/\mu_0T$$. Solving for $$M$$:

$$\boxed{\;\chi = \frac{C'}{T - T_c}, \qquad T_c = \lambda C\;}$$

This is the **Curie–Weiss law**, valid for $$T > T_c$$ (with $$C' = C$$ in this model). The susceptibility diverges as $$T \to T_c^+$$, and below $$T_c$$ a spontaneous magnetisation appears.

Below $$T_c$$ the self-consistent equation $$M = M_s\tanh(\mu_mB_\text{eff}/k_BT)$$ has a nonzero solution that grows as $$M \propto (T_c - T)^{1/2}$$, the mean-field exponent (see [Landau theory](../landau-theory/)). 

## Antiferromagnetism

Here the exchange interaction is negative, $$J < 0$$, and neighbouring spins prefer to point in **opposite** directions. The lattice divides into two interpenetrating sublattices A and B, with opposite magnetisation. The net magnetisation is zero, so there is no spontaneous moment in zero field.

Below the **Néel temperature** $$T_N$$ the susceptibility depends on the direction of the field relative to the sublattice axis:

- $$B \perp$$ spin axis: $$\chi_\perp$$ is nearly independent of temperature.
- $$B \parallel$$ spin axis: $$\chi_\parallel$$ falls to zero as $$T \to 0$$ (the field cannot easily tilt the antiparallel spins).

Above $$T_N$$ the material is paramagnetic with

$$\boxed{\;\chi = \frac{C}{T + T_N}\;}$$

This differs from Curie–Weiss by the sign of the shift: the extrapolated $$1/\chi$$ crosses zero at $$-T_N$$ (a negative intercept) rather than at $$+T_c$$. The susceptibility has a cusp at $$T_N$$. Examples are MnO, FeO, NiO and Cr.

![Inverse susceptibility versus temperature for paramagnet, ferromagnet and antiferromagnet](/assets/images/cmp/inverse-susceptibility.svg)

On a plot of $$1/\chi$$ against $$T$$ the paramagnet is a straight line through the origin, the ferromagnet a line cutting the axis at $$T_c > 0$$ and the antiferromagnet a line cutting at $$-T_N < 0$$ (the actual curve for $$T < T_N$$ departs from the line).

## Ferrimagnets

When the two sublattices of an antiferromagnet have unequal moments, there is a net spontaneous magnetisation: a **ferrimagnet** (the ferrites, such as magnetite Fe₃O₄). They are good magnets with high resistivity, used in transformer cores and high-frequency devices.

**Demo:** *Mean-field magnetisation versus temperature for a ferromagnet; Curie–Weiss susceptibility above $$T_c$$* (in preparation)

## Going deeper

*To be written: the exchange interaction from the Pauli principle (Heitler–London, direct versus superexchange); the Heisenberg and Ising models; the Weiss theory with the Brillouin function; critical exponents; hysteresis and the domain wall (Bloch and Néel walls); magnetic anisotropy; itinerant magnetism (Stoner).*

## Exercises

1. A ferromagnet has $$T_c = 1043$$ K (iron). At what temperature is its susceptibility three times its value at 1100 K, assuming the Curie–Weiss law with the same $$C'$$? *(NET-type)*
2. Plot, for a Curie–Weiss ferromagnet, $$1/\chi$$ against $$T$$. What gives $$T_c$$ and $$C'$$?
3. A material shows $$1/\chi$$ linear in $$T$$ with a negative intercept on the $$T$$ axis. Is it a ferromagnet or an antiferromagnet?
4. Why does the net magnetisation of an unmagnetised piece of iron vanish?

<details markdown="1"><summary>Answers</summary>

1. $$\chi\propto1/(T - T_c)$$: at 1100 K, $$T - T_c = 57$$ K. A threefold larger $$\chi$$ needs $$T - T_c = 19$$ K, so $$T = 1062$$ K.
2. A straight line, $$1/\chi = (T - T_c)/C'$$. The slope is $$1/C'$$, and the intercept with the $$T$$ axis is $$T_c$$.
3. An antiferromagnet, $$1/\chi = (T + T_N)/C$$ with intercept $$-T_N$$.
4. The domains point in different directions, and their moments cancel.

</details>
