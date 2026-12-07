---
title: "The covariant formulation"
layout: course-section
---

The section on relativity and electromagnetism showed that $$\vec E$$ and $$\vec B$$ mix under a change of frame. This section puts the theory in a form where that is built in: Maxwell's four equations become two equations with four-dimensional objects, and their invariance under Lorentz transformations can be read off at a glance.

**Conventions.** The metric is $$\eta_{\mu\nu}=\operatorname{diag}(1,-1,-1,-1)$$. Greek indices run over $$0,1,2,3$$ and Latin ones over $$1,2,3$$; a repeated upper and lower index is summed. Coordinates are $$x^\mu=(ct,\vec x)$$. Fields stay in SI units, with $$c$$ kept explicit.

## Four-vectors, the metric and index notation

A **four-vector** $$a^\mu$$ is a set of four numbers that transforms like $$x^\mu$$ under a Lorentz transformation, $$a'^\mu=\Lambda^\mu{}_\nu a^\nu$$. For a boost with speed $$v=\beta c$$ along $$x$$,

$$
\Lambda=\begin{pmatrix}\gamma&-\gamma\beta&0&0\\-\gamma\beta&\gamma&0&0\\0&0&1&0\\0&0&0&1\end{pmatrix}.
$$

Indices are lowered with the metric, $$a_\mu=\eta_{\mu\nu}a^\nu=(a^0,-\vec a)$$, and the scalar product

$$
a\cdot b=a^\mu b_\mu=a^0b^0-\vec a\cdot\vec b
$$

is the same in all inertial frames. This is what a Lorentz transformation is defined to preserve: $$\eta_{\mu\nu}\Lambda^\mu{}_\alpha\Lambda^\nu{}_\beta=\eta_{\alpha\beta}$$. Four-vectors we will need:

- the **four-velocity** $$u^\mu=dx^\mu/d\tau=\gamma(c,\vec v)$$ with $$u\cdot u=c^2$$, where $$d\tau=dt/\gamma$$ is the proper time;
- the **four-momentum** $$p^\mu=mu^\mu=(E/c,\vec p)$$ with $$p\cdot p=m^2c^2$$;
- the **four-gradient** $$\partial_\mu=\partial/\partial x^\mu=\big(\tfrac1c\partial_t,\nabla\big)$$, which has a lower index because it transforms like $$a_\mu$$; raising the index gives $$\partial^\mu=(\tfrac1c\partial_t,-\nabla)$$.

Their scalar product is the wave operator,

$$
\Box\equiv\partial_\mu\partial^\mu=\frac1{c^2}\frac{\partial^2}{\partial t^2}-\nabla^2 .
$$

A **tensor** carries several indices, each transforming with its own factor of $$\Lambda$$: $$T'^{\mu\nu}=\Lambda^\mu{}_\alpha\Lambda^\nu{}_\beta T^{\alpha\beta}$$. An equation with the same free indices on both sides, all tensors, holds in every frame if it holds in one. That is the whole point of the notation.

## The current four-vector and charge conservation

Charge density and current density combine into

$$
J^\mu=(c\rho,\vec J) .
$$

That this is a four-vector follows from the invariance of charge: $$\rho\,d^3x$$ is invariant, and $$d^3x$$ contracts by $$1/\gamma$$ while $$\rho=\gamma\rho_0$$ grows with $$\gamma$$. The continuity equation is one statement,

$$
\partial_\mu J^\mu=\frac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0 .
$$

## The four-potential and the Lorenz gauge

The scalar and vector potentials combine into $$A^\mu=(\phi/c,\vec A)$$. The gauge transformation $$\vec A\to\vec A+\nabla\chi$$, $$\phi\to\phi-\partial_t\chi$$ of the section on gauge transformations is

$$
A^\mu\to A^\mu-\partial^\mu\chi ,
$$

and the Lorenz condition is the single equation $$\partial_\mu A^\mu=0$$. In this gauge the two inhomogeneous wave equations for $$\phi$$ and $$\vec A$$ are the four components of

$$
\Box A^\mu=\mu_0J^\mu .
$$

Their solutions, the retarded potentials, are therefore four-vectors, which is how the Liénard–Wiechert potentials of a moving charge are most easily obtained: write the potential of a point charge in its rest frame and transform.

## The field-strength tensor and its dual

The fields $$\vec E$$ and $$\vec B$$ are the six independent components of the antisymmetric **field-strength tensor**

$$
F^{\mu\nu}=\partial^\mu A^\nu-\partial^\nu A^\mu .
$$

Take $$\mu=0,\ \nu=1$$: $$F^{01}=\tfrac1c\partial_tA_x+\partial_x(\phi/c)=-E_x/c$$. Similarly $$F^{12}=-\partial_xA_y+\partial_yA_x=-B_z$$. Collecting all the components,

$$
F^{\mu\nu}=\begin{pmatrix}0&-E_x/c&-E_y/c&-E_z/c\\E_x/c&0&-B_z&B_y\\E_y/c&B_z&0&-B_x\\E_z/c&-B_y&B_x&0\end{pmatrix}.
$$

It is unchanged by a gauge transformation, since $$\partial^\mu\partial^\nu\chi$$ is symmetric. Under a Lorentz transformation, $$F'^{\mu\nu}=\Lambda^\mu{}_\alpha\Lambda^\nu{}_\beta F^{\alpha\beta}$$: working this out for the boost matrix above reproduces

$$
E'_\parallel=E_\parallel,\quad \vec E'_\perp=\gamma(\vec E+\vec v\times\vec B)_\perp,\quad B'_\parallel=B_\parallel,\quad \vec B'_\perp=\gamma\Big(\vec B-\frac{\vec v\times\vec E}{c^2}\Big)_\perp,
$$

as in the section on relativity, and so shows these were a consequence of a single tensor transformation law.

The **dual tensor**

$$
\tilde F^{\mu\nu}=\tfrac12\epsilon^{\mu\nu\rho\sigma}F_{\rho\sigma}
$$

has the same form as $$F^{\mu\nu}$$ with $$\vec E/c\to\vec B$$ and $$\vec B\to-\vec E/c$$ (here $$\epsilon^{\mu\nu\rho\sigma}$$ is the totally antisymmetric symbol with $$\epsilon^{0123}=1$$). The two scalars that can be built from the fields are

$$
F_{\mu\nu}F^{\mu\nu}=2\Big(B^2-\frac{E^2}{c^2}\Big),\qquad F_{\mu\nu}\tilde F^{\mu\nu}=-\frac{4}{c}\,\vec E\cdot\vec B ,
$$

the invariants of the section on relativity. There are no others.

## Maxwell's equations in covariant form

The four equations are two covariant ones:

$$
\partial_\mu F^{\mu\nu}=\mu_0J^\nu,\qquad \partial_\mu\tilde F^{\mu\nu}=0 .
$$

To see the first, set $$\nu=0$$: $$\partial_iF^{i0}=\partial_iE_i/c=\rho/\epsilon_0c=\mu_0c\rho=\mu_0J^0$$, Gauss's law. Setting $$\nu=1$$ gives $$\partial_0F^{01}+\partial_2F^{21}+\partial_3F^{31}=-\tfrac1{c^2}\partial_tE_x+(\nabla\times\vec B)_x=\mu_0J_x$$, the $$x$$ component of the Ampère–Maxwell law. The second equation has the same content for the other two: $$\nu=0$$ gives $$\nabla\cdot\vec B=0$$ and the spatial components give Faraday's law. It is automatically satisfied when $$F$$ is derived from a potential (the **Bianchi identity**).

Three remarks.

- Antisymmetry of $$F^{\mu\nu}$$ gives $$\partial_\nu\partial_\mu F^{\mu\nu}=0$$, so $$\partial_\nu J^\nu=0$$: charge conservation is not an extra assumption but a consequence of Maxwell's equations, and Maxwell's equations are only consistent for conserved currents.
- In terms of the potential, in Lorenz gauge, the first equation is $$\Box A^\nu=\mu_0J^\nu$$.
- The equations hold in every inertial frame, in the same form: that is the sense in which electromagnetism was already relativistic before Einstein.

## The covariant Lorentz force

The equation of motion of a particle of charge $$q$$ is

$$
\frac{dp^\mu}{d\tau}=q\,F^{\mu\nu}u_\nu .
$$

Take $$\mu=0$$: $$q\,F^{0i}u_i=q(-E_i/c)(-\gamma v_i)=\gamma q\,\vec E\cdot\vec v/c$$, which is $$d(E/c)/d\tau$$: the power equation, with the magnetic field doing no work. The spatial components give $$d\vec p/dt=q(\vec E+\vec v\times\vec B)$$ after dividing by $$\gamma$$. The force on a continuous distribution is $$f^\mu=F^{\mu\nu}J_\nu$$ per unit volume.

## The energy–momentum tensor of the field

The energy density, Poynting vector and Maxwell stress tensor of the section on energy and momentum of the field form one symmetric tensor,

$$
T^{\mu\nu}=\frac1{\mu_0}\Big[F^{\mu\alpha}F_\alpha{}^{\nu}+\tfrac14\eta^{\mu\nu}F_{\alpha\beta}F^{\alpha\beta}\Big]
$$

Its components are $$T^{00}=u$$ (the energy density), $$T^{0i}=T^{i0}=S_i/c$$ (the Poynting vector over $$c$$) and $$T^{ij}=-\sigma_{ij}$$ (minus the Maxwell stress tensor), where $$u=\tfrac12\epsilon_0E^2+B^2/2\mu_0$$ in the 00 position (check: $$F^{0i}F_i{}^0=E^2/c^2$$ and $$\tfrac14F_{\alpha\beta}F^{\alpha\beta}=\tfrac12(B^2-E^2/c^2)$$, so $$T^{00}=\tfrac1{2\mu_0}(E^2/c^2+B^2)$$). The conservation laws of the earlier section are the single equation

$$
\partial_\mu T^{\mu\nu}=-F^{\nu\lambda}J_\lambda ,
$$

the right side being minus the force four-density on the charges. For $$\nu=0$$ it is Poynting's theorem, $$\partial_tu+\nabla\cdot\vec S=-\vec J\cdot\vec E$$, and for $$\nu=i$$ it is the conservation of momentum. The tensor is traceless, $$T^\mu{}_\mu=0$$, which reflects that the field has no scale and that the photon is massless.

## Going deeper

- The Lorentz group has the representation theory that classifies the fields: $$F^{\mu\nu}$$ is the $$(1,0)\oplus(0,1)$$ representation, and the complex combination $$\vec F=\vec E+ic\vec B$$ transforms as a three-vector under *complex* rotations. This is the Riemann–Silberstein form of Maxwell's equations (Jackson §11.9).
- In curved spacetime the same equations hold with $$\partial_\mu\to\nabla_\mu$$, and in the language of differential forms they read $$d\star F=\mu_0\star J$$ and $$dF=0$$, which are independent of the metric except through the Hodge star (and make the topological content of the equations clear).
- The equations of motion of a charge in a plane wave can be solved in closed form, in terms of the invariant phase $$k\cdot x$$ (the Volkov solution in quantum mechanics), which explains the figure-eight motion in laser fields.

## Exercises

1. Show that for a plane wave in vacuum both field invariants, $$\vec E\cdot\vec B$$ and $$E^2-c^2B^2$$, vanish. What does this say about whether a frame exists in which the wave is purely electric?
2. In a frame, $$\vec E=E\hat y$$ and $$\vec B=B\hat z$$ with $$E>cB$$. Find the velocity of the frame in which the magnetic field vanishes, and the electric field there.
3. Show that $$\partial_\nu J^\nu=0$$ follows from $$\partial_\mu F^{\mu\nu}=\mu_0J^\nu$$.
4. Starting from $$F^{\mu\nu}=\partial^\mu A^\nu-\partial^\nu A^\mu$$ and the Lorenz condition, derive $$\Box A^\nu=\mu_0J^\nu$$.
5. Show that the invariant $$B^2-E^2/c^2$$ is negative for the field of a point charge moving at constant velocity, in any frame.
6. Verify that $$T^{\mu\nu}$$ is traceless.

<details markdown="1">
<summary>Answers</summary>

1. For a plane wave $$\vec B=\hat k\times\vec E/c$$, so $$\vec E\cdot\vec B=0$$ and $$E^2=c^2B^2$$: both invariants vanish in every frame. A frame with $$B'=0$$ and $$E'\neq0$$ would have $$E'^2-c^2B'^2\neq0$$, contradicting invariance. So no frame makes the wave purely electric or purely magnetic: a wave cannot be transformed away.
2. $$\vec E\cdot\vec B=0$$ and $$E^2-c^2B^2>0$$, so a frame with $$\vec B'=0$$ exists. It moves along $$\vec E\times\vec B$$ (here $$+x$$) with $$\beta=cB/E$$, and the invariant gives $$E'^2=E^2-c^2B^2$$, so $$E'=E/\gamma=E\sqrt{1-c^2B^2/E^2}$$. If $$E<cB$$ there is instead a frame with $$\vec E'=0$$.
3. $$\partial_\nu\partial_\mu F^{\mu\nu}=0$$, because the symmetric operator $$\partial_\nu\partial_\mu$$ is contracted with an antisymmetric tensor. So $$\mu_0\partial_\nu J^\nu=0$$.
4. $$\partial_\mu F^{\mu\nu}=\Box A^\nu-\partial^\nu(\partial_\mu A^\mu)=\Box A^\nu$$ in Lorenz gauge, and this equals $$\mu_0J^\nu$$.
5. In the rest frame $$\vec B=0$$, so $$B^2-E^2/c^2=-E_0^2/c^2<0$$. The invariant has this value in every frame, so $$E>cB$$ everywhere for a uniformly moving point charge.
6. $$T^\mu{}_\mu=\mu_0^{-1}\big[F^{\mu\alpha}F_{\alpha\mu}+F_{\alpha\beta}F^{\alpha\beta}\big]=\mu_0^{-1}\big[-F^{\mu\alpha}F_{\mu\alpha}+F_{\alpha\beta}F^{\alpha\beta}\big]=0$$, using $$\eta^\mu{}_\mu=4$$ and the antisymmetry $$F_{\alpha\mu}=-F_{\mu\alpha}$$.

</details>
