---
title: The reciprocal lattice
layout: course-section
---

Waves in a crystal, whether X-rays scattering from it or electrons moving through it, are described by wavevectors. The reciprocal lattice is the lattice of wavevectors that "fit" the crystal, and almost everything in the rest of this course is drawn in it.

## Three ways to define it

**Geometric.** Each point of the reciprocal lattice stands for a family of parallel planes in the real (direct) lattice. The vector to that point is normal to the planes, and its length is $$2\pi$$ divided by their spacing.

**Fourier.** The reciprocal lattice is the set of wavevectors $$\vec G$$ for which the plane wave $$e^{i\vec G\cdot\vec r}$$ has the periodicity of the lattice:

$$e^{i\vec G\cdot(\vec r + \vec R)} = e^{i\vec G\cdot\vec r} \quad\text{for all } \vec R \quad\Longleftrightarrow\quad e^{i\vec G\cdot\vec R} = 1.$$

So $$\vec G \cdot \vec R = 2\pi \times \text{integer}$$. Any function with the period of the lattice, such as the electron density, is a Fourier series in these $$\vec G$$ only.

**Algebraic.** Given primitive vectors $$\vec a_1, \vec a_2, \vec a_3$$,

$$\vec b_1 = 2\pi\frac{\vec a_2\times\vec a_3}{\vec a_1\cdot(\vec a_2\times\vec a_3)}, \quad \vec b_2 = 2\pi\frac{\vec a_3\times\vec a_1}{\vec a_1\cdot(\vec a_2\times\vec a_3)}, \quad \vec b_3 = 2\pi\frac{\vec a_1\times\vec a_2}{\vec a_1\cdot(\vec a_2\times\vec a_3)},$$

and the reciprocal lattice is

$$\vec G_{hkl} = h\vec b_1 + k\vec b_2 + l\vec b_3, \qquad h, k, l \in \mathbb{Z}.$$

## Properties

1. $$\vec a_i \cdot \vec b_j = 2\pi\,\delta_{ij}$$. With $$\vec R = n_1\vec a_1 + n_2\vec a_2 + n_3\vec a_3$$, this gives $$\vec G\cdot\vec R = 2\pi(n_1 h + n_2 k + n_3 l)$$, which ties the algebraic and Fourier definitions together.
2. $$\vec a_i$$ have dimensions of length, $$\vec b_i$$ of inverse length.
3. The reciprocal of the reciprocal lattice is the direct lattice.
4. $$\vec G_{hkl}$$ is normal to the $$(hkl)$$ planes, and the spacing of those planes is
$$d_{hkl} = \frac{2\pi}{\vert \vec G_{hkl}\vert }.$$
5. Volumes of primitive cells are inversely related:
$$\vec b_1\cdot(\vec b_2\times\vec b_3) = \frac{(2\pi)^3}{\vec a_1\cdot(\vec a_2\times\vec a_3)}.$$

The Wigner–Seitz cell of the reciprocal lattice is the **first Brillouin zone**.

## Reciprocals of common lattices

### Simple cubic

With $$\vec a_1 = a\hat x,\ \vec a_2 = a\hat y,\ \vec a_3 = a\hat z$$, we get $$\vec b_i = (2\pi/a)\,\hat x_i$$. The reciprocal of SC of side $$a$$ is SC of side $$2\pi/a$$, and

$$\vert \vec G_{hkl}\vert  = \frac{2\pi}{a}\sqrt{h^2+k^2+l^2} \quad\Rightarrow\quad d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}},$$

recovering the result of the section on [Miller indices](../miller-indices/).

### Body-centred cubic

Primitive vectors to three body centres:

$$\vec a_1 = \tfrac a2(-\hat x + \hat y + \hat z), \quad \vec a_2 = \tfrac a2(\hat x - \hat y + \hat z), \quad \vec a_3 = \tfrac a2(\hat x + \hat y - \hat z).$$

The cell volume is $$a^3/2$$, and

$$\vec b_1 = \tfrac{2\pi}{a}(\hat y + \hat z), \quad \vec b_2 = \tfrac{2\pi}{a}(\hat z + \hat x), \quad \vec b_3 = \tfrac{2\pi}{a}(\hat x + \hat y).$$

These are the primitive vectors of an **FCC lattice with cube side $$4\pi/a$$**.

### Face-centred cubic

$$\vec a_1 = \tfrac a2(\hat y + \hat z), \quad \vec a_2 = \tfrac a2(\hat z + \hat x), \quad \vec a_3 = \tfrac a2(\hat x + \hat y),$$

with volume $$a^3/4$$, give

$$\vec b_1 = \tfrac{2\pi}{a}(-\hat x + \hat y + \hat z), \quad \vec b_2 = \tfrac{2\pi}{a}(\hat x - \hat y + \hat z), \quad \vec b_3 = \tfrac{2\pi}{a}(\hat x + \hat y - \hat z),$$

a **BCC lattice with cube side $$4\pi/a$$**. So BCC and FCC are reciprocal to each other. The first Brillouin zone of FCC is the truncated octahedron familiar from band-structure plots of Si and Cu.

### 2D lattices

In 2D, take $$\vec a_3 = \hat z$$ and apply the same formulas; $$\vec b_3$$ drops out. For the hexagonal lattice with $$\vec a_1 = a\hat x$$ and $$\vec a_2 = a(\cos 120^\circ\,\hat x + \sin 120^\circ\,\hat y)$$, the cell area is $$\tfrac{\sqrt3}{2}a^2$$ and

$$\vec b_1 = \frac{2\pi}{a}\left(\hat x + \frac{\hat y}{\sqrt3}\right), \qquad \vec b_2 = \frac{2\pi}{a}\cdot\frac{2}{\sqrt3}\,\hat y.$$

Both have length $$4\pi/(\sqrt3 a)$$ and are $$60^\circ$$ apart: the reciprocal of a hexagonal lattice is hexagonal, rotated by $$30^\circ$$.

In 1D, with $$\vec a_1 = a\hat x$$, simply $$\vec b_1 = (2\pi/a)\hat x$$.

**Demo:** *Direct and reciprocal lattices side by side; drag a primitive vector and watch both change, with the first Brillouin zone drawn* (in preparation)

## Going deeper

*To be written: proof that $$\vec G_{hkl}$$ is normal to $$(hkl)$$ with spacing $$2\pi/\vert \vec G\vert $$; Fourier series of lattice-periodic functions; higher Brillouin zones; the HCP reciprocal lattice in full.*

## Exercises

1. For a 2D hexagonal lattice with $$\vec a_1 = a\hat x$$ and $$\vec a_2$$ at $$120^\circ$$ to it, which pair below are the reciprocal lattice vectors (in units of $$1/a$$)? (A) $$\left(\tfrac{4\pi}{3}, 0\right), \left(-\tfrac{2\pi}{3}, \tfrac{2\pi}{\sqrt3}\right)$$; (B) $$\left(2\pi, \tfrac{2\pi}{\sqrt3}\right), \left(0, \tfrac{4\pi}{\sqrt3}\right)$$. *(NET 2016, adapted)*
2. Show that the volume of the primitive cell of the reciprocal lattice is $$(2\pi)^3/V_c$$.
3. Show that the reciprocal of the reciprocal lattice is the direct lattice.
4. Using the FCC reciprocal vectors above, show that $$d_{111} = a/\sqrt3$$ for an FCC crystal, consistent with the cubic formula.

<details markdown="1"><summary>Answers</summary>

1. (B). From the text, $$\vec b_1 = \tfrac{2\pi}{a}(1, \tfrac{1}{\sqrt3})$$ and $$\vec b_2 = \tfrac{2\pi}{a}(0, \tfrac{2}{\sqrt3})$$. Check: $$\vec a_1\cdot\vec b_1 = 2\pi$$, $$\vec a_2\cdot\vec b_1 = 2\pi(-\tfrac12 + \tfrac12) = 0$$.
2. Use $$(\vec A\times\vec B)\times(\vec A\times\vec C) = [\vec A\cdot(\vec B\times\vec C)]\,\vec A$$ to evaluate $$\vec b_2\times\vec b_3$$, then dot with $$\vec b_1$$.
3. Apply the definition to the $$\vec b_i$$ and use $$\vec a_i\cdot\vec b_j = 2\pi\delta_{ij}$$.
4. The $$(111)$$ planes of the cubic cell correspond to $$\vec G = \tfrac{2\pi}{a}(1,1,1) = \vec b_1 + \vec b_2 + \vec b_3$$, so $$\vert \vec G\vert  = 2\pi\sqrt3/a$$ and $$d = a/\sqrt3$$.

</details>
