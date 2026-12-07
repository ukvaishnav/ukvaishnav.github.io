---
title: "Green's functions and boundary-value problems"
layout: course-section
---

The method of images, separation of variables and the multipole expansion each solve Poisson's equation for particular geometries. A Green's function organizes all of them. It solves the problem once, for a point charge, and the solution for any charge distribution and any boundary values follows by superposition. This section develops the idea for electrostatics, in SI units.

## Green's reciprocity and uniqueness

Let $$\Phi$$ solve $$\nabla^2\Phi=-\rho/\epsilon_0$$ in a volume $$V$$ with surface $$S$$. Green's second identity for two functions $$\Phi,\psi$$ is

$$
\int_V\big(\Phi\nabla^2\psi-\psi\nabla^2\Phi\big)\,d^3x=\oint_S\Big(\Phi\frac{\partial\psi}{\partial n}-\psi\frac{\partial\Phi}{\partial n}\Big)da ,
$$

with $$\partial/\partial n$$ the derivative along the outward normal. Choose $$\psi=1/\vert\vec x-\vec x'\vert$$, which satisfies $$\nabla'^2\psi=-4\pi\delta^3(\vec x-\vec x')$$. The result is

$$
\Phi(\vec x)=\frac1{4\pi\epsilon_0}\int_V\frac{\rho(\vec x')}{\vert\vec x-\vec x'\vert}\,d^3x'+\frac1{4\pi}\oint_S\Big[\frac1{\vert\vec x-\vec x'\vert}\frac{\partial\Phi}{\partial n'}-\Phi\frac{\partial}{\partial n'}\frac1{\vert\vec x-\vec x'\vert}\Big]da' .
$$

The first term is Coulomb's law. The second, a surface integral over $$\Phi$$ and its normal derivative together, shows that $$\Phi$$ inside is determined by the boundary data, but that one cannot specify both $$\Phi$$ and $$\partial_n\Phi$$ on $$S$$ freely: the problem would be overdetermined.

**Uniqueness.** Suppose two solutions $$\Phi_1,\Phi_2$$ have the same sources and the same boundary conditions. Their difference $$u=\Phi_1-\Phi_2$$ satisfies $$\nabla^2u=0$$ with $$u=0$$ (Dirichlet) or $$\partial_nu=0$$ (Neumann) on $$S$$. Then

$$
\int_V\vert\nabla u\vert^2d^3x=\oint_Su\frac{\partial u}{\partial n}da-\int_Vu\nabla^2u\,d^3x=0 ,
$$

so $$\nabla u=0$$: $$u$$ is constant, equal to zero for Dirichlet conditions, and a constant (irrelevant) for Neumann. Specifying $$\Phi$$ on the whole surface (Dirichlet) or $$\partial_n\Phi$$ on the whole surface (Neumann) gives a unique solution, and no more is needed. For Neumann conditions Gauss's law requires $$\oint\partial_n\Phi\,da=-Q/\epsilon_0$$, so the data must be consistent with the enclosed charge.

## Dirichlet and Neumann Green's functions

The surface term above contains both $$\Phi$$ and $$\partial_n\Phi$$. To remove the one we do not know, add to $$1/\vert\vec x-\vec x'\vert$$ a solution of Laplace's equation in $$V$$:

$$
G(\vec x,\vec x')=\frac1{\vert\vec x-\vec x'\vert}+F(\vec x,\vec x'),\qquad \nabla'^2F=0,\qquad \nabla'^2G=-4\pi\,\delta^3(\vec x-\vec x') .
$$

$$F$$ represents the potential of the charges induced on the boundary. Repeating the derivation with $$\psi=G$$:

- **Dirichlet Green's function**, with $$G_D(\vec x,\vec x')=0$$ for $$\vec x'$$ on $$S$$:
  $$
  \Phi(\vec x)=\frac1{4\pi\epsilon_0}\int_VG_D(\vec x,\vec x')\rho(\vec x')\,d^3x'-\frac1{4\pi}\oint_S\Phi(\vec x')\frac{\partial G_D}{\partial n'}\,da' .
  $$
- **Neumann Green's function**, with $$\partial_{n'}G_N=-4\pi/S$$ on $$S$$ (the constant is forced by Gauss's law):
  $$
  \Phi(\vec x)=\langle\Phi\rangle_S+\frac1{4\pi\epsilon_0}\int_VG_N\rho\,d^3x'+\frac1{4\pi}\oint_SG_N\frac{\partial\Phi}{\partial n'}\,da' ,
  $$
  where $$\langle\Phi\rangle_S$$ is the average of $$\Phi$$ over the surface.

Both Green's functions are **symmetric**, $$G(\vec x,\vec x')=G(\vec x',\vec x)$$. This is the reciprocity theorem: the potential at $$\vec x$$ due to a unit charge at $$\vec x'$$, with the boundary grounded, equals the potential at $$\vec x'$$ due to a unit charge at $$\vec x$$. It follows from Green's identity applied to $$G(\cdot,\vec x')$$ and $$G(\cdot,\vec x'')$$.

## Image charges as Green's functions

The Dirichlet Green's function for a boundary is the potential of a unit charge (times $$4\pi\epsilon_0$$) in the presence of the grounded boundary. The method of images finds $$F$$ by guessing charges outside $$V$$.

**Plane at $$z=0$$**, region $$z>0$$:

$$
G_D=\frac1{\vert\vec x-\vec x'\vert}-\frac1{\vert\vec x-\vec x'_{\text{image}}\vert},\qquad \vec x'_{\text{image}}=(x',y',-z') .
$$

On the plane $$\partial G_D/\partial n'=-\partial_{z'}G_D\vert_{z'=0}=-2z/(\rho^2+z^2)^{3/2}$$, with $$\rho^2=(x-x')^2+(y-y')^2$$, so a potential specified on the plane gives

$$
\Phi(x,y,z)=\frac{z}{2\pi}\int\frac{\Phi(x',y',0)}{[(x-x')^2+(y-y')^2+z^2]^{3/2}}\,dx'dy' .
$$

**Sphere of radius $$a$$.** A unit charge at $$\vec x'$$ has the image of the section on the method of images: $$-a/x'$$ at $$a^2\vec x'/x'^2$$. Then

$$
G_D(\vec x,\vec x')=\frac1{\vert\vec x-\vec x'\vert}-\frac{a}{x'\,\big\vert\vec x-(a^2/x'^2)\vec x'\big\vert}.
$$

Evaluating $$\partial G_D/\partial n'$$ on the sphere gives the **Poisson kernel**. For the potential outside a sphere with prescribed surface potential,

$$
\Phi(\vec x)=\frac1{4\pi}\oint\Phi(a,\theta',\phi')\,\frac{a(x^2-a^2)}{(x^2+a^2-2ax\cos\gamma)^{3/2}}\,d\Omega',
$$

where $$\gamma$$ is the angle between $$\vec x$$ and $$\vec x'$$. The same formula inside, with $$x^2-a^2$$ replaced by $$a^2-x^2$$. Setting $$\vec x=0$$ in the interior formula gives $$\Phi(0)=\frac1{4\pi}\oint\Phi\,d\Omega$$, the mean-value property: the potential at the centre of a charge-free sphere equals its average over the surface.

## Expansion in eigenfunctions

Often no image can be found. A different general method expands $$G$$ in the eigenfunctions $$\psi_n$$ of the Laplacian that satisfy the boundary conditions:

$$
\nabla^2\psi_n=-\lambda_n\psi_n,\qquad \psi_n=0\ \text{on }S,\qquad \int\psi_n^*\psi_m\,d^3x=\delta_{nm}.
$$

Because $$\delta^3(\vec x-\vec x')=\sum_n\psi_n(\vec x)\psi_n^*(\vec x')$$ (completeness),

$$
G(\vec x,\vec x')=4\pi\sum_n\frac{\psi_n(\vec x)\psi_n^*(\vec x')}{\lambda_n} .
$$

Example: a box $$0<x<a$$, $$0<y<b$$, $$0<z<c$$ with grounded walls has $$\psi_{lmn}\propto\sin\frac{l\pi x}a\sin\frac{m\pi y}b\sin\frac{n\pi z}c$$ and $$\lambda_{lmn}=\pi^2(l^2/a^2+m^2/b^2+n^2/c^2)$$. This is how the series solution of the section on separation of variables arises: it is the response to a source on the boundary. One can also expand in only some of the variables, and solve for the rest by an ordinary differential equation with a $$\delta$$ function source, which gives a Green's function with a jump in the first derivative at the source (the one-dimensional case $$G=x_<(L-x_>)/L$$ is Exercise 1).

## Spherical harmonics and the addition theorem

In spherical coordinates the free-space Green's function expands as

$$
\frac1{\vert\vec x-\vec x'\vert}=\sum_{l=0}^\infty\frac{r_<^l}{r_>^{l+1}}P_l(\cos\gamma)=4\pi\sum_{l=0}^\infty\sum_{m=-l}^l\frac1{2l+1}\frac{r_<^l}{r_>^{l+1}}Y_{lm}^*(\theta',\phi')Y_{lm}(\theta,\phi),
$$

where the second form uses the **addition theorem**

$$
P_l(\cos\gamma)=\frac{4\pi}{2l+1}\sum_{m=-l}^lY_{lm}^*(\theta',\phi')Y_{lm}(\theta,\phi).
$$

For a grounded sphere of radius $$a$$, the Dirichlet function is obtained by adding the harmonic term that cancels the potential at $$r=a$$:

$$
G_D=4\pi\sum_{l,m}\frac{Y_{lm}^*(\theta',\phi')Y_{lm}(\theta,\phi)}{2l+1}\Big[\frac{r_<^l}{r_>^{l+1}}-\frac{(r_<r_>)^l}{a^{2l+1}}\Big],
$$

where the second term is the image charge, expanded. The multipole moments of the section on multipoles are exactly the coefficients of the series: $$\Phi=\frac1{\epsilon_0}\sum_{lm}\frac{q_{lm}}{2l+1}\frac{Y_{lm}}{r^{l+1}}$$ with $$q_{lm}=\int\rho\,r'^lY_{lm}^*d^3x'$$ is the $$r_>=r$$ limit of the same expansion.

## Cylindrical problems and Bessel functions

In cylindrical coordinates $$(\rho,\phi,z)$$ separating variables gives angular dependence $$e^{im\phi}$$, an exponential or oscillation in $$z$$, and Bessel functions in $$\rho$$. The free-space Green's function has the representation

$$
\frac1{\vert\vec x-\vec x'\vert}=\frac2\pi\sum_{m=-\infty}^{\infty}e^{im(\phi-\phi')}\int_0^\infty dk\,\cos k(z-z')\,I_m(k\rho_<)K_m(k\rho_>),
$$

with $$I_m,K_m$$ the modified Bessel functions (regular at the axis, and decaying at infinity, respectively). Alternatively, for a region of finite radius $$R$$ with a grounded wall, it is a sum over the zeros $$x_{mn}$$ of $$J_m$$, with $$e^{-x_{mn}\vert z-z'\vert/R}$$ factors and no integral over $$k$$. A charge $$q$$ inside a grounded cylinder tube of radius $$R$$ produces a potential that decays like $$e^{-2.405\,\vert z\vert/R}$$ at large distance, the slowest decay being set by the first zero of $$J_0$$.

## Mixed boundary conditions

Many problems have Dirichlet conditions on part of the boundary and Neumann conditions on the rest: a conducting plane with a hole, a thin conducting disc, a gap in a ground plane. Neither Green's function applies directly and the problem usually reduces to a pair of **dual integral equations**. The classic example is a thin conducting disc of radius $$a$$ at potential $$V$$, for which the potential is constant on the disc ($$z=0$$, $$\rho<a$$) and $$\partial_z\Phi=0$$ outside it in the plane (by symmetry). In oblate spheroidal coordinates the solution is elementary, and gives the total charge $$Q=8\epsilon_0aV$$:

$$
C=8\epsilon_0a .
$$

The surface charge on the disc, $$\sigma\propto(a^2-\rho^2)^{-1/2}$$, diverges at the edge, as always at a sharp edge of a conductor (compare the lightning rod of the section on potential and conductors).

## Going deeper

- The Green's function of the Helmholtz operator $$\nabla^2+k^2$$ is $$e^{ik\vert\vec x-\vec x'\vert}/4\pi\vert\vec x-\vec x'\vert$$ (outgoing) and gives the retarded potentials by Fourier transform in time: the dynamical problem uses the same idea (Jackson Ch. 6, Ch. 9).
- Green's functions turn a differential equation into an integral equation, the starting point of the **boundary-element method**, a standard numerical method that only needs the boundary to be discretized.
- In quantum mechanics the Green's function of $$H-E$$ plays the same role, with the scattering amplitude read off from its asymptotics (the section on scattering and diffraction).
- Uniqueness theorems for the vector Helmholtz equation need extra conditions at infinity (the radiation condition); without them a resonance could make the solution non-unique.

## Exercises

1. Find the Green's function of $$-d^2G/dx^2=\delta(x-x')$$ on $$0<x<L$$ with $$G(0)=G(L)=0$$.
2. Use the interior Poisson kernel to show that the potential at the centre of a charge-free sphere is the average of $$\Phi$$ over its surface.
3. A sphere of radius $$a$$ has surface potential $$\Phi=V_0\cos\theta$$. Find the potential inside and outside.
4. A ring of charge $$Q$$ and radius $$b$$ lies in the plane $$z=0$$. Find the potential at $$r>b$$ as a series in Legendre polynomials.
5. Find the capacitance of a conducting disc of radius $$1$$ cm in free space, and compare it with that of a sphere of the same radius.
6. A grounded sphere of radius $$a$$ is placed in the field of a point charge $$q$$ at distance $$d>a$$ from its centre. Find the total charge induced on the sphere, and the force on $$q$$.

<details markdown="1">
<summary>Answers</summary>

1. $$G=x_<(L-x_>)/L$$, where $$x_<=\min(x,x')$$ and $$x_>=\max(x,x')$$. It is continuous, vanishes at the ends, and its derivative jumps by $$-1$$ at $$x=x'$$. Check with the eigenfunction expansion $$G=\frac2L\sum_n\frac{\sin(n\pi x/L)\sin(n\pi x'/L)}{(n\pi/L)^2}$$.
2. At $$x=0$$ the interior kernel is $$a\cdot a^2/a^3=1$$, so $$\Phi(0)=\frac1{4\pi}\oint\Phi\,d\Omega$$.
3. Inside, $$\Phi=V_0(r/a)\cos\theta$$, a uniform field $$-V_0/a$$ along $$z$$. Outside, $$\Phi=V_0(a/r)^2\cos\theta$$: a dipole. These are the only $$l=1$$ solutions regular at the origin and at infinity matching $$V_0\cos\theta$$ at $$r=a$$.
4. From $$1/\vert\vec x-\vec x'\vert=\sum(r_<^l/r_>^{l+1})P_l(\cos\gamma)$$ with $$\cos\gamma$$ averaged over the ring: $$\Phi=\dfrac Q{4\pi\epsilon_0}\sum_{l\ \text{even}}\dfrac{b^l}{r^{l+1}}P_l(0)P_l(\cos\theta)$$, with $$P_l(0)=(-1)^{l/2}(l-1)!!/l!!$$. The first terms are $$\dfrac Q{4\pi\epsilon_0r}\Big[1-\dfrac{b^2}{2r^2}P_2(\cos\theta)+\dfrac{3b^4}{8r^4}P_4(\cos\theta)-\cdots\Big]$$.
5. $$C=8\epsilon_0a=7.08\times10^{-13}$$ F $$=0.71$$ pF. The sphere has $$4\pi\epsilon_0a=1.11$$ pF, larger by $$\pi/2$$.
6. The total induced charge is the image charge, $$-qa/d$$. The image sits at $$a^2/d$$ from the centre, so the force is attractive, with magnitude $$\dfrac{q^2}{4\pi\epsilon_0}\dfrac{ad}{(d^2-a^2)^2}$$.

</details>
