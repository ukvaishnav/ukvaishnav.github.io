---
title: "Dipoles and the multipole expansion"
layout: course-section
---

## The electric dipole

Two charges $$\pm q$$ separated by $$\vec d$$ (pointing from $$-q$$ to $$+q$$) form a dipole with moment

$$
\vec p=q\vec d .
$$

In terms of positions, $$\vec p=q(\vec r_+-\vec r_-)=\sum_iq_i\vec r_i$$. For a general distribution,

$$
\boxed{\vec p=\int\vec r\,\rho(\vec r)\,d^3r}.
$$

**Dependence on the origin.** Shift the origin so that every position becomes $$\vec r\to\vec r-\vec a$$:

$$
\vec p\;\to\;\vec p'=\int(\vec r-\vec a)\rho\,d^3r=\vec p-Q\vec a,\qquad Q=\int\rho\,d^3r .
$$

**The dipole moment is independent of origin only when the total charge is zero.** More generally, the first non-vanishing multipole moment is coordinate-independent, and every higher one depends on the origin:

| System | Charge | Dipole | Quadrupole and higher |
|---|---|---|---|
| Single charge $$q$$ | $$q$$ (independent) | depends on origin | depend on origin |
| Pair $$\pm q$$ | 0 | $$qd$$ (independent) | depend on origin |
| Linear quadrupole $$q,-2q,q$$ | 0 | 0 | non-zero (independent); octupole depends |

**Example.** Charges $$q$$ at $$(0,0)$$, $$-3q$$ at $$(l,0)$$ and $$2q$$ at $$\left(\tfrac l2,\tfrac{\sqrt3}{2}l\right)$$:

$$
\vec p=-3q\,l\,\hat i+2q\left(\tfrac l2\hat i+\tfrac{\sqrt3}{2}l\,\hat j\right)=ql\left(-2\hat i+\sqrt3\,\hat j\right),\qquad\vert \vec p\vert =\sqrt7\,ql .
$$

The total charge is zero here, so this answer holds for any origin.

## Potential and field of a dipole

At distance $$r\gg d$$, the distances to the two charges are $$r_\pm\approx r\mp\tfrac d2\cos\theta$$:

$$
V=kq\left[\frac{1}{r-\tfrac d2\cos\theta}-\frac{1}{r+\tfrac d2\cos\theta}\right]=\frac{kqd\cos\theta}{r^2-\tfrac{d^2}{4}\cos^2\theta}\approx\frac{kp\cos\theta}{r^2}.
$$

The **ideal (point) dipole** is the limit $$d\to0$$, $$q\to\infty$$ with $$p=qd$$ fixed:

$$
V_\text{dip}=\frac{kp\cos\theta}{r^2}=\frac{k\,\vec p\cdot\hat r}{r^2}.
$$

The field follows from $$\vec E=-\vec\nabla V$$ with $$\vec\nabla=\hat r\,\partial_r+\hat\theta\,\tfrac1r\partial_\theta+\hat\phi\,\tfrac{1}{r\sin\theta}\partial_\phi$$:

$$
\vec E=\frac{kp}{r^3}\left(2\cos\theta\,\hat r+\sin\theta\,\hat\theta\right)=\frac{k}{r^3}\Big[3(\vec p\cdot\hat r)\hat r-\vec p\Big].
$$

- On the axis ($$\theta=0$$): $$E=2kp/r^3$$, along $$\vec p$$.
- On the equator ($$\theta=\pi/2$$): $$E=kp/r^3$$, opposite to $$\vec p$$.
- In general $$V_\text{dip}\propto1/r^2$$ and $$E_\text{dip}\propto1/r^3$$.

<div class="eq-demo" data-demo="dipole-field"></div>

{% include find-page.html slug="demo-dipole-field" %}
*What you are seeing:* Dipole field lines and equipotentials, with adjustable separation, to watch the physical dipole approach the ideal one.

*How it works:* the model and the equations behind it are explained on the page [Demo: the physical dipole and the ideal dipole]({{ found_page.url | relative_url }}).

## Torque and force on a dipole

Recall the torque $$\vec\tau=\sum_i\vec r_i\times\vec F_i$$. Under a shift of origin $$\vec r\to\vec r+\vec r_0$$, $$\vec\tau'=\vec\tau+\vec r_0\times\sum\vec F_i$$. **If the net force vanishes, the torque is the same about every point.**

**Uniform field.** The forces on the two charges cancel, $$\vec F_\text{dip}=0$$, and

$$
\vec\tau=q(\vec r_+-\vec r_-)\times\vec E=\vec p\times\vec E .
$$

**Example: oscillating dipole.** Charges $$(q,m)$$ and $$(-q,m)$$ sit on a light rigid rod of length $$l$$ in a uniform field $$E$$. The torque about the centre is $$qlE\sin\theta$$, and the moment of inertia is $$2m(l/2)^2=\tfrac12ml^2$$:

$$
\ddot\theta=-\frac{2qE}{ml}\sin\theta\approx-\frac{2qE}{ml}\theta
\;\Rightarrow\;
f=\frac{1}{2\pi}\sqrt{\frac{2qE}{ml}} .
$$

**Non-uniform field.** The net force is $$\vec F=q\left[\vec E(\vec r_+)-\vec E(\vec r_-)\right]$$, with $$\vec r_+=\vec r_-+\vec d$$. Taylor-expand (the section on [vector calculus and the Dirac delta]({{ '/teaching/emt/vector-calculus/' | relative_url }})) each component:

$$
\vec E(\vec r_-+\vec d)=\vec E(\vec r_-)+(\vec d\cdot\vec\nabla)\vec E+\cdots
\;\Rightarrow\;
\vec F=q(\vec d\cdot\vec\nabla)\vec E+O(d^2)\;\xrightarrow{\text{point dipole}}\;\boxed{\vec F=(\vec p\cdot\vec\nabla)\vec E}.
$$

*Exercise:* show that $$\vec\tau=\vec p\times\vec E$$ still holds for a point dipole in a non-uniform field (about the dipole's own position).

### Energy of a dipole in a field

The torque is restoring, so energy is stored. With $$\tau=-pE\sin\theta$$ (the sign says it opposes the angular displacement),

$$
U(\theta_2)-U(\theta_1)=-\int_{\theta_1}^{\theta_2}\tau\,d\theta=-pE(\cos\theta_2-\cos\theta_1).
$$

Choosing $$U(\pi/2)=0$$:

$$
\boxed{U=-pE\cos\theta=-\vec p\cdot\vec E},\qquad \vec F=-\vec\nabla U=(\vec p\cdot\vec\nabla)\vec E .
$$

- $$\vec p\parallel\vec E$$ ($$\theta=0$$): $$\tau=0$$, minimum energy, **stable** equilibrium.
- $$\vec p\perp\vec E$$: largest torque, $$\tau=pE$$.
- $$\vec p$$ antiparallel to $$\vec E$$ ($$\theta=\pi$$): $$\tau=0$$, maximum energy, **unstable** equilibrium.

### Dipole–dipole interaction

**Example.** Two coaxial dipoles $$\vec p_1\to\ \ \vec p_2\to$$ a distance $$d$$ apart. $$\vec p_2$$ sits on the axis of $$\vec p_1$$, where $$E_1=2kp_1/d^3$$:

$$
U=-\vec p_2\cdot\vec E_1=-\frac{2kp_1p_2}{d^3},\qquad F=-\frac{\partial U}{\partial d}=-\frac{6kp_1p_2}{d^4}\ \text{(attractive)}.
$$

**Example.** $$\vec p_1$$ points along $$+x$$, and $$\vec p_2$$ points along $$+y$$ and sits on the x-axis (on the axis of $$\vec p_1$$). Sketch the field lines of $$\vec p_1$$ through $$\vec p_2$$: the force on $$\vec p_2$$ is along $$+y$$, and the torque turns $$\vec p_2$$ clockwise, toward the local field direction.

**Example: charge oscillating through a ring.** A charge $$(-q,m)$$ sits at the centre of a ring $$(Q,R)$$ and is nudged along the axis. The ring's axial field is $$kQx/(x^2+R^2)^{3/2}\approx kQx/R^3$$ for $$x\ll R$$, so

$$
m\ddot x=-\frac{kQq}{R^3}x\;\Rightarrow\;f=\frac{1}{2\pi}\sqrt{\frac{kQq}{mR^3}} .
$$

<img src="{{ '/assets/images/emt/multipole-charges.svg' | relative_url }}" alt="A single charge, a pair of opposite charges and a square of four alternating charges, labelled monopole, dipole and quadrupole with potentials falling as 1/r, 1/r squared and 1/r cubed.">

*The first three terms of the expansion correspond to these arrangements of charge, and each extra order brings one more power of $$1/r$$.*

## The multipole expansion

For a localized distribution, the exact potential is $$V(\vec r)=k\int\dfrac{\rho(\vec r')\,d^3r'}{\vert \vec r-\vec r'\vert }$$. Far away ($$r\gg r'$$), Taylor-expand $$1/\vert \vec r-\vec r'\vert $$ about $$\vec r'=0$$:

$$
\frac{1}{\vert \vec r-\vec r'\vert }=\frac1r+\vec r'\cdot\vec\nabla'\!\left(\frac{1}{\vert \vec r-\vec r'\vert }\right)\Big\vert _{\vec r'=0}+\cdots=\frac1r+\frac{\hat r\cdot\vec r'}{r^2}+\cdots
$$

Here $$\vec\nabla'$$ is the gradient with respect to $$\vec r'$$. Substituting,

$$
V(\vec r)=\underbrace{\frac{kQ}{r}}_{\text{monopole }(2^0)}+\underbrace{\frac{k\,\vec p\cdot\hat r}{r^2}}_{\text{dipole }(2^1)}+\underbrace{\frac{(\cdots)}{r^3}}_{\text{quadrupole }(2^2)}+\underbrace{\frac{(\cdots)}{r^4}}_{\text{octupole }(2^3)}+\cdots
$$

with $$Q=\int\rho\,d^3r'$$ and $$\vec p=\int\vec r'\rho\,d^3r'$$. The $$2^l$$-pole term goes as

$$
V\sim\frac{1}{r^{l+1}},\qquad E\sim\frac{1}{r^{l+2}}.
$$

The monopole moment is a scalar, the dipole a vector and the quadrupole a (rank-2) tensor.

**Example: charges on a cube.** Charges $$\pm q$$ sit on the corners of a cube so that every edge joins opposite charges. The total charge, the dipole moment and the quadrupole moment all vanish, but the octupole does not. So far away $$V\sim1/r^4$$. If instead the charges are arranged so that the quadrupole moment survives, $$V\sim1/r^3$$ and $$E\sim1/r^4$$.

**Example: linear quadrupole.** $$+q$$ at $$z=\pm a$$ and $$-2q$$ at the origin. Expanding each $$1/\vert \vec r\mp a\hat z\vert $$ in Legendre polynomials (the section on [separation of variables]({{ '/teaching/emt/separation/' | relative_url }})), the $$l=0$$ and odd-$$l$$ terms cancel, leaving

$$
V(r,\theta)\approx\frac{qa^2}{4\pi\epsilon_0r^3}\left(3\cos^2\theta-1\right).
$$

**Example: planar quadrupole.** $$+q$$ at $$(\pm a,0,0)$$ and $$-q$$ at $$(0,\pm a,0)$$. At $$(r,0,0)$$ with $$r\gg a$$,

$$
V=\frac{q}{4\pi\epsilon_0}\left[\frac{1}{r-a}+\frac{1}{r+a}-\frac{2}{\sqrt{r^2+a^2}}\right]\approx\frac{q}{4\pi\epsilon_0}\left[\frac2r+\frac{2a^2}{r^3}-\frac2r+\frac{a^2}{r^3}\right]=\frac{3qa^2}{4\pi\epsilon_0r^3}.
$$

The charge and the dipole moment both vanish, so the leading term is a quadrupole and falls as $$r^{-3}$$.

## Which multipole dominates? A working recipe

Many exam problems give a cluster of point charges and ask how $$V$$ (or $$E$$) falls off far away. The answer is set by the **first non-zero moment**: if it is the $$2^l$$-pole, then $$V\sim1/r^{l+1}$$ and $$E\sim1/r^{l+2}$$. Two facts keep the search short. The lowest non-zero moment does not depend on where the origin is placed (the dipole moment does, when $$Q\neq0$$), and the names count the order of the term, not the number of charges: *three* charges $$q,-2q,q$$ on a line give a quadrupole, and *six* charges on a hexagon can give an octupole.

**The recipe.** Work down the list and stop at the first non-zero moment.

1. **Monopole.** $$Q=\sum_iq_i$$. If $$Q\neq0$$, then $$V\sim1/r$$.
2. **Dipole.** $$p_x=\sum q_ix_i$$, and likewise $$p_y,p_z$$. If any is non-zero, then $$V\sim1/r^2$$.
3. **Quadrupole.** Compute the second moments $$\sum qx^2,\ \sum qy^2,\ \sum qz^2,\ \sum qxy,\ \sum qyz,\ \sum qzx$$. The traceless tensor $$Q_{jk}=\sum q(3x_jx_k-r^2\delta_{jk})$$ vanishes only if all three cross sums are zero **and** $$\sum qx^2=\sum qy^2=\sum qz^2$$. Otherwise $$V\sim1/r^3$$. For a planar arrangement ($$z=0$$) the conditions are $$\sum qx^2=\sum qy^2=0$$ and $$\sum qxy=0$$.
4. **Octupole and beyond.** If all of the above vanish, look for the first non-zero $$l$$, usually read off from the symmetry.

**Symmetry shortcuts.**

- *Inversion.* Under $$\vec r\to-\vec r$$ the $$l$$-th moment picks up $$(-1)^l$$. If every charge has an **equal** charge directly opposite it, all odd moments vanish (dipole, octupole, ...). If every charge has an **opposite** charge directly opposite it, all even moments vanish (monopole, quadrupole, ...).
- *Rotation.* If the arrangement is unchanged by a rotation of $$2\pi/n$$ about the $$z$$-axis, only harmonics with $$m=0,\pm n,\pm2n,\dots$$ survive. In particular a 3-fold or 4-fold arrangement has no in-plane dipole, since a vector in the plane cannot stay unchanged under such a rotation.
- *Alternating charges on a ring.* For $$N$$ (even) charges $$\pm q$$ alternating around a circle, the charges vary as $$\cos\tfrac N2\phi$$ or $$\sin\tfrac N2\phi$$, so only $$m=\pm\tfrac N2,\pm\tfrac{3N}2,\dots$$ survive. Since $$l\ge\vert m\vert$$, the first non-zero term has $$l=N/2$$, and in the plane of the ring $$V\sim1/r^{N/2+1}$$: dipole ($$N=2$$, $$1/r^2$$), square ($$N=4$$, $$1/r^3$$), hexagon ($$N=6$$, $$1/r^4$$), octagon ($$N=8$$, $$1/r^5$$). On the axis of the ring every charge is at the same distance, so $$V=0$$ there exactly, which is why such problems say "in the $$xy$$-plane".

<img src="{{ '/assets/images/emt/multipole-identification.svg' | relative_url }}" alt="Left: six alternating charges plus and minus Q on the vertices of a regular hexagon. Right: a grid with charges q, minus q and a minus 2q charge at the centre.">

*The two worked examples: the hexagon of the first and the grid with a $$-2q$$ centre of the second.*

**Worked example 1: hexagon (TIFR 2021).** Six charges $$\pm Q$$ alternate around a circle of radius $$a$$ at angles $$\phi_k=90^\circ,30^\circ,-30^\circ,\dots$$, so $$q_k=-Q\sin3\phi_k$$. How does $$V$$ behave far away in the $$xy$$-plane?

- $$\sum q=0$$: no monopole.
- Opposite vertices carry opposite charges (odd under inversion): the quadrupole, and every even moment, vanishes.
- A rotation by $$120^\circ$$ leaves the arrangement unchanged, so the in-plane dipole is zero. (Direct check: $$\sum q_k\cos\phi_k=\sum q_k\sin\phi_k=0$$.)
- The first surviving term is $$l=3$$, the octupole, so $$V\sim1/r^4$$.

Explicitly, for an in-plane field point at angle $$\phi$$ let $$\gamma_k=\phi-\phi_k$$ and use $$P_3(\cos\gamma)=\tfrac38\cos\gamma+\tfrac58\cos3\gamma$$. The $$\cos\gamma$$ part is the dipole, which is zero, and the $$\cos3\gamma$$ part gives $$\sum_kq_k\cos3(\phi-\phi_k)=-Q\sin3\phi\sum_k\sin^23\phi_k=-6Q\sin3\phi$$. Therefore

$$
V(r,\phi)\simeq-\frac{15}{4}\,\frac{1}{4\pi\epsilon_0}\,\frac{Qa^3\sin3\phi}{r^4}.
$$

As a check, along $$\phi=90^\circ$$ (towards a $$+Q$$ vertex) this gives $$V>0$$, as expected. (I also compared it with the exact sum numerically.)

**Worked example 2: a grid with $$-2q$$ at the centre.** Put charges at $$(\pm a,\pm a)$$ and $$(\pm a,0)$$ and the centre as in the figure: $$q$$ at $$(a,a)$$ and $$(-a,-a)$$, $$-q$$ at $$(-a,a)$$ and $$(a,-a)$$, $$q$$ at $$(\pm a,0)$$, and $$-2q$$ at the origin. The trick is to split it into two familiar pieces: the middle row $$q,-2q,q$$ is a linear quadrupole along $$x$$, and the four corners with alternating signs form a square quadrupole.

- $$\sum q=0$$: no monopole.
- Every charge has an equal charge directly opposite it (even under inversion), so the dipole and octupole vanish.
- The second moments are $$\sum qx^2=2qa^2$$ (middle row), $$\sum qy^2=0$$, $$\sum qxy=4qa^2$$ (corners). They are non-zero and sit in different tensor components, so the two pieces cannot cancel.

The traceless tensor is $$Q_{xx}=4qa^2$$, $$Q_{yy}=Q_{zz}=-2qa^2$$, $$Q_{xy}=12qa^2$$, and in the plane ($$\hat r=(\cos\phi,\sin\phi,0)$$)

$$
V(r,\phi)\simeq\frac{1}{4\pi\epsilon_0}\,\frac{qa^2}{r^3}\left(2\cos^2\phi-\sin^2\phi+6\sin2\phi\right).
$$

So it is a quadrupole, $$V\sim1/r^3$$ (also checked against the exact sum).

**Common mistakes.**

- *"Octupole means eight charges."* The name comes from $$2^l$$, the order of the term.
- *Mixing up the power.* The $$2^l$$-pole potential goes as $$1/r^{l+1}$$: quadrupole $$\to1/r^3$$, octupole $$\to1/r^4$$. The field goes one power faster.
- *Checking only $$\sum qr^2$$.* The quadrupole has several components, so check $$\sum qx^2$$, $$\sum qy^2$$, $$\sum qxy$$, ... separately.
- *Ignoring direction.* "Far away" along a special axis can give a faster fall-off, or even $$V=0$$, as on the axis of the hexagon. Read whether the question says "in the plane".

## Going deeper

- The quadrupole term is $$\dfrac{k}{2r^3}\sum_{ij}\hat r_i\hat r_jQ_{ij}$$, with $$Q_{ij}=\int(3r'_ir'_j-r'^2\delta_{ij})\rho\,d^3r'$$. In spherical harmonics the expansion reads $$V=\sum_{lm}\frac{4\pi}{2l+1}\frac{q_{lm}}{r^{l+1}}Y_{lm}$$ (Jackson §4.1).
- The same expansion run backwards (for $$r<r'$$) gives the interior multipoles. Both come from the generating function $$1/\vert \vec r-\vec r'\vert =\sum_l\frac{r_<^l}{r_>^{l+1}}P_l(\cos\gamma)$$.

## Exercises

1. A dipole $$\vec p$$ sits a distance $$d$$ from the centre of a grounded conducting sphere of radius $$R$$, at $$60^\circ$$ to the line joining them. Find the charge induced on the sphere.
2. Find the potential energy of, and the force between, two coaxial dipoles $$p_1$$ and $$p_2$$ a distance $$d$$ apart.
3. A distribution has total charge $$Q$$ and dipole moment $$\vec p$$ about $$O$$. Which are true about a new origin at $$\vec a$$? (A) $$\vec p'=\vec p-Q\vec a$$; (B) if $$Q=0$$, $$\vec p$$ is origin-independent; (C) if $$Q\neq0$$, $$\vec a=\vec p/Q$$ makes $$\vec p'=0$$; (D) the monopole moment changes.
4. Charges $$q$$ at $$(\pm a,0,0)$$ and $$-q$$ at $$(0,\pm a,0)$$. How does $$V$$ fall off?
5. Charges $$q,-2q,q$$ at $$z=-a,0,a$$. How does $$V$$ fall off?
6. Charges $$q$$ at $$(0,0,\pm a)$$ and $$-q$$ at the origin. How does $$V$$ fall off?
7. Eight alternating charges $$\pm q$$ sit on a regular octagon. How does $$V$$ fall off in its plane?
8. Charges $$q\,\mathrm{sgn}(xyz)$$ sit at the eight corners $$(\pm a,\pm a,\pm a)$$ of a cube. How does $$V$$ fall off?
9. Charges $$q$$ at $$(a,0,0)$$ and $$(0,a,0)$$; $$-q$$ at $$(-a,0,0)$$ and $$(0,-a,0)$$. How does $$V$$ fall off?

<details markdown="1">
<summary>Answers</summary>

1. $$-\dfrac12\dfrac{Rp}{d^2}$$. Only the component of $$\vec p$$ along the line joining them, $$p\cos60^\circ$$, contributes.
2. $$U=-2kp_1p_2/d^3$$ and $$F=-dU/dd=-6kp_1p_2/d^4$$: attractive when the dipoles point the same way.
3. A, B and C. The monopole moment $$Q$$ does not depend on the origin.
4. $$1/r^3$$ (a square quadrupole): $$\sum q=0$$, $$\vec p=0$$, and $$\sum qx^2=2qa^2\neq\sum qy^2=-2qa^2$$.
5. $$1/r^3$$ (a linear quadrupole).
6. $$1/r$$, since the net charge is $$q$$.
7. $$1/r^5$$, since $$l=N/2=4$$.
8. $$1/r^4$$. The arrangement is odd under inversion, so the even moments vanish, and $$\vec p=0$$; the octupole moment $$\sum qxyz=8qa^3\neq0$$.
9. $$1/r^2$$, since $$\vec p=2qa(\hat x+\hat y)\neq0$$.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
