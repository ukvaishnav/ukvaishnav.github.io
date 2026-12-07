---
title: "Electrostatic energy and pressure"
layout: course-section
---

## Self-energy

The self-energy of a charge distribution is the work needed to assemble it, starting with all of its charge at infinite separation.

### Uniformly charged spherical shell

Build the shell up gradually. When it already holds $$q$$, its potential is $$kq/R$$, so bringing in $$dq$$ from infinity costs

$$
dU=dq\left(\frac{kq}{R}-0\right)\;\Rightarrow\;U_\text{shell}=\frac kR\int_0^Qq\,dq=\frac{kQ^2}{2R}=\frac{Q^2}{8\pi\epsilon_0R}.
$$

### Uniformly charged solid sphere

Build the sphere layer by layer. A sphere of radius $$r$$ with the final density $$\rho=3Q/4\pi R^3$$ has potential $$V(r)=\dfrac kr\left(\rho\cdot\tfrac43\pi r^3\right)=\dfrac{kQr^2}{R^3}$$ on its surface. Adding a shell $$dq=\rho\,4\pi r^2dr$$ costs

$$
dU=\left(\frac{kQ}{R^3}r^2\right)\left(\frac{3Q}{R^3}r^2dr\right)
\;\Rightarrow\;
U_\text{sphere}=\frac{3kQ^2}{R^6}\int_0^Rr^4dr=\frac35\,\frac{kQ^2}{R}=\frac{3Q^2}{20\pi\epsilon_0R}.
$$

## Energy in the field

### Energy stored in a capacitor

Move charge $$dq$$ from the negative plate to the positive one. When the plates carry $$\pm q$$, the potential difference is $$q/C$$, so

$$
dW=dq\,(V_+-V_-)=\frac{q\,dq}{C}\;\Rightarrow\;U=\frac1C\int_0^Qq\,dq=\frac{Q^2}{2C}=\frac12QV=\frac12CV^2 .
$$

### Energy density

For a parallel-plate capacitor, $$C=A\epsilon_0/d$$ and $$V=(Q/A\epsilon_0)d$$:

$$
U=\frac{Q^2d}{2A\epsilon_0}=\frac12\epsilon_0\left(\frac{Q}{A\epsilon_0}\right)^2(Ad)=\frac12\epsilon_0E^2\times\text{volume}.
$$

The energy can be thought of as stored in the field, with density

$$
\boxed{u_E=\frac12\epsilon_0E^2}.
$$

**Check on the sphere.** For the solid sphere, the energy outside is

$$
\int_R^\infty\frac{\epsilon_0}{2}\left(\frac{Q}{4\pi\epsilon_0r^2}\right)^24\pi r^2dr=\frac{kQ^2}{2R},
$$

which is also the *whole* self-energy of a shell, since the field inside a shell is zero. Inside the solid sphere, $$E=kQr/R^3$$, so

$$
\int_0^R\frac{\epsilon_0}{2}\left(\frac{kQr}{R^3}\right)^24\pi r^2dr=\frac{1}{10}\frac{kQ^2}{R}.
$$

The total is $$\left(\tfrac1{10}+\tfrac12\right)\dfrac{kQ^2}{R}=\dfrac35\dfrac{kQ^2}{R}$$, the self-energy found above. The inside-to-outside ratio is $$1/5$$.

## Electrostatic pressure

The surface of a charged conductor feels an outward force. Just outside the surface $$E=\sigma/\epsilon_0$$, and just inside $$E=0$$. Split the field near a small patch into the patch's own field ($$\pm\sigma/2\epsilon_0$$, pointing away on both sides) and the field $$\vec E_\text{rem}$$ of the rest of the conductor:

$$
\text{just outside: }E_\text{patch}+E_\text{rem}=\frac{\sigma}{\epsilon_0},\qquad \text{just inside: }E_\text{rem}-E_\text{patch}=0
\;\Rightarrow\;E_\text{rem}=\frac{\sigma}{2\epsilon_0}.
$$

A patch cannot push itself, so the force on it comes from $$E_\text{rem}$$ alone: $$F=(\sigma A)\dfrac{\sigma}{2\epsilon_0}$$. The **electrostatic pressure** is

$$
\boxed{P_\text{el}=\frac{\sigma^2}{2\epsilon_0}=\frac{\epsilon_0}{2}E^2},
$$

which equals the energy density just outside.

**Example: soap bubble.** A soap bubble of radius $$R$$ has surface tension $$S$$. How much charge can it carry before it bursts?

The bubble has two surfaces, so the excess pressure inside is $$P_1-P_3=4S/R$$. The bubble bursts when the electrostatic pressure overcomes this:

$$
\frac{\sigma^2}{2\epsilon_0}=\frac{4S}{R}\;\Rightarrow\;\sigma=\sqrt{\frac{8\epsilon_0S}{R}}=\frac{Q}{4\pi R^2}\;\Rightarrow\;Q=4\pi R^2\sqrt{\frac{8\epsilon_0S}{R}} .
$$

**Example: force between two parts of a charged shell.** A shell $$(\sigma,R)$$ is cut by a plane. Find the force of one part on the other.

Take the cap of half-angle $$\theta$$. A ring element at angle $$\phi$$ has area $$2\pi R^2\sin\phi\,d\phi$$. The pressure pushes it outward, and by symmetry only the axial component survives:

$$
F=\frac{\sigma^2}{2\epsilon_0}\int_0^\theta2\pi R^2\sin\phi\cos\phi\,d\phi=\frac{\sigma^2}{2\epsilon_0}\,\pi(R\sin\theta)^2 .
$$

The force is the pressure times the area of the cut, $$\pi(R\sin\theta)^2$$. For two hemispheres, $$F=\dfrac{\sigma^2}{2\epsilon_0}\pi R^2=\dfrac{Q^2}{32\pi\epsilon_0R^2}$$.

## Going deeper

- The energy $$\tfrac12\int\rho V\,d^3r=\tfrac{\epsilon_0}{2}\int E^2d^3r$$ includes the infinite self-energy of point charges. The discrete sum $$\tfrac12\sum_{i\neq j}kq_iq_j/r_{ij}$$ leaves it out. The difference is the "classical electron radius" problem.
- Pressure is one component of the **Maxwell stress tensor** $$T_{ij}=\epsilon_0\left(E_iE_j-\tfrac12\delta_{ij}E^2\right)$$, which gives the force on any charge distribution as a surface integral (the section on [energy and momentum of the field]({{ '/teaching/emt/conservation-laws/' | relative_url }})).

## Exercises

1. An isolated conducting sphere carries charge $$Q$$ on radius $$R$$. Find the outward electrostatic pressure on its surface and the force pushing its two hemispheres apart.
2. *(Rayleigh limit)* A conducting liquid drop of radius $$R$$ has surface tension $$\gamma$$ (one surface, Laplace pressure $$2\gamma/R$$). What is the largest charge it can hold?
3. Find the ratio of the field energy inside a uniformly charged solid sphere to the energy outside it.

<details markdown="1">
<summary>Answers</summary>

1. $$p=\dfrac{\sigma^2}{2\epsilon_0}=\dfrac{Q^2}{32\pi^2\epsilon_0R^4}$$. Integrating its $$z$$-component over a hemisphere gives $$F=p\,\pi R^2=\dfrac{Q^2}{32\pi\epsilon_0R^2}$$.
2. Set $$\dfrac{Q^2}{32\pi^2\epsilon_0R^4}=\dfrac{2\gamma}{R}$$: $$Q^2=64\pi^2\gamma\epsilon_0R^3$$, so $$Q=8\pi\sqrt{\epsilon_0\gamma R^3}$$.
3. $$1/5$$. Inside $$E\propto r/R^3$$, so the energy goes as $$\int_0^R\dfrac{r^2}{R^6}r^2dr=\dfrac{1}{5R}$$. Outside $$E\propto1/r^2$$, giving $$\int_R^\infty\dfrac{r^2}{r^4}dr=\dfrac1R$$, with the same prefactor.

</details>
