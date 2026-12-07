---
title: Diffraction of X-rays, neutrons and electrons
layout: course-section
---

We cannot see atoms in a crystal directly, but we can scatter waves off them. If the wavelength is comparable to the spacing between atoms, the scattered waves interfere, and the pattern of bright spots carries the structure of the crystal.

## Choosing a probe

To see structure on the scale of 1 Å, the probe's wavelength must be of that order.

| Probe | Wavelength | Energy for $$\lambda \approx 1$$ Å |
|---|---|---|
| X-ray photon | $$\lambda = hc/E \approx \dfrac{12.4}{E\,[\text{keV}]}$$ Å | ~ 10 keV |
| Neutron | $$\lambda = h/\sqrt{2m_nE} \approx \dfrac{0.28}{\sqrt{E\,[\text{eV}]}}$$ Å | ~ 0.08 eV (thermal neutrons) |
| Electron | $$\lambda = h/\sqrt{2m_eE} \approx \dfrac{12.3}{\sqrt{E\,[\text{eV}]}}$$ Å | ~ 150 eV |

X-rays scatter from electrons, so they see the electron density. Neutrons scatter from nuclei and from magnetic moments, so they can locate light atoms such as hydrogen and map magnetic order. Electrons interact strongly and penetrate only a few layers, so electron diffraction probes surfaces.

## Bragg's law

Bragg treated the crystal as a stack of planes that partially reflect the incoming wave. Waves reflected from neighbouring planes, a distance $$d$$ apart, differ in path by $$2d\sin\theta$$, where $$\theta$$ is the angle between the beam and the planes. They add constructively when

$$2d\sin\theta = n\lambda, \qquad n = 1, 2, 3, \ldots$$

$$\theta$$ is the **glancing** (Bragg) angle; the beam is deflected by $$2\theta$$, the **scattering angle**. The integer $$n$$ is the order of reflection.

Since $$\sin\theta \le 1$$, diffraction needs $$\lambda \le 2d$$: this is why visible light, with $$\lambda \sim 5000$$ Å, cannot diffract from a crystal.

### Higher orders as other planes

For a cubic crystal, $$d_{246} = d_{123}/2$$. So the second-order reflection from $$(123)$$,

$$2 d_{123}\sin\theta = 2\lambda,$$

is the same condition as the first-order reflection from $$(246)$$, $$2d_{246}\sin\theta = \lambda$$. In general the $$n$$th order from $$(hkl)$$ is the first order from $$(nh\ nk\ nl)$$. This is why we keep indices like $$(200)$$ unreduced: we can then always write $$2d\sin\theta = \lambda$$.

## The Laue condition

Let the incoming wave have wavevector $$\vec k_i$$ and the outgoing $$\vec k_f$$, with $$\vert \vec k_i\vert  = \vert \vec k_f\vert  = 2\pi/\lambda$$ for elastic scattering. Define the scattering vector $$\Delta\vec k = \vec k_f - \vec k_i$$. The scattered amplitude is a sum over atoms of phases $$e^{-i\Delta\vec k\cdot\vec R}$$ (shown in the section on [the structure factor](../structure-factor/)), and for a large crystal it is non-zero only when every phase is 1. So

$$\Delta\vec k = \vec G,$$

a reciprocal lattice vector. This is the **Laue condition**.

### Laue implies Bragg

Square $$\vec k_f = \vec k_i + \vec G$$ and use $$\vert \vec k_f\vert  = \vert \vec k_i\vert  = k$$:

$$G^2 + 2\vec G\cdot\vec k_i = 0.$$

If the beam makes angle $$\theta$$ with the planes normal to $$\vec G$$, then $$\vec G\cdot\vec k_i = -Gk\sin\theta$$, so $$G = 2k\sin\theta$$. With $$G = 2\pi n/d$$ and $$k = 2\pi/\lambda$$, this is $$2d\sin\theta = n\lambda$$.

## The Ewald sphere

Ewald's construction shows the Laue condition geometrically.

1. Draw the reciprocal lattice.
2. Draw $$\vec k_i$$ so that it ends on a reciprocal lattice point (the origin $$O$$).
3. Draw a sphere of radius $$k = 2\pi/\lambda$$ centred on the start of $$\vec k_i$$.

Any reciprocal lattice point lying on the sphere gives a diffracted beam, along the line from the centre to that point. For a fixed crystal and a single wavelength, the sphere usually passes through no points except $$O$$, so there is no diffraction. Experiments get around this by:

- **Laue method**: a range of wavelengths (a family of spheres)
- **Rotating crystal**: rotate the crystal, and so the reciprocal lattice
- **Powder method**: many small crystals at random orientations

**Demo:** *Ewald sphere in 2D: change wavelength and crystal angle, see which reflections light up* (in preparation)

## Going deeper

*To be written: kinematic versus dynamical diffraction; Debye–Waller factor and the effect of thermal motion on peak intensity; peak width and the Scherrer formula; magnetic neutron scattering; inelastic scattering and phonon measurement.*

## Exercises

1. The second-order maximum in the diffraction of X-rays of wavelength 0.20 nm from a simple cubic crystal occurs at a glancing angle of $$30^\circ$$. Find the spacing of the planes. *(JEST 2012)*
2. X-rays fall on a powder of a simple cubic material with lattice constant 5.5 Å. Find the longest wavelength that can diffract from the $$(005)$$ planes. *(TIFR 2020)*
3. What neutron energy gives a de Broglie wavelength of 1 Å? Compare it with $$k_BT$$ at room temperature.
4. Using the Ewald construction, show that no diffraction is possible if $$\lambda > 2d_\text{max}$$, where $$d_\text{max}$$ is the largest interplanar spacing.

<details markdown="1"><summary>Answers</summary>

1. $$d = n\lambda/(2\sin\theta) = 2 \times 2\text{ Å}/(2 \times \tfrac12) = 4$$ Å.
2. $$d_{005} = a/5 = 1.1$$ Å; $$\lambda_\text{max} = 2d_{005} = 2.2$$ Å.
3. $$E = (0.28/1)^2 \approx 0.08$$ eV, about $$3k_BT$$ at 300 K, which is why "thermal" neutrons from a reactor are ideal.
4. The sphere has diameter $$2k = 4\pi/\lambda$$. The shortest non-zero $$\vec G$$ has length $$2\pi/d_\text{max}$$. If $$4\pi/\lambda < 2\pi/d_\text{max}$$, the sphere is too small to reach any point other than $$O$$.

</details>
