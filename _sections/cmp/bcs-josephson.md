---
title: BCS theory and the Josephson effect
layout: course-section
---

The Bardeen–Cooper–Schrieffer (BCS) theory of 1957 explains superconductivity as a condensate of electron pairs, and predicts an energy gap. The Josephson effect, a direct consequence of the macroscopic quantum phase, gives the most precise voltage standard.

## Cooper pairs

Cooper (1956) showed that two electrons added to a filled Fermi sea, with any attractive interaction between them however weak, form a bound state. The pair has opposite momenta and spins:

$$(\vec k\uparrow,\,-\vec k\downarrow).$$

The pair has total momentum zero and spin zero, so it behaves like a boson.

**Phonon-mediated attraction.** An electron distorts the lattice, pulling the positive ions slightly towards it. This region of enhanced positive charge persists for a time of order the inverse Debye frequency (the ions are slow) and attracts a second electron, which by then is far away (of order $$\xi$$), so Coulomb repulsion is weak. The attraction acts only for electrons within $$\hbar\omega_D$$ of the Fermi surface. The isotope effect $$T_c \propto M^{-1/2}$$ is the direct experimental sign of this mechanism.

The pairing makes the Fermi sea unstable, and the ground state is a coherent condensate of overlapping pairs. The size of a pair is the coherence length $$\xi_0 \sim \hbar v_F/\pi\Delta$$, typically 100 nm–1 μm in simple metals, so that millions of pairs overlap each other.

## The energy gap

In the BCS ground state, breaking a pair costs energy. A single quasiparticle excitation has energy

$$E_k = \sqrt{\varepsilon_k^2 + \Delta^2}, \qquad \varepsilon_k = \frac{\hbar^2k^2}{2m} - \mu,$$

so no excitation can have an energy below $$\Delta$$ and the **gap** is $$2\Delta$$ (the cost of creating two quasiparticles by breaking one pair). The density of states is

$$D_s(E) = D_n(0)\frac{E}{\sqrt{E^2 - \Delta^2}} \quad(E > \Delta), \qquad D_s = 0 \quad(E < \Delta),$$

with a divergence at the gap edge.

![BCS quasiparticle spectrum and density of states with gap, and the temperature dependence of the gap](/assets/images/cmp/bcs-gap.svg)

The gap depends on temperature, falling continuously to zero at $$T_c$$. At $$T = 0$$ the BCS result is

$$\boxed{\;2\Delta(0) = 3.52\,k_BT_c\;}$$

A universal ratio, roughly satisfied by weak-coupling superconductors (the lecture notes use the rounded value 3.5). Near $$T_c$$ the gap goes as $$\Delta(T) \approx 1.74\,\Delta(0)\,(1 - T/T_c)^{1/2}$$.

**Evidence for the gap.**

- *Specific heat:* below $$T_c$$ the electronic specific heat falls exponentially, $$C_s \propto e^{-\Delta/k_BT}$$, since excitations need an energy $$\Delta$$. (Compare the jump at $$T_c$$ in the [phenomenology](../sc-phenomenology/).)
- *Absorption:* a photon is absorbed only if $$\hbar\omega > 2\Delta$$, which is typically in the microwave/far-infrared ($$\sim$$ mm).
- *Tunnelling:* the current–voltage curve of a normal metal–insulator–superconductor junction shows a threshold at $$eV = \Delta$$.

**Critical temperature.** The BCS expression is

$$k_BT_c = 1.14\,\hbar\omega_D\,e^{-1/N(0)V},$$

where $$V$$ is the attractive interaction and $$N(0)$$ the density of states at the Fermi level. The $$\omega_D \propto M^{-1/2}$$ in the prefactor accounts for the isotope effect. The exponential dependence on $$1/N(0)V$$ is non-analytic in the coupling, so the result cannot be found by perturbation theory.

## The Josephson effect

Two superconductors separated by a thin insulating barrier (an S–I–S junction, or with a thin normal metal, S–N–S) form a **Josephson junction**. Each side has a macroscopic wavefunction

$$\psi_1 = \sqrt{n_1}\,e^{i\phi_1}, \qquad \psi_2 = \sqrt{n_2}\,e^{i\phi_2}.$$

Cooper pairs can tunnel through the barrier. Write the coupled equations with a coupling energy $$\hbar\omega_0$$ describing pair exchange:

$$i\hbar\frac{\partial}{\partial t}\begin{pmatrix}\psi_1\\\psi_2\end{pmatrix} = \hbar\omega_0\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}\psi_1\\\psi_2\end{pmatrix}.$$

![A Josephson junction: two superconductors with phases phi1 and phi2 separated by a barrier](/assets/images/cmp/josephson.svg)

Substituting $$\psi_j = \sqrt{n_j}e^{i\phi_j}$$, separating real and imaginary parts, and taking $$n_1 \simeq n_2$$ (identical superconductors), the equations reduce to:

$$\frac{\partial\phi_1}{\partial t} = \frac{\partial\phi_2}{\partial t}, \qquad \frac{dn_2}{dt} = -\frac{dn_1}{dt} \;\propto\; \omega_0\sqrt{n_1n_2}\sin\delta,$$

where $$\delta = \phi_1 - \phi_2$$ is the **phase difference**. The rate of pairs crossing the junction is a current:

$$\boxed{\;J = J_0\sin\delta, \qquad J_0 \propto \omega_0\;}$$

### DC Josephson effect

With **no voltage** across the junction, $$\delta$$ is constant and a steady supercurrent $$J = J_0\sin\delta$$ flows, up to the maximum $$J_0$$. The value of $$\delta$$ adjusts to the current supplied. A current flows with no potential difference.

### AC Josephson effect

If a DC voltage $$V$$ is applied, the energy of a pair on the two sides differs by $$2eV$$. The phase difference then evolves in time:

$$\frac{d\delta}{dt} = -\frac{2eV}{\hbar} \;\Longrightarrow\; \delta(t) = \delta_0 - \frac{2eV}{\hbar}t.$$

The current oscillates:

$$\boxed{\;J(t) = J_0\sin\!\left(\delta_0 - \frac{2eV}{\hbar}t\right), \qquad f = \frac{2eV}{h}\;}$$

| Applied voltage | Current |
|---|---|
| zero | DC |
| DC | AC |

The frequency is $$f = 483.6\ \text{MHz per μV}$$, which depends only on fundamental constants ($$2e/h$$). A junction thus converts a voltage into a frequency with no dependence on materials, and the volt is defined by this relation in metrology. Irradiating a junction with microwaves of frequency $$f$$ produces steps of constant voltage $$V_n = nhf/2e$$ in the current–voltage curve (Shapiro steps).

### SQUIDs

A superconducting loop with two Josephson junctions in parallel is a **SQUID** (superconducting quantum interference device). The maximum current through the loop oscillates with the enclosed flux, with period $$\Phi_0 = h/2e$$, like the two-slit interference pattern. SQUIDs detect magnetic fields of order $$10^{-15}$$ T, and are used in biomagnetism and geophysics.

**Demo:** *Josephson junction: current–phase relation $$J = J_0\sin\delta$$ and the AC Josephson oscillation versus applied voltage; SQUID interference pattern versus flux* (in preparation)

## Going deeper

*To be written: the BCS wavefunction and the variational derivation of the gap equation; the Bogoliubov transformation; coherence factors and the NMR and ultrasonic attenuation; Andreev reflection; the Josephson junction as a driven pendulum (RCSJ model); high-$$T_c$$ superconductivity and unconventional pairing.*

## Exercises

1. A DC voltage of 5 μV is applied across a Josephson junction. What is the frequency of the AC current? *(NET)* (A) 2.41×10⁸ Hz (B) 2.41×10⁹ Hz (C) 2.41×10¹⁰ Hz (D) 2.41×10¹¹ Hz
2. Estimate the gap of aluminium, $$T_c = 1.18$$ K, at $$T = 0$$.
3. Why does BCS theory predict that a metal with weak electron–phonon coupling can still be a superconductor?
4. Zinc and cadmium have $$T_c$$ of 0.85 K and 0.52 K. Which has the stronger pairing attraction, assuming equal Debye temperatures and density of states?

<details markdown="1"><summary>Answers</summary>

1. $$f = 2eV/h = 2(1.6\times10^{-19})(5\times10^{-6})/(6.62\times10^{-34}) = 2.41\times10^{9}$$ Hz. **(B)**
2. $$\Delta(0) = 1.76\,k_BT_c = 1.76\times8.62\times10^{-5}\ \text{eV/K}\times1.18\ \text{K} = 1.8\times10^{-4}$$ eV, so $$2\Delta \approx 0.36$$ meV.
3. Any attractive interaction, however weak, binds a pair at the Fermi surface (Cooper instability). In the formula $$k_BT_c \propto e^{-1/N(0)V}$$, a small $$N(0)V$$ just makes $$T_c$$ small but never zero.
4. Zinc. A higher $$T_c$$ in $$k_BT_c = 1.14\hbar\omega_De^{-1/N(0)V}$$ needs a larger $$N(0)V$$.

</details>
