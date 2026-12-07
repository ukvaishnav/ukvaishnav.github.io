---
title: "Relativity and the electromagnetic field"
layout: course-section
---

## Why relativity

Maxwell's equations predict waves moving at $$c$$ with no mention of the observer's speed. They are not invariant under Galilean transformations, but they are invariant under Lorentz transformations. Electric and magnetic fields are then two faces of one object: what one observer calls a pure electric field, another sees as partly magnetic.

## Transformation of the fields

Let frame $$S'$$ move with velocity $$\vec v$$ relative to $$S$$, and $$\gamma=1/\sqrt{1-v^2/c^2}$$. Split each field into components parallel and perpendicular to $$\vec v$$:

$$
\vec E'_\parallel=\vec E_\parallel,\qquad
\vec B'_\parallel=\vec B_\parallel,
$$

$$
\vec E'_\perp=\gamma\left(\vec E+\vec v\times\vec B\right)_\perp,\qquad
\vec B'_\perp=\gamma\left(\vec B-\frac{\vec v\times\vec E}{c^2}\right)_\perp .
$$

For $$\vec v=v\hat x$$, in components:

$$
E'_x=E_x,\quad E'_y=\gamma(E_y-vB_z),\quad E'_z=\gamma(E_z+vB_y),
$$

$$
B'_x=B_x,\quad B'_y=\gamma\left(B_y+\frac{v}{c^2}E_z\right),\quad B'_z=\gamma\left(B_z-\frac{v}{c^2}E_y\right).
$$

To first order in $$v/c$$, $$\vec E'=\vec E+\vec v\times\vec B$$: the force on a moving charge, seen from its own rest frame, is purely electric.

## Invariants

Two combinations are the same in every frame:

$$
E^2-c^2B^2\qquad\text{and}\qquad\vec E\cdot\vec B .
$$

Consequences:

- If $$\vec E\perp\vec B$$ in one frame, they are perpendicular in all frames.
- If $$\vec E\perp\vec B$$ and $$E<cB$$, there is a frame, moving with $$\vec v=\vec E\times\vec B/B^2$$, where the field is purely magnetic. (This is the drift velocity of the cycloid in the section on [currents and the Lorentz force]({{ '/teaching/emt/lorentz-force/' | relative_url }}).)
- If $$\vec E\perp\vec B$$ and $$E>cB$$, there is a frame where the field is purely electric, but none where $$\vec E'=0$$.
- If $$\vec E\cdot\vec B\ne0$$, neither field can be transformed away.

## The field of a uniformly moving charge

Transforming the Coulomb field of a charge at rest gives, for a charge moving with constant velocity $$\vec v$$,

$$
\vec E=\frac{q}{4\pi\epsilon_0}\,\frac{1-\beta^2}{\left(1-\beta^2\sin^2\theta\right)^{3/2}}\,\frac{\hat R}{R^2},\qquad
\vec B=\frac1{c^2}\vec v\times\vec E ,
$$

where $$\beta=v/c$$, $$\vec R$$ points from the **present** position of the charge (not the retarded one) and $$\theta$$ is the angle between $$\vec R$$ and $$\vec v$$. The field is still radial, but it is squashed into the plane perpendicular to the motion: weaker ahead and behind by $$1/\gamma^2$$, stronger to the side by $$\gamma$$.

<div class="eq-demo" data-demo="moving-charge"></div>

{% include find-page.html slug="demo-moving-charge" %}
*What you are seeing:* Field lines of a moving charge as β goes from 0 to 0.99.

*How it works:* the model and the equations behind it are explained on the page [Demo: the field of a uniformly moving charge]({{ found_page.url | relative_url }}).

## Magnetism as a relativistic effect

A long neutral wire carries current $$I$$; a charge $$q$$ moves parallel to it at speed $$v$$, a distance $$s$$ away.

- **Lab frame.** The wire is neutral ($$\lambda=0$$), so the force is purely magnetic: $$F=qvB=qv\,\dfrac{\mu_0I}{2\pi s}$$, toward the wire for parallel motion.
- **Rest frame of the charge.** Charge density and current transform like time and space: $$\lambda'=\gamma(\lambda-Iv/c^2)$$, $$I'=\gamma(I-\lambda v)$$. With $$\lambda=0$$ the wire now carries net charge $$\lambda'=-\gamma Iv/c^2$$, because the positive and negative charges are Lorentz-contracted by different amounts. The charge is at rest, so only the electric force acts:

$$
F'=\frac{q\lambda'}{2\pi\epsilon_0s}=\gamma\,qv\frac{\mu_0I}{2\pi s}=\gamma F .
$$

The factor $$\gamma$$ is exactly how a transverse force transforms between the two frames. What is magnetism in one frame is electricity in the other.

## The field tensor (preview)

$$\vec E$$ and $$\vec B$$ combine into the antisymmetric field tensor $$F^{\mu\nu}=\partial^\mu A^\nu-\partial^\nu A^\mu$$, with $$A^\mu=(V/c,\vec A)$$. The transformation rules above are just $$F'^{\mu\nu}=\Lambda^\mu{}_\alpha\Lambda^\nu{}_\beta F^{\alpha\beta}$$, and the two invariants are $$F_{\mu\nu}F^{\mu\nu}=2(B^2-E^2/c^2)$$ and $$\epsilon_{\mu\nu\alpha\beta}F^{\mu\nu}F^{\alpha\beta}\propto\vec E\cdot\vec B$$. The inhomogeneous Maxwell equations are $$\partial_\mu F^{\mu\nu}=\mu_0J^\nu$$: the $$\nu=0$$ component is Gauss's law, and $$\nu=1,2,3$$ give the Ampère–Maxwell law.

The full covariant formulation is the subject of the section on [the covariant formulation]({{ '/teaching/emt/covariant/' | relative_url }}).

## Going deeper

- The covariant Lorentz force is $$\dfrac{dp^\mu}{d\tau}=qF^{\mu\nu}u_\nu$$; its spatial part is $$\dfrac{d(\gamma m\vec v)}{dt}=q(\vec E+\vec v\times\vec B)$$, exact at all speeds.
- The Liénard–Wiechert fields of the section on [retarded potentials and radiation]({{ '/teaching/emt/radiation/' | relative_url }}) can be obtained by Lorentz-transforming the Coulomb field plus a careful treatment of acceleration.
- Einstein's 1905 paper "On the electrodynamics of moving bodies" begins with a magnet and a conductor in relative motion: the same induced current is explained as electric in one frame and magnetic in the other.

## Exercises

1. In the lab, $$\vec E=E\hat y$$ and $$\vec B=B\hat z$$ with $$E=cB/2$$. Find a frame in which the field is purely magnetic, and the field there.
2. A line charge with rest density $$\lambda_0$$ moves along its length at speed $$v$$. Find $$\vec E$$ and $$\vec B$$ in the lab.
3. In the lab $$\vec E=E_0\hat x$$ and $$\vec B=B_0\hat x$$, both non-zero. Is there a frame where $$\vec E'=0$$?
4. A charge moves with $$\beta=0.8$$. At equal distances from its present position, compare the field perpendicular to the motion with the field along it.
5. Express $$F_{\mu\nu}F^{\mu\nu}$$ in terms of $$\vec E$$ and $$\vec B$$.

<details markdown="1">
<summary>Answers</summary>

1. Move with $$\vec v=\vec E\times\vec B/B^2=(c/2)\hat x$$. Then $$E'_y=\gamma(E-vB)=0$$ and
   $$
   B'_z=\gamma\left(B-\frac{vE}{c^2}\right)=\frac34\gamma B=\frac{\sqrt3}{2}B .
   $$
   Check the invariant: $$E^2-c^2B^2=-\tfrac34c^2B^2=-c^2B'^2$$.
2. In the lab $$\lambda=\gamma\lambda_0$$, so $$\vec E=\dfrac{\gamma\lambda_0}{2\pi\epsilon_0s}\hat s$$ and $$\vec B=\dfrac{\vec v\times\vec E}{c^2}=\dfrac{\mu_0\lambda v}{2\pi s}\hat\phi$$: the Biot–Savart field of the current $$I=\lambda v$$.
3. No: $$\vec E\cdot\vec B=E_0B_0\ne0$$ is invariant.
4. The perpendicular field is stronger by $$\gamma^3=(5/3)^3\approx4.6$$.
5. $$2(B^2-E^2/c^2)$$.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
