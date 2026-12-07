---
title: Structure factor and missing reflections
layout: course-section
---

Bragg's law tells us *where* diffraction peaks can appear. It does not tell us how bright they are, or why some allowed peaks are missing altogether. For that we need to add up the waves scattered by every electron in the crystal.

## Scattering from one electron

An X-ray's electric field $$\vec E_0 e^{i(\vec k_i\cdot\vec r - \omega t)}$$ shakes a nearly free electron. For a non-relativistic electron the magnetic force is negligible, so

$$m\ddot{\vec r} = -e\vec E_0\, e^{i(\vec k_i\cdot\vec r - \omega t)}.$$

The electron oscillates at the same frequency and becomes a radiating dipole $$\vec p = -e\vec r$$. Far away, at distance $$R$$ in direction $$\hat n$$, it radiates a field

$$\vec E_\text{sc} \propto \frac{e^2}{mc^2}\,\hat n\times(\hat n\times\vec E_0)\,\frac{e^{i(kR - \omega t)}}{R}.$$

This is **Thomson scattering**. What matters for diffraction is the phase. An electron at position $$\vec r$$ rather than the origin adds an extra phase: the path in is longer by $$\hat k_i\cdot\vec r$$ and the path out shorter by $$\hat k_f\cdot\vec r$$. In total the wave picks up

$$e^{-i(\vec k_f - \vec k_i)\cdot\vec r} = e^{-i\vec q\cdot\vec r}, \qquad \vec q = \vec k_f - \vec k_i.$$

## Adding up the electrons

If the electron number density is $$\rho(\vec r)$$, the total scattered amplitude is

$$A(\vec q) \propto \int d^3r\; \rho(\vec r)\, e^{-i\vec q\cdot\vec r},$$

the **Fourier transform of the electron density**. The measured intensity is $$\vert A\vert ^2$$.

### Atomic form factor

For one atom with electron density $$\rho_a(\vec r)$$,

$$f(\vec q) = \int d^3r\; \rho_a(\vec r)\, e^{-i\vec q\cdot\vec r} = \frac{\text{amplitude scattered by the atom}}{\text{amplitude scattered by one electron}}.$$

In the forward direction, $$\vec q \to 0$$, every electron scatters in phase and $$f \to Z$$, the atomic number. At larger angles the electrons scatter out of phase and $$f$$ falls below $$Z$$.

### Lattice sum and structure factor

The crystal's density is a sum of atomic densities, $$\rho(\vec r) = \sum_i \rho_{a,i}(\vec r - \vec R_i)$$, so the amplitude splits into two factors:

$$A(\vec q) \propto \underbrace{\sum_{\vec R} e^{-i\vec q\cdot\vec R}}_{\text{lattice}}\ \times\ \underbrace{\sum_j f_j\, e^{-i\vec q\cdot\vec r_j}}_{\text{basis}}.$$

The lattice sum over $$N$$ cells is $$N$$ when $$\vec q = \vec G$$ and essentially zero otherwise. This is the Laue condition of the section on [diffraction](../diffraction/). The basis sum, evaluated at $$\vec q = \vec G$$, is the **geometric structure factor**:

$$S_{\vec G} = \sum_j f_j\, e^{-i\vec G\cdot\vec r_j}, \qquad I \propto \vert S_{\vec G}\vert ^2.$$

If $$S_{\vec G} = 0$$, the reflection is absent even though Bragg's law allows it.

## Cubic crystals

Use the simple cubic cell with basis atoms at $$\vec r_j = a(x_j, y_j, z_j)$$, $$0 \le x_j, y_j, z_j < 1$$. With $$\vec G = \tfrac{2\pi}{a}(h, k, l)$$,

$$S(hkl) = \sum_j f_j\, e^{-2\pi i (h x_j + k y_j + l z_j)}.$$

### Simple cubic

One atom at the origin: $$S = f$$. Never zero, so **all reflections appear**.

### BCC

Treated as SC with a two-atom basis at $$(0,0,0)$$ and $$(\tfrac12, \tfrac12, \tfrac12)$$:

$$S = f_1 + f_2\, e^{-i\pi(h+k+l)}.$$

For identical atoms, $$S = f\,[1 + (-1)^{h+k+l}]$$:

$$S = \begin{cases} 2f & h + k + l \text{ even} \\ 0 & h + k + l \text{ odd} \end{cases}$$

So $$(100)$$, $$(111)$$ and $$(210)$$ are missing; $$(110)$$, $$(200)$$ and $$(211)$$ are present. Physically, for $$(100)$$ the body-centre atoms form a plane halfway between the cube faces, and their reflections arrive exactly out of phase.

### FCC

SC with four atoms at $$(0,0,0)$$, $$(\tfrac12,\tfrac12,0)$$, $$(\tfrac12,0,\tfrac12)$$, $$(0,\tfrac12,\tfrac12)$$:

$$S = f\left[1 + e^{-i\pi(h+k)} + e^{-i\pi(k+l)} + e^{-i\pi(l+h)}\right].$$

| $$h, k, l$$ | $$S$$ |
|---|---|
| all even or all odd | $$4f$$ |
| mixed | 0 |

So $$(111)$$, $$(200)$$, $$(220)$$ appear; $$(100)$$, $$(110)$$, $$(210)$$ do not.

### NaCl and KCl

NaCl is FCC with a basis of Cl at $$0$$ and Na at $$\tfrac12(1,1,1)$$. The structure factor is the FCC factor times a basis factor:

$$S = \begin{cases} 4(f_\text{Cl} + f_\text{Na}) & h, k, l \text{ all even} \\ 4(f_\text{Cl} - f_\text{Na}) & h, k, l \text{ all odd} \\ 0 & \text{mixed} \end{cases}$$

In KCl, K$$^+$$ and Cl$$^-$$ both have 18 electrons, so $$f_\text{K} \approx f_\text{Cl}$$ and the all-odd peaks nearly vanish. The pattern then looks like that of a simple cubic crystal with side $$a/2$$.

**Demo:** *Powder pattern generator: choose SC, BCC, FCC, NaCl or diamond and see which peaks appear at which $$2\theta$$* (in preparation)

## Going deeper

*To be written: diamond structure and its extra absences ($$h + k + l = 4n + 2$$); the phase problem and why intensities alone do not give $$\rho(\vec r)$$; Patterson function; temperature dependence through the Debye–Waller factor.*

## Exercises

1. Which of these planes give no diffraction peak in a BCC crystal? (a) $$(311)$$; (b) $$(135)$$; (c) $$(244)$$; (d) $$(212)$$; (e) $$(010)$$; (f) $$(112)$$.
2. Which planes are absent in the diffraction pattern of an FCC crystal? (a) $$(111)$$; (b) $$(121)$$; (c) $$(142)$$; (d) $$(224)$$.
3. In the powder pattern of a BCC crystal taken with Cu K$$_\alpha$$ X-rays ($$\lambda = 1.54$$ Å), the $$(002)$$ reflection is seen at $$2\theta = 60^\circ$$. Find the lattice parameter.
4. List the first four reflections, in order of increasing angle, for SC, BCC and FCC. Explain how the ratio $$\sin^2\theta_2/\sin^2\theta_1$$ identifies the lattice.
5. Show that for the diamond structure $$S = 0$$ when $$h + k + l = 4n + 2$$ with $$h, k, l$$ all even.

<details markdown="1"><summary>Answers</summary>

1. $$h + k + l$$ odd is absent: (a) 5, (b) 9, (d) 5, (e) 1. Present: (c) 10, (f) 4.
2. Mixed indices are absent: (b) and (c).
3. $$d_{002} = a/2$$ and $$\theta = 30^\circ$$, so $$2(a/2)\sin 30^\circ = \lambda$$, giving $$a = 2\lambda = 3.08$$ Å.
4. $$\sin^2\theta \propto h^2 + k^2 + l^2$$. SC: 1, 2, 3, 4 (100, 110, 111, 200). BCC: 2, 4, 6, 8 (110, 200, 211, 220). FCC: 3, 4, 8, 11 (111, 200, 220, 311). The first ratio is 4/3 for FCC but 2 for both SC and BCC. SC and BCC both give the ratios 1, 2, 3, 4, 5, 6, … for the first six lines; they differ at the seventh, because no integers give $$h^2+k^2+l^2 = 7$$, so SC jumps to 8 while BCC continues to 14/2 = 7.
5. Diamond is FCC with an extra atom at $$\tfrac14(1,1,1)$$, so $$S = S_\text{FCC}\,[1 + e^{-i\pi(h+k+l)/2}]$$. For all-even indices with $$h + k + l = 4n + 2$$, the bracket is $$1 + e^{-i\pi(2n+1)} = 0$$.

</details>
