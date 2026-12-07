---
title: Intrinsic semiconductors
layout: course-section
---

A semiconductor is a solid whose filled valence band is separated from an empty conduction band by a modest gap, $$E_g \lesssim 3$$ eV. At $$T = 0$$ it is an insulator. At finite temperature, thermal energy lifts some electrons across the gap, and both the electrons in the conduction band and the empty states (holes) they leave behind can carry current.

## Direct and indirect gaps

Near the band edges the bands are approximately parabolic:

$$E_c(\vec k) = E_c + \frac{\hbar^2k^2}{2m_e^*}, \qquad E_v(\vec k) = E_v - \frac{\hbar^2k^2}{2m_h^*}.$$

![A direct-gap and an indirect-gap semiconductor, with the optical transition marked](/assets/images/cmp/direct-indirect.svg)

**Direct gap** (GaAs, InP, CdS). The conduction-band minimum lies directly above the valence-band maximum, at the same $$\vec k$$. A photon can lift an electron straight up, since the photon momentum is negligible:

$$\hbar\omega = E_g.$$

Light is absorbed (and emitted) efficiently. Direct-gap materials are used in LEDs, laser diodes and photodetectors.

**Indirect gap** (Si, Ge). The conduction-band minimum is at a different $$\vec k$$. An electron cannot go from the top of the valence band to the bottom of the conduction band without a change in crystal momentum, which a photon cannot supply. A phonon must take part:

$$\hbar\omega = E_g \pm \hbar\Omega_\text{phonon}.$$

This three-body process is much less likely, so indirect-gap materials absorb and emit light poorly. Silicon is used in diodes, transistors and (for cost reasons) solar cells, but not in LEDs.

## Holes

A **hole** is the absence of an electron in the valence band. It is a convenient description of a nearly full band, and it has simple properties (see the section on [semiclassical dynamics](../semiclassical/)).

Suppose the valence band is full except for one empty state at wavevector $$\vec k_e$$. The total crystal momentum of a full band is zero, so the missing electron leaves

$$\vec k_h = -\vec k_e.$$

The energy of the system is $$E_\text{full} - E_e(\vec k_e)$$, so the hole energy is $$E_h(\vec k_h) = -E_e(-\vec k_h)$$. Differentiating twice with respect to $$k$$ gives the mass:

$$m_h^* = -m_e^*(\vec k_e).$$

Since the electron's mass near the top of the valence band is negative, the hole's mass is positive. The missing electron has charge $$-e$$, so removing it is like adding a charge $$+e$$. In a field $$\vec E$$, the hole moves in the direction of $$\vec E$$, and its equation of motion is $$\hbar\,d\vec k_h/dt = +e\vec E$$. The current of the nearly filled band is $$\vec J = -e\sum_{\text{occupied}}\vec v = +e\,\vec v(\vec k_e)$$: exactly what a particle of charge $$+e$$ with the velocity of the missing electron would produce.

| | Electron | Hole |
|---|---|---|
| Charge | $$-e$$ | $$+e$$ |
| Effective mass | $$m_e^*>0$$ | $$m_h^*>0$$ |
| Wavevector | $$\vec k_e$$ | $$-\vec k_e$$ |
| Moves | against $$\vec E$$ | along $$\vec E$$ |

In most semiconductors, holes are heavier than electrons: $$m_h^* > m_e^*$$.

## Carrier concentration

Electrons in the conduction band: the Fermi–Dirac occupation is

$$f(E) = \frac{1}{e^{(E-\mu)/k_BT} + 1} \approx e^{-(E-\mu)/k_BT} \quad\text{for}\quad E - \mu \gg k_BT.$$

This non-degenerate (Boltzmann) approximation holds when the chemical potential $$\mu$$ lies in the gap, several $$k_BT$$ from either band edge. The density of states near the conduction band edge is the free-electron one with $$m_e^*$$:

$$D(E) = \frac{V}{2\pi^2}\left(\frac{2m_e^*}{\hbar^2}\right)^{3/2}\sqrt{E - E_c}.$$

Integrating $$n = \int_{E_c}^\infty f(E)D(E)\,dE/V$$ gives

$$\boxed{\;n = 2\left(\frac{m_e^*k_BT}{2\pi\hbar^2}\right)^{3/2}e^{(\mu - E_c)/k_BT} = N_c\,e^{-(E_c-\mu)/k_BT}\;}$$

with $$N_c$$ the **effective density of states** of the conduction band. For holes (missing electrons, probability $$1 - f$$ in the valence band),

$$p = 2\left(\frac{m_h^*k_BT}{2\pi\hbar^2}\right)^{3/2}e^{(E_v - \mu)/k_BT} = N_v\,e^{-(\mu - E_v)/k_BT}.$$

### The law of mass action

Multiplying the two, the chemical potential cancels:

$$\boxed{\;np = n_i^2 = 4\left(m_e^*m_h^*\right)^{3/2}\left(\frac{k_BT}{2\pi\hbar^2}\right)^3e^{-E_g/k_BT}\;}$$

where $$E_g = E_c - E_v$$. This product depends on the material and the temperature but **not on the doping** or the position of $$\mu$$. It holds for any non-degenerate semiconductor, intrinsic or doped.

For a pure (**intrinsic**) semiconductor every electron in the conduction band leaves a hole, so

$$n = p = n_i = 2\left(m_e^*m_h^*\right)^{3/4}\left(\frac{k_BT}{2\pi\hbar^2}\right)^{3/2}e^{-E_g/2k_BT}.$$

The exponent contains $$E_g/2k_BT$$, half of what you might expect: each electron–hole pair costs $$E_g$$, shared between two carriers. At room temperature, $$n_i \approx 1.5\times10^{10}\ \text{cm}^{-3}$$ for Si and $$2\times10^{13}\ \text{cm}^{-3}$$ for Ge, vastly below the $$\sim10^{22}\ \text{cm}^{-3}$$ of a metal.

## The Fermi level

Setting $$n = p$$ and solving for $$\mu$$ gives the intrinsic Fermi level:

$$\boxed{\;E_{F_i} = \frac{E_c + E_v}{2} + \frac34k_BT\ln\frac{m_h^*}{m_e^*}\;}$$

At $$T = 0$$ it is exactly in the middle of the gap. As temperature rises it shifts linearly with $$T$$. If $$m_h^* > m_e^*$$, it moves up toward the conduction band: the heavier holes have the larger density of states, so $$\mu$$ must rise to keep $$n = p$$.

The conditions for the formulas are $$E_c - \mu \gg k_BT$$ and $$\mu - E_v \gg k_BT$$. For Si with $$E_g = 1.1$$ eV, they hold at room temperature ($$k_BT = 0.026$$ eV) with a wide margin.

## Temperature dependence of conductivity

The conductivity is $$\sigma = e(n\mu_e + p\mu_h)$$, with the mobilities defined in the section on [doped semiconductors](../extrinsic/). For an intrinsic sample,

$$\sigma = en_i(\mu_e + \mu_h).$$

The carrier density rises exponentially with temperature (as $$T^{3/2}e^{-E_g/2k_BT}$$), while the mobility falls slowly, as $$T^{-3/2}$$ for phonon scattering. The exponential wins:

$$\sigma \propto e^{-E_g/2k_BT}, \qquad \ln\sigma = \text{const} - \frac{E_g}{2k_B}\frac1T.$$

This is the opposite of a metal, whose resistivity rises with temperature. A plot of $$\ln\sigma$$ against $$1/T$$ is a straight line of slope $$-E_g/2k_B$$, the standard way to measure $$E_g$$.

**Demo:** *Carrier concentration versus temperature for a chosen gap and effective masses: $$n_i(T)$$ on a log scale and the position of the Fermi level in the gap* (in preparation)

## Going deeper

*To be written: the exact Fermi integral and the degenerate limit; band gaps from first principles and their temperature dependence (Varshni law); excitons and the absorption edge; optical absorption coefficient for direct and indirect transitions; how the effective masses are measured by cyclotron resonance.*

## Exercises

1. The electrical conductivity of an intrinsic semiconductor increases by a factor $$\eta$$ when the temperature rises from $$T_1$$ to $$T_2$$. Find the band gap, assuming $$\sigma \propto e^{-E_g/2k_BT}$$. (A) $$k_B\!\left(\dfrac{T_1T_2}{T_2-T_1}\right)\ln\eta$$ (B) $$2k_B\!\left(\dfrac{T_1T_2}{T_2-T_1}\right)\ln\eta$$ (C) $$k_B\!\left(\dfrac{T_1+T_2}{2}\right)\ln\eta$$ (D) $$k_B\!\left(\dfrac{T_1T_2}{T_2-T_1}\right)\ln(\eta/2)$$ *(NET)*
2. Show that the mass-action law implies $$p = n_i^2/n$$ in an n-type semiconductor.
3. Estimate $$n_i$$ for silicon at 300 K given $$E_g = 1.12$$ eV and $$m_e^* = m_h^* = m$$.
4. Why is silicon a poor choice for a light-emitting diode, and gallium arsenide a good one?

<details markdown="1"><summary>Answers</summary>

1. $$\sigma_2/\sigma_1 = \eta = \exp\!\left[\dfrac{E_g}{2k_B}\Big(\dfrac1{T_1} - \dfrac1{T_2}\Big)\right]$$, so $$E_g = 2k_B\dfrac{T_1T_2}{T_2 - T_1}\ln\eta$$. **(B)**
2. $$np = n_i^2$$ holds whatever $$\mu$$ is, so $$p = n_i^2/n$$.
3. $$n_i = 2\,(m\,k_BT/2\pi\hbar^2)^{3/2}e^{-E_g/2k_BT}$$. At 300 K, $$(mk_BT/2\pi\hbar^2)^{3/2} = 2.5\times10^{25}\ \text{m}^{-3}$$ (so $$N_c = 5\times10^{25}\ \text{m}^{-3} = 5\times10^{19}\ \text{cm}^{-3}$$), and $$e^{-0.56/0.0259} = e^{-21.6} = 4\times10^{-10}$$. So $$n_i \approx 5\times10^{25}\times4\times10^{-10} = 2\times10^{16}\ \text{m}^{-3} = 2\times10^{10}\ \text{cm}^{-3}$$, consistent with the measured $$1.5\times10^{10}\ \text{cm}^{-3}$$ (effective masses differ from $$m$$).
4. Si has an indirect gap: recombination of an electron and a hole needs a phonon as well as a photon, which is unlikely, so most recombination is non-radiative (heat). GaAs has a direct gap, so electron–hole recombination emits a photon with high probability.

</details>
