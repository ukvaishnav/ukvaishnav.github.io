---
title: "The Biot–Savart law and the vector potential"
layout: course-section
---

## The Biot–Savart law

A steady current $$I$$ in a wire produces the field

$$
\vec B(\vec r)=\frac{\mu_0}{4\pi}\int\frac{I\,d\vec l'\times(\vec r-\vec r')}{\vert \vec r-\vec r'\vert ^3},
\qquad \frac{\mu_0}{4\pi}=10^{-7}\ \mathrm{T\,m/A}.
$$

For a volume current replace $$I\,d\vec l'$$ by $$\vec J\,d^3r'$$. The law plays the role that Coulomb's law plays in electrostatics.

## The vector potential

Using $$\dfrac{\vec r-\vec r'}{\vert \vec r-\vec r'\vert ^3}=-\nabla\dfrac{1}{\vert \vec r-\vec r'\vert }$$ and $$\nabla\times(f\vec J)=\nabla f\times\vec J$$ (since $$\vec J(\vec r')$$ does not depend on $$\vec r$$),

$$
\vec B=\nabla\times\vec A,\qquad
\vec A(\vec r)=\frac{\mu_0}{4\pi}\int\frac{\vec J(\vec r')}{\vert \vec r-\vec r'\vert }\,d^3r'
=\frac{\mu_0}{4\pi}\int\frac{I\,d\vec l'}{\vert \vec r-\vec r'\vert }.
$$

Compare $$V=\dfrac{1}{4\pi\epsilon_0}\displaystyle\int\frac{\rho}{\vert \vec r-\vec r'\vert }d^3r'$$: each Cartesian component of $$\vec A$$ is a "potential" sourced by the matching component of $$\vec J$$. Two consequences follow at once.

- $$\nabla\cdot\vec B=0$$, since the divergence of a curl vanishes. There are no magnetic charges.
- $$\vec A$$ points along the currents that produce it. Near a straight wire, $$\vec A$$ is parallel to the wire.

$$\vec A$$ is not unique. Adding any gradient, $$\vec A\to\vec A+\nabla\lambda$$, leaves $$\vec B$$ unchanged. This freedom is a **gauge transformation** (the section on [potentials and gauge transformations]({{ '/teaching/emt/gauge/' | relative_url }})).

<img src="{{ '/assets/images/emt/biot-savart-geometry.svg' | relative_url }}" alt="A current element on a straight wire, the vector from the element to a field point P, the angle between them, and the direction of the field element, into the page.">

*Geometry of the Biot–Savart law: the vector $$\vec{\mathcal R}$$ runs from the current element to the field point.*

## A straight segment

Let the wire run along $$y$$, and measure the angles $$\theta_1,\theta_2$$ of its ends from the perpendicular dropped from the field point, at distance $$r$$. With $$y=r\tan\phi$$:

$$
B=\frac{\mu_0I}{4\pi r}\left(\sin\theta_1+\sin\theta_2\right),
\qquad
A=\frac{\mu_0I}{4\pi}\Big[\ln(\sec\theta_1+\tan\theta_1)+\ln(\sec\theta_2+\tan\theta_2)\Big].
$$

$$\vec B$$ circles the wire and $$\vec A$$ is parallel to it. For a symmetric segment ($$\theta_1=\theta_2=\theta$$),

$$
B=\frac{\mu_0I\sin\theta}{2\pi r},\qquad
A=\frac{\mu_0I}{4\pi}\ln\frac{1+\sin\theta}{1-\sin\theta}.
$$

**The infinite wire.** As $$\theta\to\pi/2$$, $$B\to\mu_0I/2\pi r$$, but $$A$$ diverges. For a segment of length $$2l\gg r$$,

$$
A\approx\frac{\mu_0I}{2\pi}\left(\ln 2l-\ln r\right).
$$

The divergent piece is a constant, which is a pure gauge. Subtracting it gives $$\vec A=-\dfrac{\mu_0I}{2\pi}\ln r\;\hat z$$, which has the same curl. This is the magnetic analogue of the potential of an infinite line charge, which also needs its reference point moved.

## Arcs and loops

At the centre of an arc of radius $$R$$ subtending angle $$\theta$$:

$$
B=\frac{\mu_0I}{2R}\cdot\frac{\theta}{2\pi}.
$$

For $$\vec A$$, each element contributes $$d\vec A=\dfrac{\mu_0I}{4\pi}\,d\phi\,\hat t$$, independent of $$R$$. Adding the tangent vectors over the arc gives a vector along the chord of length $$2\sin(\theta/2)$$:

$$
A=\frac{\mu_0I}{2\pi}\sin\frac{\theta}{2}.
$$

- Full loop: $$B=\mu_0I/2R$$, $$A=0$$.
- Semicircle: $$B=\mu_0I/4R$$, $$A=\mu_0I/2\pi$$.
- Quarter circle: $$B=\mu_0I/8R$$, $$A=\mu_0I/2\sqrt2\pi$$.

A coil of $$N$$ turns has $$N$$ times the loop field. On the axis of a single loop, at distance $$x$$ from its centre,

$$
B=\frac{\mu_0IR^2}{2\left(R^2+x^2\right)^{3/2}} .
$$

<div class="eq-demo" data-demo="helmholtz"></div>

{% include find-page.html slug="demo-helmholtz" %}
*What you are seeing:* Field of a loop and of a pair of loops (Helmholtz coils) along the axis.

*How it works:* the model and the equations behind it are explained on the page [Demo: field of two coaxial loops]({{ found_page.url | relative_url }}).

## Vector potentials for a uniform field

Many different $$\vec A$$ give the same uniform $$\vec B=B_0\hat z$$:

- the **symmetric gauge** $$\vec A=\tfrac12\vec B\times\vec r=\tfrac{B_0}{2}(x\hat y-y\hat x)$$;
- the **Landau gauges** $$\vec A=B_0x\,\hat y$$ and $$\vec A=-B_0y\,\hat x$$.

They differ by gradients: for example $$B_0x\,\hat y-\tfrac{B_0}{2}(x\hat y-y\hat x)=\nabla\!\left(\tfrac{B_0}{2}xy\right)$$.

## Going deeper

- For steady currents the Biot–Savart $$\vec A$$ automatically satisfies $$\nabla\cdot\vec A=0$$ (Coulomb gauge); proving it uses $$\nabla'\cdot\vec J=0$$ and an integration by parts.
- In quantum mechanics $$\vec A$$ enters the Hamiltonian through $$\vec p-q\vec A$$. In the Aharonov–Bohm effect, electrons passing round a solenoid are affected by $$\vec A$$ although $$\vec B=0$$ wherever they go.
- Off the axis of a loop, $$\vec A$$ involves complete elliptic integrals (Jackson §5.5).

## Exercises

1. Which of these vector potentials give $$\vec B=B_0\hat z$$? (A) $$\tfrac{B_0}{2}(x\hat y-y\hat x)$$; (B) $$B_0x\hat y$$; (C) $$-B_0y\hat x$$; (D) $$B_0(x\hat x+y\hat y)$$.
2. Find $$\vec B$$ for $$\vec A=B_0(-y\hat x+x\hat y)$$.
3. $$\vec A=(3x^2y)\hat x+(xyz)\hat y-(yz^2)\hat z$$. Find $$B_z$$ at $$(1,-1,2)$$.
4. In spherical coordinates, $$\vec A=\dfrac{k\sin\theta}{r^2}\hat\phi$$. Find $$\vec B$$.
5. Write the vector potential of a magnetic dipole $$\vec m$$.
6. How do $$\vec A$$ and $$V$$ change under a gauge transformation?

<details markdown="1">
<summary>Answers</summary>

1. A, B and C. D is a gradient, $$\nabla\!\left(\tfrac{B_0}{2}(x^2+y^2)\right)$$, so its curl is zero.
2. $$\vec B=2B_0\hat z$$. Watch for the missing factor $$\tfrac12$$ of the symmetric gauge.
3. $$B_z=\partial_xA_y-\partial_yA_x=yz-3x^2=-2-3=-5$$.
4. $$\vec B=\dfrac{2k\cos\theta}{r^3}\hat r+\dfrac{k\sin\theta}{r^3}\hat\theta$$: a dipole field.
5. $$\vec A=\dfrac{\mu_0}{4\pi}\dfrac{\vec m\times\vec r}{r^3}$$.
6. $$\vec A'=\vec A+\nabla\lambda$$ and $$V'=V-\partial_t\lambda$$. The second rule matters once the fields depend on time.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
