---
title: "Charge, Coulomb's law and the electric field"
layout: course-section
---

## Electric charge

Charge is an intrinsic property of matter, like mass. It comes in two kinds, positive and negative. The electron carries $$q_e=-1.6\times10^{-19}\,\text{C}=-e$$ and the proton $$q_p=+e$$. Like charges repel and unlike charges attract.

Three properties matter throughout this course.

- **Charge is quantized:** $$q=ne$$, $$n\in\mathbb Z$$.
- **Charge is conserved.** In an isolated system the total charge is constant. In an open system, the change in charge equals the current flowing in multiplied by the time.
- **Charge is relativistically invariant.** A moving rod is length-contracted, $$L'=L/\gamma$$, and a moving mass is $$m'=\gamma m$$, but a moving charge is still $$q'=q$$. One consequence: a line charge $$\lambda=q/L$$ seen moving has density $$\lambda'=q/L'=\gamma\lambda$$. This is the seed of magnetism, as we will see later.

When two identical metal balls touch, the charge redistributes, but the total is conserved: $$q_1+q_2=q$$.

### Charge densities

For a continuous distribution, describe the charge by a density.

| Type | Definition | Charge element |
|---|---|---|
| Linear | $$\lambda=dq/dl$$ | $$dq=\lambda\,dl$$ |
| Surface | $$\sigma=dq/dA$$ | $$dq=\sigma\,dA$$ |
| Volume | $$\rho=dq/dV$$ | $$dq=\rho\,dV$$ |

The total charge is the integral, e.g. $$q=\int\lambda\,dl$$. The area and volume elements are

- Cartesian: $$dA=dx\,dy$$ and $$dV=dx\,dy\,dz$$
- Spherical: $$dA=R^2\sin\theta\,d\theta\,d\phi$$ on a sphere, $$dV=r^2\sin\theta\,dr\,d\theta\,d\phi$$
- Cylindrical: $$dV=s\,ds\,d\phi\,dz$$

## Coulomb's law

The force between two point charges

- obeys Newton's third law, $$\vec F_{12}=-\vec F_{21}$$
- is proportional to the product of the charges, $$F\propto q_1q_2$$
- is inversely proportional to the square of the distance between them, $$F\propto1/r^2$$
- acts along the line joining them (a central force).

Mathematically,

$$
F=k\frac{q_1q_2}{r^2},\qquad k=\frac{1}{4\pi\epsilon_0}\approx9\times10^9\ \text{N m}^2/\text{C}^2,\qquad \epsilon_0=8.85\times10^{-12}\ \text{C}^2/\text{N m}^2 .
$$

In CGS units $$k=1$$ dyne cm²/esu². Here $$\epsilon_0$$ is the permittivity of free space.

**Vector form.** For charges at $$\vec r_1$$ and $$\vec r_2$$, the force on 2 due to 1 is

$$
\vec F_{21}=kq_1q_2\,\frac{\vec r_2-\vec r_1}{\vert \vec r_2-\vec r_1\vert ^3}.
$$

**Example: maximizing the force.** Charges $$Q$$ and $$\lambda Q$$ sit at $$x=a$$ and $$x=\mu a$$. If $$\lambda$$ is varied with the total charge fixed, for which $$\lambda$$ is the force largest?

The total is $$Q+\lambda Q=q_\text{tot}$$, so $$Q=q_\text{tot}/(1+\lambda)$$ and

$$
F=\frac{k\,q_\text{tot}^2}{(\mu-1)^2a^2}\cdot\frac{\lambda}{(1+\lambda)^2}.
$$

For small $$\lambda$$, $$F\approx\lambda\to0$$. For large $$\lambda$$, $$F\approx1/\lambda\to0$$. In between,

$$
\frac{d}{d\lambda}\frac{\lambda}{(1+\lambda)^2}=\frac{1-\lambda}{(1+\lambda)^3}=0\;\Rightarrow\;\lambda^*=1 .
$$

The force is largest when the charge is shared equally.

## The superposition principle

The net force on a charge is the vector sum of the forces from each of the other charges:

$$
\vec F_\text{net}=\vec F_1+\vec F_2+\vec F_3+\cdots
$$

**Corollary.** The force between two charges does not depend on the presence of other charges.

Two vector facts are used constantly. For any $$\vec A$$ and $$\vec B$$ at angle $$\theta$$, $$\vert \vec A+\vec B\vert =\sqrt{A^2+B^2+2AB\cos\theta}$$. If $$\vert \vec A\vert =\vert \vec B\vert =A$$, the resultant is $$2A\cos(\theta/2)$$ and bisects the angle.

**Example (TIFR 2016).** Charges $$Q$$, $$2Q$$ and $$4Q$$ lie on the x-axis at $$0$$, $$x$$ and $$10$$. The end charges are fixed and the middle one can move. For equilibrium,

$$
\frac{kQ(2Q)}{x^2}=\frac{k(4Q)(2Q)}{(10-x)^2}\;\Rightarrow\;\frac{x}{10-x}=\frac12\;\Rightarrow\;x=\frac{10}{3}.
$$

**Example: charges on a square.** Charges $$q$$, $$Q$$, $$q$$ and $$-q$$ sit at the corners of a square of side $$a$$, with $$-q$$ diagonally opposite $$Q$$. The two charges $$q$$ each push $$Q$$ with $$F_1=kqQ/a^2$$ along perpendicular sides, giving $$\sqrt2F_1$$ along the diagonal, away from $$-q$$. The charge $$-q$$, at distance $$\sqrt2a$$, pulls $$Q$$ back along that same diagonal with $$F_2=kqQ/2a^2$$. So

$$
F_\text{net}=\frac{kqQ}{a^2}\left(\sqrt2-\frac12\right).
$$

## The electric field

The electric field is the force per unit positive test charge:

$$
\vec E=\frac{\vec F}{q'},\qquad \vec E_\text{point}=\frac{kq}{r^2}\,\hat r .
$$

The field is not just a bookkeeping device. It is a physical object that carries energy and momentum, as we will see in the section on [energy and momentum of the field]({{ '/teaching/emt/conservation-laws/' | relative_url }}). Superposition of forces implies superposition of fields.

**Null point.** Between two like charges $$q_1$$ and $$q_2$$ separated by $$d$$, the field vanishes where $$kq_1/x^2=kq_2/(d-x)^2$$:

$$
x=\frac{\sqrt{q_1}}{\sqrt{q_1}+\sqrt{q_2}}\,d .
$$

**Example.** Free charges $$+4Q$$ and $$+Q$$ are a distance $$r$$ apart. Where should a third charge $$q$$ go, and what must it be, so that all three are in equilibrium?

For $$q$$ itself, it must sit at the null point: $$x=\tfrac{2}{3}r$$ from $$4Q$$, i.e. $$\tfrac{r}{3}$$ from $$Q$$. For $$Q$$ to be in equilibrium, the pull of $$q$$ must cancel the push of $$4Q$$:

$$
\frac{k\vert q\vert Q}{(r/3)^2}=\frac{k(4Q)Q}{r^2}\;\Rightarrow\;\vert q\vert =\frac{4}{9}Q,\qquad q=-\frac{4Q}{9}.
$$

## Fields of continuous distributions

For discrete charges, $$\vec E_P=\sum_n\dfrac{kq_n}{\mathscr r_n^2}\hat{\mathscr r}_n$$, where $$\vec{\mathscr r}_n$$ points from charge $$n$$ to the field point $$P$$. For a continuous distribution,

$$
\vec E_P=\int\frac{k\,dq}{\mathscr r^2}\,\hat{\mathscr r}.
$$

**Example: rod, on its axis.** A uniformly charged rod $$(Q,L)$$. Find the field at distance $$x$$ beyond one end, along the axis.

With $$\lambda=Q/L$$ and $$y$$ the distance of an element from the field point,

$$
E=\int_x^{L+x}\frac{k\lambda\,dy}{y^2}=\frac{kQ}{L}\left(\frac1x-\frac1{L+x}\right)=\frac{kQ}{x(L+x)} .
$$

Check: as $$L\to0$$ this becomes $$kQ/x^2$$, a point charge.

**Example: arc.** An arc of radius $$R$$ subtending angle $$\theta$$, with uniform density $$\lambda$$. Find the field at the centre.

By symmetry the net field lies along the bisector (the x-axis). An element $$\lambda R\,d\phi$$ gives $$dE=k\lambda\,d\phi/R$$. Then

$$
E_x=\frac{k\lambda}{R}\int_{-\theta/2}^{\theta/2}\cos\phi\,d\phi=\frac{2k\lambda}{R}\sin\frac{\theta}{2},\qquad E_y=-\frac{k\lambda}{R}\int_{-\theta/2}^{\theta/2}\sin\phi\,d\phi=0 .
$$

In terms of the total charge $$Q=\lambda\theta R$$,

$$
E=\frac{kQ}{R^2}\,\frac{\sin(\theta/2)}{\theta/2}.
$$

The full ring ($$\theta=2\pi$$) gives zero, and a tiny arc ($$\theta\to0$$) gives $$kQ/R^2$$, as it should.

**Example: ring sectors.** A ring of radius $$R$$ has four quadrants charged alternately $$+\lambda,-\lambda,+\lambda,-\lambda$$. Each quadrant gives $$\dfrac{2k\lambda}{R}\sin45^\circ=\sqrt2\dfrac{k\lambda}{R}$$. Opposite quadrants carry opposite charges, so their fields add instead of cancelling. The total is

$$
E_0=2\sqrt2\,\frac{k\lambda}{R}.
$$

**Example: non-uniform ring.** A ring carries $$\lambda(\theta)=\lambda_0\cos\theta$$. An element at angle $$\theta$$ gives $$dE=k\lambda_0\cos\theta\,d\theta/R$$, pointing from the element towards the centre:

$$
E_x=-\frac{k\lambda_0}{R}\int_0^{2\pi}\cos^2\theta\,d\theta=-\frac{\pi k\lambda_0}{R},\qquad E_y=-\frac{k\lambda_0}{R}\int_0^{2\pi}\sin\theta\cos\theta\,d\theta=0 .
$$

The field points along $$-x$$. With $$\lambda_0\sin\theta$$ instead, it points along $$-y$$.

**Example: on the axis of symmetric charges.** Two charges $$q$$ at $$y=\pm R$$. On the perpendicular bisector at distance $$x$$,

$$
E=2E_1\cos\theta=k(2q)\frac{x}{(x^2+R^2)^{3/2}} .
$$

Near the centre $$E\propto x$$, and far away $$E\approx k(2q)/x^2$$. The maximum is at $$dE/dx=0$$:

$$
(x^2+R^2)-3x^2=0\;\Rightarrow\;x_m=\frac{R}{\sqrt2}.
$$

The same function appears for $$N$$ equal charges on a ring of radius $$R$$, $$E=k(Nq)\,x/(x^2+R^2)^{3/2}$$. For four charges at the corners of a square of side $$a$$ ($$R=a/\sqrt2$$), the field on the axis is largest at $$z=a/2$$.

**Example: hexagon.** Six equal charges $$q$$ at the vertices of a regular hexagon of side $$a$$ give zero field at the centre. Remove one, and the field at the centre is that of the missing charge's opposite partner: $$E=kq/a^2$$.

<div class="eq-demo" data-demo="field-lines"></div>

{% include find-page.html slug="demo-field-lines" %}
*What you are seeing:* Field lines of point charges (drag the charges around).

*How it works:* the model and the equations behind it are explained on the page [Demo: field lines of point charges]({{ found_page.url | relative_url }}).

## Null points of a charge distribution

A **null point** is a place where the net field vanishes. For two like charges there is one, on the line between them. Off the line joining the charges, the question is less obvious, and a regular polygon of charges is the cleanest test case.

Put $$n$$ equal charges at the corners of a regular $$n$$-gon of circumradius $$R$$ (in the plane $$z=0$$). Two nulls are forced by symmetry or by simple arguments:

- the **centre** is a null, since a rotation by $$2\pi/n$$ leaves the arrangement unchanged and a field vector at the centre would have to point along an axis invariant under that rotation (for $$n\ge3$$);
- any other null must lie on a line of mirror symmetry. The field there has no component perpendicular to that line, so it vanishes if its component along the line does.

Take the bisector of one side, the line from the centre through the midpoint of the side. Along it the field is purely along the line, since the charges are placed symmetrically about it. Near the centre the field points **towards** the centre (the charges are all around, and the potential has a minimum in the plane there). At the midpoint of the side the two adjacent charges lie on the side itself and push only sideways, so the net field is the outward push of the remaining charges. The radial component therefore changes sign somewhere between the centre and the midpoint, and by continuity it vanishes there. Solving numerically (root of the radial field along the bisector, distances in units of $$R$$) gives the null at

| $$n$$ | 3 | 4 | 5 | 6 | 8 |
|---|---|---|---|---|---|
| distance of null from centre, $$r/R$$ | 0.285 | 0.547 | 0.689 | 0.773 | 0.863 |
| midpoint of side, $$\cos(\pi/n)$$ | 0.500 | 0.707 | 0.809 | 0.866 | 0.924 |

So in the plane of the charges there are $$n$$ nulls on the $$n$$ bisectors, plus the centre: **$$n+1$$ null points**. This is what the figure shows for the triangle, the square and the hexagon. As $$n\to\infty$$ the charges merge into a uniformly charged ring, the nulls close in on the ring and, inside a ring, the field in the plane is zero everywhere in the limit (the two-dimensional analogue of the shell theorem).

<img src="{{ '/assets/images/emt/null-points-polygons.svg' | relative_url }}" alt="Field lines of three, four and six equal charges at the corners of a regular polygon, with the charges, the central null and the off-centre nulls marked">

*Field lines for $$n=3,4,6$$ equal charges (orange). The off-centre nulls (green rings) lie on the bisectors of the sides, between the centre and the midpoint of each side; the central null is the black square. The field lines pass round these points rather than through them.*

**Why $$n+1$$: a counting argument.** In the plane the field lines can end only on charges or at nulls, and each null has an **index** (the winding number of the field direction on a small loop around it): $$+1$$ for a source or sink, $$-1$$ for a saddle. Adding the point at infinity, which acts like a single source because the total charge is positive, the indices must sum to $$2$$ (Poincaré–Hopf on the sphere). The $$n$$ charges contribute $$+n$$ and infinity $$+1$$, so the nulls must sum to $$1-n$$. The $$n$$ off-centre nulls are saddles, giving $$-n$$, so the central null must have index $$+1$$. That is indeed what happens: near the centre the in-plane field points radially towards the centre (a sink, index $$+1$$), while along $$z$$ it points away from the plane, since $$E_z=nkq\,z/(R^2+z^2)^{3/2}$$ on the axis. The field is divergence-free in three dimensions, so it must be a saddle in space. The counting does not prove that there are no further nulls, but it shows that $$n+1$$ is consistent, and a numerical search for $$n=3,\dots,8$$ finds no others.

In three dimensions the null is a stationary point of the potential, and a charge-free stationary point of $$V$$ can never be a true minimum or maximum, because $$V$$ obeys Laplace's equation there (section on [electric potential and conductors]({{ '/teaching/emt/potential/' | relative_url }})). Here $$V$$ has a minimum in the plane and a maximum along $$z$$ at the centre: a saddle, as it must be. A test charge placed at a null is therefore in unstable equilibrium, which is Earnshaw's theorem again.

*A longer discussion with the original field-line plots is in my earlier post [Number of null points](https://supplementarytopics.wordpress.com/2018/04/13/number-of-nullpoints/).*

## Going deeper

- The invariance of charge, together with length contraction, is enough to *derive* the magnetic force between currents from Coulomb's law (Griffiths §12.3.1). We return to this when the Lorentz force is introduced in the section on [currents and the Lorentz force]({{ '/teaching/emt/lorentz-force/' | relative_url }}).
- The $$1/r^2$$ law has been tested to extraordinary precision. A tiny photon mass would turn it into a Yukawa form $$e^{-\mu r}/r^2$$. The corresponding charge density is worked out in the section on [electric potential and conductors]({{ '/teaching/emt/potential/' | relative_url }}).

## Exercises

1. *(BHU 2010)* A charge $$q$$ is placed at the midpoint of the line joining two equal charges $$Q$$. For what $$q$$ is the whole system in equilibrium?
2. *(JEST 2015)* Charges $$q$$ and $$\lambda q$$ sit at $$x=a$$ and $$x=\mu a$$. If the total charge is fixed, for what $$\lambda$$ is the force between them largest?
3. Four equal charges $$q$$ sit at the corners of a square of side $$a$$. Find the force on each, and the charge that must be placed at the centre to keep all four in equilibrium.
4. Five equal charges $$-e$$ sit symmetrically on a circle of radius $$R$$. What is the field at the centre?
5. Four equal charges sit at $$(\pm1,0)$$ and $$(0,\pm1)$$. Show that the null point on the diagonal $$y=x$$ at $$(s,s)$$ satisfies $$\dfrac{2s-1}{\left[(s-1)^2+s^2\right]^{3/2}}+\dfrac{2s+1}{\left[(s+1)^2+s^2\right]^{3/2}}=0$$, and check that $$s\approx0.387$$ solves it.

<details markdown="1">
<summary>Answers</summary>

1. $$q=-Q/4$$. Each outer $$Q$$ is pushed away by the other ($$kQ^2/4d^2$$ at separation $$2d$$) and must be pulled back equally by $$q$$ at distance $$d$$.
2. $$\lambda=1$$: for fixed $$q(1+\lambda)$$, the product $$\lambda q^2$$ is largest when the two charges are equal.
3. $$F=\left(\sqrt2+\tfrac12\right)\dfrac{kq^2}{a^2}$$, along the diagonal, outward. The centre charge must be $$-\dfrac{2\sqrt2+1}{4}\,q$$.
4. Zero, by symmetry: rotating the arrangement by $$72^\circ$$ leaves it unchanged, so the field at the centre cannot point anywhere.
5. On the line $$y=x$$ the symmetry $$x\leftrightarrow y$$ makes $$E_x=E_y$$, so the field vanishes when $$E_x=0$$. The charges at $$(1,0)$$ and $$(0,1)$$ give $$\dfrac{s-1}{d_1^3}+\dfrac{s}{d_1^3}=\dfrac{2s-1}{d_1^3}$$ with $$d_1^2=(s-1)^2+s^2$$, and those at $$(-1,0)$$ and $$(0,-1)$$ give $$\dfrac{2s+1}{d_2^3}$$ with $$d_2^2=(s+1)^2+s^2$$. At $$s=0.387$$: $$-0.2266/0.381=-0.595$$ and $$1.774/2.983=+0.595$$, which cancel. The null is at distance $$\sqrt2\,s=0.547$$ from the centre, in units of the circumradius.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
