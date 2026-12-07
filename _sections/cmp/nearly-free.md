---
title: Nearly free electrons and zone schemes
layout: course-section
---

The Kronig–Penney model showed that gaps open at the zone boundaries. We can understand why from a second, complementary starting point: electrons that are almost free, with the lattice acting as a weak perturbation.

## Where do the gaps appear?

For a free electron, $$E = \hbar^2k^2/2m$$ and the wavefunction $$e^{ikx}$$ is a travelling wave. A weak periodic potential barely changes it, *except* when the electron wave can be Bragg-reflected by the lattice. In 1D this happens when $$k = \pm n\pi/a$$, i.e. when the wavelength satisfies $$\lambda = 2a/n$$, just the Bragg condition for a stack of planes with spacing $$a$$ (see the section on [diffraction](../diffraction/)). More generally, a gap appears at

$$\vec k = \frac{\vec G}{2}$$

i.e. at the boundaries of the Brillouin zones.

At $$k = \pi/a$$ the waves $$e^{i\pi x/a}$$ and $$e^{-i\pi x/a}$$ have the same energy and are coupled by the lattice (the second is the Bragg reflection of the first). They combine into two standing waves:

$$\psi_1 = \sqrt2\cos\frac{\pi x}{a}, \qquad \psi_2 = \sqrt2\sin\frac{\pi x}{a}.$$

![Standing waves at the zone boundary: cosine piles up electron density on the ions, sine in between](/assets/images/cmp/standing-waves.svg)

These have the *same* wavelength but different charge densities. $$\lvert\psi_1\rvert^2 \propto\cos^2$$ is largest at the ions (where the potential energy is lowest), while $$\lvert\psi_2\rvert^2 \propto\sin^2$$ is largest between ions. So the two have different potential energies, and a gap opens up.

## The size of the gap

First-order degenerate perturbation theory gives the energies as the expectation values of the potential in the two standing waves. Take $$V(x) = V_0\cos(2\pi x/a)$$, which is written in Fourier form as $$V(x) = \tfrac12V_0\,(e^{iGx} + e^{-iGx})$$ with $$G = 2\pi/a$$, so $$V_G = V_{-G} = V_0/2$$.

Evaluating $$E = \langle\psi\rvert V\lvert\psi\rangle$$ with $$\psi_1^2 = 1 + \cos(2\pi x/a)$$ and $$\psi_2^2 = 1 - \cos(2\pi x/a)$$ (normalized over a cell) gives $$E_{1,2} = \pm V_0/2$$ (the average of $$V$$ over a cell is zero). The gap between them is

$$\boxed{\;E_g\Big\rvert_{k = G/2} = 2\lvert V_{\vec G}\rvert\;}$$

In the example, $$E_g = 2\times V_0/2 = V_0$$. The gap at the zone boundary is twice the corresponding Fourier component of the potential. Gaps are open only where $$V_G \ne 0$$, and since $$V_G$$ decreases at larger $$\lvert\vec G\rvert$$, higher gaps are narrower.

## What the bands look like

Plot $$E(k)$$ in 1D. Far from the zone boundary, the energy is nearly the free-electron value $$E \approx \hbar^2k^2/2m$$. Near $$k = \pm\pi/a$$, the parabola flattens and splits: the curve approaches the boundary with zero slope (group velocity $$\to 0$$, a standing wave), and the gap separates the lower from the upper band.

![Free-electron parabola with gaps opening at the zone boundaries](/assets/images/cmp/nearly-free-bands.svg)

## Three ways to draw the bands

All describe the same information.

**Extended zone scheme.** Plot $$E$$ against $$k$$ over the whole line, with the $$n$$th band in the $$n$$th zone (for $$\pi(n-1)/a < \lvert k\rvert < \pi n/a$$). It looks like the free-electron parabola with jumps at the boundaries. Useful for seeing how close the bands are to free electrons.

**Reduced zone scheme.** Fold every band back into the first Brillouin zone, $$-\pi/a < k \le \pi/a$$ (by subtracting a reciprocal lattice vector). Each $$k$$ now has many energies, labelled by the band index $$n$$: $$\psi_{n,k}$$. This is the standard way to draw band structures and the natural one for Bloch's theorem.

**Periodic zone scheme.** Repeat the reduced zone over all of $$k$$-space, using $$E_n(k + G) = E_n(k)$$.

## Fermi surfaces

The **Fermi surface** is the surface in $$k$$-space on which $$E(\vec k) = E_F$$, the boundary between filled and empty states. For free electrons it is a sphere (a circle in 2D). In a crystal:

- For many metals the surface is nearly spherical, away from the zone boundary.
- It is **distorted near the zone boundary**, where the bands flatten.
- It meets the zone boundary at **right angles**, because the group velocity $$\vec v = \hbar^{-1}\nabla_kE$$ is zero (parallel to the boundary) there.

### Example: a square lattice

Take a 2D square lattice with lattice constant $$a$$. The first Brillouin zone is a square of side $$2\pi/a$$ and area $$(2\pi/a)^2$$. The number of $$k$$-states in the zone is $$N$$ (one per unit cell), and with two spins it holds $$2N$$ electrons.

- **One electron per cell (monovalent):** $$N$$ electrons fill half the zone. The free-electron Fermi circle has area $$\pi k_F^2 = \tfrac12(2\pi/a)^2$$, so $$k_F = \sqrt{2\pi}/a = \sqrt{2/\pi}\,(\pi/a) \approx 0.80\,\pi/a$$. The circle lies entirely inside the first zone: a **metal**.
- **Two electrons per cell (divalent):** $$2N$$ electrons exactly fill the area of the zone. A free-electron circle of the same area has $$k_F = \sqrt{4\pi}/a = (2/\sqrt\pi)(\pi/a) \approx 1.13\,\pi/a$$, which pokes out of the first zone into the second. A gap at the boundary *can* separate the two (insulator), but if the gap is small the second band starts to fill before the first is full: a **metal** (or semimetal).

![Fermi circle in a square Brillouin zone for one and two electrons per cell](/assets/images/cmp/fermi-square.svg)

## Going deeper

*To be written: the central equation for the nearly free electron approximation, solved for arbitrary $$k$$; the Harrison construction of Fermi surfaces in the extended zone; effective mass near a gap, $$m^*$$ and $$E_g$$; connection to the empty-lattice picture in 3D; de Haas–van Alphen measurements of Fermi surfaces.*

## Exercises

1. Consider a linear solid with lattice constant $$a$$. The wavefunctions at the zone boundary $$k = \pi/a$$ are $$\sqrt2\cos(\pi x/a)$$ and $$\sqrt2\sin(\pi x/a)$$, normalized over the unit cell. If the potential energy of an electron in the crystal is $$U(x) = U_0\cos(2\pi x/a)$$, the energy gap between these two states is: (A) 0 (B) $$U_0/2$$ (C) $$U_0$$ (D) $$2U_0$$. *(JEST)*
2. Why does a gap open at $$k = \pi/a$$ and not at a generic $$k$$?
3. A divalent metal has a 2D square lattice. Do free electrons fill exactly the first Brillouin zone?
4. Why does the Fermi surface cross the zone boundary at right angles?

<details markdown="1"><summary>Answers</summary>

1. $$E_{1,2} = \langle\psi\rvert U\lvert\psi\rangle$$ with $$\psi_1^2 = 1 + \cos(2\pi x/a)$$, $$\psi_2^2 = 1 - \cos(2\pi x/a)$$ and $$\langle\cos^2\rangle = \tfrac12$$ gives $$E_{1,2} = \pm U_0/2$$. The gap is $$U_0$$: **(C)**.
2. There, two plane waves $$e^{\pm i\pi x/a}$$ are degenerate in energy and are coupled by the Bragg reflection from the lattice. At other $$k$$ the coupled state has a very different energy, so the perturbation only slightly shifts it.
3. The free-electron Fermi circle with the same area as the zone has $$k_F = 1.13\pi/a$$, larger than the shortest distance $$\pi/a$$ to the zone boundary, so it extends beyond the first zone. It does not fit exactly inside.
4. At the zone boundary, the group velocity component normal to the boundary vanishes (standing waves), so $$\nabla_kE$$ is parallel to the boundary. The Fermi surface, being a level set of $$E$$, is perpendicular to $$\nabla_kE$$ and therefore meets the boundary at right angles.

</details>
