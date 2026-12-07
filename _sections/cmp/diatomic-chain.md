---
title: The diatomic chain
layout: course-section
---

Most crystals have more than one atom per unit cell. The simplest model that captures what happens is a chain with two different masses. It brings in a new kind of vibration, the optical mode, and a gap in the spectrum.

## Setting up

Each unit cell of length $$a$$ holds two atoms, of mass $$m_1$$ and $$m_2$$, joined by identical springs of constant $$C$$. Let $$u_n$$ be the displacement of the atom of mass $$m_1$$ in the $$n$$th cell and $$v_n$$ that of the atom of mass $$m_2$$.

Each atom is pulled by its two neighbours, which are both of the other kind:

$$m_1\ddot u_n = C\,(v_n + v_{n-1} - 2u_n), \qquad m_2\ddot v_n = C\,(u_{n+1} + u_n - 2v_n).$$

Try one plane wave for each kind of atom, with the same $$k$$ and $$\omega$$ but different amplitudes:

$$u_n = u\,e^{i(kna - \omega t)}, \qquad v_n = v\,e^{i(kna - \omega t)}.$$

Substituting gives two linear equations:

$$\left(\frac{2C}{m_1} - \omega^2\right)u = \frac{C}{m_1}(1 + e^{-ika})\,v, \qquad \left(\frac{2C}{m_2} - \omega^2\right)v = \frac{C}{m_2}(1 + e^{ika})\,u.$$

A non-zero solution requires the determinant of the coefficients to vanish. Multiplying the two equations,

$$(2C - m_1\omega^2)(2C - m_2\omega^2) = C^2\,\lvert 1 + e^{ika}\rvert^2 = 4C^2\cos^2\frac{ka}{2}.$$

Using $$4\cos^2 = 4 - 4\sin^2$$ and expanding, this becomes a quadratic in $$\omega^2$$:

$$m_1m_2\,\omega^4 - 2C(m_1 + m_2)\,\omega^2 + 4C^2\sin^2\frac{ka}{2} = 0.$$

## The dispersion relation

The two roots are

$$\boxed{\;\omega_\pm^2 = \frac{C}{\mu}\left[1 \pm \sqrt{1 - \frac{4\mu}{M}\sin^2\frac{ka}{2}}\;\right]\;}$$

with $$M = m_1 + m_2$$ the total mass and $$\mu = m_1m_2/(m_1 + m_2)$$ the reduced mass. There are now **two branches** for each $$k$$.

![Dispersion of the diatomic chain: an acoustic branch starting from zero and an optical branch above a gap](/assets/images/cmp/diatomic-dispersion.svg)

**Small $$k$$** ($$ka \ll 1$$). Expanding the square root gives

$$\omega_+^2 \approx \frac{2C}{\mu}\left[1 - \frac{\mu}{M}\Big(\frac{ka}{2}\Big)^2\right], \qquad \omega_-^2 \approx \frac{2C}{M}\Big(\frac{ka}{2}\Big)^2.$$

So $$\omega_+ \to \sqrt{2C/\mu}$$, a finite frequency at $$k = 0$$ that bends down like a parabola, while $$\omega_- \approx \sqrt{C/2M}\;ka$$ is linear in $$k$$, like sound. The lower branch is the **acoustic** branch and the upper one the **optical** branch.

**At the zone boundary**, $$k = \pi/a$$, $$\sin(ka/2) = 1$$ and the square root becomes $$\lvert m_1 - m_2\rvert/M$$. Then

$$\omega_+ = \sqrt{\frac{2C}{m_\text{light}}}, \qquad \omega_- = \sqrt{\frac{2C}{m_\text{heavy}}},$$

with $$m_\text{light} = \min(m_1,m_2)$$ and $$m_\text{heavy} = \max(m_1,m_2)$$. Between $$\sqrt{2C/m_\text{heavy}}$$ and $$\sqrt{2C/m_\text{light}}$$ there are no propagating waves: a **frequency gap**. The gap closes when $$m_1 = m_2$$, and the two branches join into the monatomic curve (the zone being then twice the size).

## What the atoms do

The ratio of amplitudes comes from the first equation: $$u/v = C(1 + e^{-ika})/(2C - m_1\omega^2)$$.

![Atom displacements in an acoustic mode and an optical mode](/assets/images/cmp/mode-patterns.svg)

- **Acoustic branch, $$k \to 0$$:** $$u/v$$ is real and positive. The two kinds of atom move **in phase**, like a long-wavelength sound wave. The unit cell moves as a whole.
- **Optical branch, $$k \to 0$$:** $$u/v = -m_2/m_1$$. The atoms move **out of phase**, with the centre of mass of the cell fixed. In an ionic crystal the two atoms carry opposite charges, so this motion has an oscillating electric dipole and interacts with light. That is why it is called optical: it absorbs infrared radiation.

At the zone boundary, $$1 + e^{-ika} = 0$$ and the two equations decouple:

- **Acoustic** ($$\omega^2 = 2C/m_\text{heavy}$$): only the *heavy* atoms move; the light ones stay at rest.
- **Optical** ($$\omega^2 = 2C/m_\text{light}$$): only the *light* atoms move; the heavy ones stay at rest.

## Branches in higher dimensions

If a crystal has $$p$$ atoms per unit cell in $$d$$ dimensions, there are $$pd$$ branches in total: $$d$$ acoustic and $$(p-1)d$$ optical. For example:

| $$d$$ | $$p$$ | acoustic | optical |
|---|---|---|---|
| 1 | 1 | 1 | 0 |
| 1 | 2 | 1 | 1 |
| 3 | 2 | 3 | 3 |
| 3 | 4 | 3 | 9 |
| 2 | 4 | 2 | 6 |

The total number of normal modes is $$Npd$$, the number of degrees of freedom of $$N$$ unit cells.

**Demo:** *Diatomic chain animation: choose the mass ratio and the wavevector; the gap closes as $$m_1 \to m_2$$* (in preparation)

## Going deeper

*To be written: the full 3D polarization structure (longitudinal and transverse branches, LO–TO splitting in ionic crystals); coupling of optical phonons to light, polaritons; the gap and band-edge standing waves; real dispersion curves of Si, Ge and NaCl measured by inelastic neutron scattering.*

## Exercises

1. A 1D diatomic chain has masses $$m_1 < m_2$$. At the boundary of the first Brillouin zone, which statement is true? (A) Atoms of mass $$m_2$$ are at rest in the optical mode, while they vibrate in the acoustic mode. (B) Atoms of mass $$m_1$$ are at rest in the optical mode. (C) Both types vibrate with equal amplitude in both modes. (D) Atoms vibrate with unequal amplitudes in the optical mode. *(GATE 2016)*
2. A 2D crystal has 4 atoms per unit cell. How many acoustic and how many optical branches does it have?
3. For a diatomic chain with $$m_1 = 1$$ and $$m_2 = 4$$ (arbitrary units) and $$C = 1$$, find $$\omega_+$$ and $$\omega_-$$ at the zone boundary and the width of the gap.
4. Show that at $$k = 0$$ the optical mode has $$m_1u + m_2v = 0$$.

<details markdown="1"><summary>Answers</summary>

1. **(A).** At the boundary the heavy atoms ($$m_2$$) are at rest in the optical mode and move in the acoustic mode.
2. $$d = 2$$, $$p = 4$$: 2 acoustic and $$(4-1)\times2 = 6$$ optical branches (8 in all).
3. $$\omega_+ = \sqrt{2C/m_1} = \sqrt2 = 1.41$$, $$\omega_- = \sqrt{2C/m_2} = \sqrt{0.5} = 0.71$$, so the gap runs from $$0.71$$ to $$1.41$$ and has width $$0.71$$ (exactly half of $$\omega_+$$).
4. At $$k = 0$$ the first equation reads $$(2C/m_1 - \omega^2)\,u = (2C/m_1)\,v$$. With $$\omega^2 = 2C/\mu = 2C/m_1 + 2C/m_2$$ the bracket is $$-2C/m_2$$, so $$-(2C/m_2)\,u = (2C/m_1)\,v$$, i.e. $$m_1u + m_2v = 0$$. The centre of mass of the cell stays fixed.

</details>
