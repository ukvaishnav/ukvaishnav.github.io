---
title: "Electric potential and conductors"
layout: course-section
---

## Electric potential energy

The change in potential energy is minus the work done by the electric force. We are free to choose where the potential energy is zero (the *reference*). This freedom is the simplest example of what will later be called gauge freedom.

For two point charges, take $$U(\infty)=0$$ and bring $$q_2$$ in from infinity to distance $$r$$:

$$
U(r)=-\int_\infty^r\vec F\cdot d\vec r=-kq_1q_2\int_\infty^r\frac{dr}{r^2}=\frac{kq_1q_2}{r}.
$$

$$U>0$$ for like charges (repulsion) and $$U<0$$ for unlike charges (attraction).

## Electric potential

The potential is potential energy per unit charge:

$$
\Delta U=-\int_i^f\vec F\cdot d\vec r=-q\int_i^f\vec E\cdot d\vec r,\qquad
\Delta V=\frac{\Delta U}{q}=-\int_i^f\vec E\cdot d\vec r=V_f-V_i .
$$

Since $$dV=-\vec E\cdot d\vec r$$ and also $$dV=\vec\nabla V\cdot d\vec r$$,

$$
\boxed{\vec E=-\vec\nabla V}.
$$

Two consequences:

- Moving along $$\vec E$$ decreases the potential.
- Moving perpendicular to $$\vec E$$ leaves it unchanged, $$dV=0$$.

**Equipotential surfaces** are loci of constant potential. They are perpendicular to the field lines everywhere: planes for a uniform field, concentric spheres for a point charge.

With the reference at infinity:

$$
V_\text{point}=\frac{kq}{r},\qquad
V(\vec r)=\sum_i\frac{kq_i}{\vert \vec r-\vec r_i\vert },\qquad
V(\vec r)=\frac{1}{4\pi\epsilon_0}\int\frac{\rho(\vec r')\,d^3r'}{\vert \vec r-\vec r'\vert }.
$$

## Potentials of common distributions

**Ring** $$(Q,R)$$, at a point on the axis from which the radius subtends angle $$\theta$$. Every element is the same distance $$R\csc\theta$$ away:

$$
V=\frac{kQ}{R}\sin\theta=\frac{kQ}{\sqrt{R^2+x^2}}.
$$

**Disc** $$(\sigma,R)$$ on its axis at distance $$x$$. Build it from rings of radius $$r=x\tan\phi$$:

$$
V=\frac{\sigma}{2\epsilon_0}\,x\int_0^\theta\sec\phi\tan\phi\,d\phi=\frac{\sigma}{2\epsilon_0}\,x(\sec\theta-1)=\frac{\sigma}{2\epsilon_0}\left(l_\text{max}-l_\text{min}\right),
$$

where $$l_\text{max}=x\sec\theta$$ is the distance to the rim and $$l_\text{min}=x$$ the distance to the centre. For an annulus, the same logic gives $$V=\dfrac{\sigma}{2\epsilon_0}(l_2-l_1)$$, with $$l_1$$ and $$l_2$$ the distances to the inner and outer rims.

**Disc, at a point on its rim.** Use arcs centred on the rim point $$P$$. A chord through $$P$$ at angle $$\theta$$ from the diameter has length $$2R\cos\theta$$. The arc at distance $$r$$ subtends angle $$2\theta$$ and carries $$dq=\sigma(2\theta r)\,dr$$:

$$
V_P=\int\frac{k\,dq}{r}=\frac{\sigma}{2\pi\epsilon_0}\int\theta\,dr .
$$

With $$r=2R\cos\theta$$ and $$dr=-2R\sin\theta\,d\theta$$, this becomes

$$
V_P=\frac{\sigma R}{\pi\epsilon_0}\int_0^{\pi/2}\theta\sin\theta\,d\theta=\frac{\sigma R}{\pi\epsilon_0}.
$$

**Long straight wire.** The potential cannot be referenced to infinity because the charge extends there. Use $$V(r_0)=0$$:

$$
V(r)=-\int_{r_0}^r\frac{2k\lambda}{r}\,dr=-2k\lambda\ln\frac{r}{r_0}.
$$

**Uniformly charged cylinder** (reference $$V(r_0)=0$$, $$r_0>R$$):

$$
V(r)=\begin{cases}-\dfrac{\rho R^2}{2\epsilon_0}\ln\dfrac{r}{r_0}, & r>R\\[10pt]
-\dfrac{\rho R^2}{2\epsilon_0}\left[\ln\dfrac{R}{r_0}+\dfrac12\left(\dfrac{r^2}{R^2}-1\right)\right], & r<R.\end{cases}
$$

**Spherical shell** $$(Q,R)$$: $$V=kQ/r$$ outside and $$V=kQ/R$$ (constant) inside, since $$E=0$$ there.

**Solid sphere** $$(Q,R)$$: $$V=kQ/r$$ outside, and inside

$$
V_\text{in}=-\int_\infty^R\frac{kQ}{r^2}dr-\int_R^r\frac{kQ}{R^3}r\,dr=\frac{kQ}{R}\left(\frac32-\frac{r^2}{2R^2}\right).
$$

The potential at the centre is $$\tfrac32$$ times the surface value.

**Example.** Two concentric shells: charge $$q$$ on radius $$R$$ and $$3q$$ on radius $$2R$$. The potential of the inner shell is the sum of each shell's contribution there:

$$
V_A=\frac{kq}{R}+\frac{k(3q)}{2R}=\frac52\,\frac{kq}{R}.
$$

## Poisson's and Laplace's equations

Combine $$\vec E=-\vec\nabla V$$ with $$\vec\nabla\cdot\vec E=\rho/\epsilon_0$$:

$$
\nabla^2V=-\frac{\rho}{\epsilon_0}\quad\text{(Poisson)},\qquad \nabla^2V=0\ \text{where}\ \rho=0\quad\text{(Laplace)}.
$$

These are the subject of Sections [7]({{ '/teaching/emt/images/' | relative_url }}) and [8]({{ '/teaching/emt/separation/' | relative_url }}).

## Conductors

A conductor is a material with a large number of *free electrons*, which move through the bulk whenever an external force acts on them. Everything about electrostatic conductors follows from this.

1. **In steady state the field in the bulk is zero.** If the applied field were not cancelled by the induced field, the free charges would keep moving, and the state would not be steady. So $$\vec E_\text{applied}+\vec E_\text{induced}=0$$.

   *Corollary:* field lines do not enter the bulk. They begin or end on the surface, and meet it at right angles.

2. **Any excess charge sits on the outer surface.** Draw a Gaussian surface just inside the conductor. The field there is zero, so $$q_\text{enc}=0$$. This holds even if the conductor has a cavity: with no charge inside the cavity, there is no charge on the cavity wall either.

3. **The field just outside is $$\sigma/\epsilon_0$$, normal to the surface.** Use a pillbox with one face inside, where $$E=0$$: $$EA=\sigma A/\epsilon_0$$.

4. **A conductor is an equipotential.** There is no field inside to do work, so the whole conductor sits at one potential.

**Example: point charge near a neutral conducting sphere.** A charge $$q$$ sits at distance $$d$$ from the centre of a neutral conducting sphere of radius $$R$$. What is the potential of a point $$A$$ on the sphere, and how much of it is due to the induced charges?

The sphere is an equipotential, so $$V_A=V_O$$, the potential at the centre. At the centre, every induced charge $$dq$$ is the same distance $$R$$ away, and the induced charges total zero:

$$
V_O=\frac{kq}{d}+\frac{k}{R}\int dq=\frac{kq}{d}.
$$

So $$V_A=kq/d$$. The part due to the induced charges is $$V_A-kq/y=kq/d-kq/y$$, where $$y$$ is the distance from $$q$$ to $$A$$.

**Example: grounding a sphere.** A conducting sphere $$(-q,R)$$ has a charge $$q$$ at distance $$3R$$ from its centre. It is connected to earth through a key. How much charge flows when the key is closed?

Before closing, the potential at the centre is $$\dfrac{kq}{3R}-\dfrac{kq}{R}=-\dfrac{2kq}{3R}$$. After closing, it must be zero. If $$q_f$$ flows onto the sphere,

$$
\frac{kq}{3R}+\frac{k(-q+q_f)}{R}=0\;\Rightarrow\;q_f=\frac{2q}{3}.
$$

**Example: current into a grounded sphere.** A charge $$q$$ approaches a grounded sphere of radius $$R$$ at a slow speed $$v$$. What does an ammeter in the earth wire read when the charge is at $$x=3R$$?

Assume the situation is electrostatic at every instant. The sphere's potential is zero, so the induced charge $$q'$$ satisfies $$kq/x+kq'/R=0$$, i.e. $$q'=-qR/x$$. Then

$$
I=\left\vert \frac{dq'}{dt}\right\vert =qR\left\vert \frac{d}{dt}\frac1x\right\vert =\frac{qRv}{x^2}\;\xrightarrow{x=3R}\;\frac{qv}{9R}.
$$

**Example: connected shells.** Concentric spheres $$A$$, $$B$$ and $$C$$ of radii $$R$$, $$2R$$ and $$5R$$ carry $$Q$$, $$-2Q$$ and $$Q$$. If $$A$$ and $$C$$ are joined by a thin wire (through a small hole in $$B$$), how much charge flows?

Let $$q_f$$ flow from $$A$$ to $$C$$. The outer sphere encloses total charge zero, so $$V_C=0$$. Setting $$V_A=V_C=0$$:

$$
\frac{k(Q-q_f)}{R}+\frac{k(-2Q)}{2R}+\frac{k(Q+q_f)}{5R}=0\;\Rightarrow\;q_f=\frac Q4 .
$$

## Going deeper

- "The field inside a hollow conductor with no charge in the cavity is zero" is a uniqueness result (the section on [Laplace's equation, uniqueness and image charges]({{ '/teaching/emt/images/' | relative_url }})). It is why a Faraday cage works, and why NET Dec 2023 Q (the section on [flux and Gauss's law]({{ '/teaching/emt/gauss/' | relative_url }})) has such a simple answer.
- For time-varying fields, $$\vec E=-\vec\nabla V$$ is no longer enough. It becomes $$\vec E=-\vec\nabla V-\partial\vec A/\partial t$$ (the section on [potentials and gauge transformations]({{ '/teaching/emt/gauge/' | relative_url }})).

## Exercises

1. **Yukawa field.** $$\vec E=kq\,\dfrac{e^{-\mu r}}{r^2}\,\hat r$$. Find the charge density $$\rho$$ that produces it.
2. In a hypothetical universe where the Coulomb force falls as $$1/r^3$$, a conductor placed in a uniform field still has zero field in its bulk in steady state. Which principle guarantees this?
3. *(JAM-type)* A metal sphere of radius $$R$$ is held at potential $$V$$, inside a concentric thin metal shell of radius $$2R$$ held at $$2V$$. Find the potential at $$r=3R/2$$.

<details markdown="1">
<summary>Answers</summary>

1. With $$\vec\nabla\cdot(\hat r/r^2)=4\pi\delta^3(\vec r)$$ (see the exercises on vector calculus),

   $$
   \rho=\epsilon_0\vec\nabla\cdot\vec E=q\,\delta^3(\vec r)-\frac{q\mu}{4\pi r^2}e^{-\mu r}.
   $$

   A point charge sits inside a cloud of opposite charge that screens it.
2. The existence of free charges: they move until the force on them vanishes. Gauss's law plays no part in the argument.
3. Between the conductors $$V(r)=A_0+B_0/r$$. The conditions $$V(R)=V$$ and $$V(2R)=2V$$ give $$B_0=-2VR$$, $$A_0=3V$$, so $$V(3R/2)=3V-\tfrac43V=\tfrac53V$$.

</details>
