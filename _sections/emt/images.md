---
title: "Laplace's equation, uniqueness and image charges"
layout: course-section
---

## Poisson's and Laplace's equations

From $$\vec E=-\vec\nabla V$$ and $$\vec\nabla\cdot\vec E=\rho/\epsilon_0$$,

$$
\nabla^2V=-\frac{\rho}{\epsilon_0}.
$$

The Laplacian in the three common coordinate systems is

$$
\begin{aligned}
\nabla^2V&=\frac{\partial^2V}{\partial x^2}+\frac{\partial^2V}{\partial y^2}+\frac{\partial^2V}{\partial z^2}&&\text{(Cartesian)}\\
&=\frac1{r^2}\frac{\partial}{\partial r}\!\left(r^2\frac{\partial V}{\partial r}\right)+\frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\!\left(\sin\theta\frac{\partial V}{\partial\theta}\right)+\frac{1}{r^2\sin^2\theta}\frac{\partial^2V}{\partial\phi^2}&&\text{(spherical)}\\
&=\frac1s\frac{\partial}{\partial s}\!\left(s\frac{\partial V}{\partial s}\right)+\frac1{s^2}\frac{\partial^2V}{\partial\phi^2}+\frac{\partial^2V}{\partial z^2}&&\text{(cylindrical)}
\end{aligned}
$$

Where $$\rho=0$$ this reduces to **Laplace's equation**, $$\nabla^2V=0$$, a homogeneous second-order PDE.

**Example: parallel plates.** Plates at $$x=0$$ ($$V_0$$) and $$x=d$$ (0). In 1D, $$d^2V/dx^2=0$$, so $$V=ax+b$$. The boundary conditions give $$b=V_0$$ and $$a=-V_0/d$$:

$$
V(x)=V_0\left(1-\frac xd\right).
$$

**Example: Poisson in 1D.** $$\rho=+\rho_0$$ for $$0<x<d$$ and $$-\rho_0$$ for $$-d<x<0$$, with $$V(0)=0$$. Find $$V(x)$$.

The slab is neutral, so a Gaussian box enclosing it shows $$E=0$$ for $$\vert x\vert >d$$. Poisson's equation $$V''=\mp\rho_0/\epsilon_0$$ integrates to

$$
V(x)=\begin{cases}-\dfrac{\rho_0}{2\epsilon_0}x^2+c_1x+c_3, & 0<x<d\\[8pt] +\dfrac{\rho_0}{2\epsilon_0}x^2+c_2x+c_4, & -d<x<0.\end{cases}
$$

Then $$V(0)=0$$ gives $$c_3=c_4=0$$, continuity of $$E$$ at $$x=0$$ gives $$c_1=c_2$$, and $$E(d)=0$$ gives $$c_1=\rho_0d/\epsilon_0$$:

$$
V(x)=\begin{cases}\dfrac{\rho_0d}{\epsilon_0}\,x\left(1-\dfrac{x}{2d}\right), & 0<x<d\\[8pt] \dfrac{\rho_0d}{\epsilon_0}\,x\left(1+\dfrac{x}{2d}\right), & -d<x<0.\end{cases}
$$

## Properties of solutions of Laplace's equation

1. **No local maxima or minima.** Extreme values occur only on the boundary.
2. **Mean-value property.** If $$\nabla^2V=0$$ inside a sphere of radius $$R$$ centred at $$\vec r_0$$, then
   $$
   V(\vec r_0)=\frac{1}{4\pi R^2}\oint V\,da :
   $$
   the potential at the centre is the average over the sphere.
3. **Uniqueness.** If $$V$$ satisfies Laplace's equation in a region and its values on the boundary are fixed, the solution in the region is unique. The same holds for Poisson's equation.

**Example: cube.** A box has six conducting faces of area $$A$$, insulated from each other. One face is at 10 V, another at 5 V and the other four are grounded. The potential at the centre is

$$
V_0=\frac{10A+5A+0}{6A}=\frac{15}{6}\ \text{V}=2.5\ \text{V}.
$$

*Reason:* put a copy of the box in each of the six rotated orientations and superpose the six solutions. Every face is then at 15 V, so the centre is at 15 V, and each copy contributes equally.

## The method of images

Uniqueness gives a trick. If we can find *any* charge distribution that reproduces the boundary conditions of a region, the potential it produces in that region is the answer.

### Grounded conducting plane

A charge $$q$$ sits at $$(0,0,d)$$ above a grounded plane $$z=0$$. In $$z>0$$ we need $$V=0$$ at $$z=0$$ and $$V\to0$$ at infinity. An *image charge* $$-q$$ at $$(0,0,-d)$$ produces exactly these conditions, so for $$z\ge0$$

$$
V(x,y,z)=\frac{kq}{\sqrt{x^2+y^2+(z-d)^2}}-\frac{kq}{\sqrt{x^2+y^2+(z+d)^2}}.
$$

The image is a mathematical device: it does not exist, and the formula holds only for $$z\ge0$$.

- **Force on $$q$$** (from the image): $$F=\dfrac{kq^2}{(2d)^2}=\dfrac{kq^2}{4d^2}$$, attractive.
- **Induced charge.** A Gaussian box enclosing $$q$$ and the plate has zero field everywhere on it, so the total flux is zero and $$q_\text{ind}=-q$$. All of it lies on the top surface.
- **Surface density.** At a point $$P$$ on the plate where the line from $$q$$ makes $$60^\circ$$ with the normal, the distance is $$2d$$. The fields of $$q$$ and its image combine to $$E_P=2\dfrac{kq}{4d^2}\cos60^\circ=\dfrac{kq}{4d^2}$$, normal to the plate, so $$\sigma_P=-\epsilon_0E_P=-\dfrac{q}{16\pi d^2}$$.

**Example: how long to fall?** The charge $$(q,m)$$ is released from rest at height $$d$$. Ignoring gravity, when does it reach the plate?

At height $$z$$ the force is $$kq^2/4z^2$$. By the work–energy theorem,

$$
-\int_d^z\frac{kq^2}{4z^2}\,dz=\frac12mv^2\;\Rightarrow\;v=-\frac{dz}{dt}=\sqrt{\frac{kq^2}{2md}}\sqrt{\frac dz-1}.
$$

Separate variables and substitute $$z=d\sin^2\theta$$:

$$
\int_0^d\sqrt{\frac{z}{d-z}}\,dz=2d\int_0^{\pi/2}\sin^2\theta\,d\theta=\frac{\pi d}{2}
\;\Rightarrow\;
t=\frac{\pi d}{2}\sqrt{\frac{2md}{kq^2}}=\sqrt{\frac{\pi^2md^3}{2kq^2}} .
$$

*Note:* the potential energy of the charge–plate system is $$U(z)=-\dfrac{kq^2}{4z}$$, half of what a real charge pair would have. Only the region $$z>0$$ holds field energy.

**Example: grounded corner.** Two grounded half-planes meet at a right angle, and $$q$$ sits at $$(b,a)$$. Three images restore $$V=0$$ on both planes: $$-q$$ at $$(-b,a)$$, $$-q$$ at $$(b,-a)$$ and $$+q$$ at $$(-b,-a)$$. For $$a=b$$, the force on $$q$$ is

$$
F=\sqrt2\frac{kq^2}{4a^2}-\frac{kq^2}{8a^2}=\frac{kq^2}{8a^2}\left(2\sqrt2-1\right),
$$

directed toward the corner.

**Example: dipole near a plate.** A dipole $$\vec p$$ sits at distance $$d$$ from a grounded plate, at $$60^\circ$$ to the normal. At the foot $$O$$ of the perpendicular, only the normal component $$p\cos60^\circ$$ contributes. Its image doubles the field, $$E_O=2\cdot\dfrac{2kp\cos60^\circ}{d^3}$$:

$$
\sigma_O=-\epsilon_0E_O=-\frac{p}{2\pi d^3}.
$$

### Grounded conducting sphere

A charge $$q$$ sits at distance $$y$$ from the centre of a grounded sphere of radius $$R$$. The image is

$$
q'=-\frac Ry\,q\qquad\text{at distance}\qquad y'=\frac{R^2}{y}\ \text{from the centre}.
$$

The same formula works whether $$q$$ is outside ($$y>R$$, image inside) or inside ($$y<R$$, image outside).

- **Charge outside.** The induced charge on the outer surface is $$q'=-qR/y$$, less than $$q$$ in magnitude. There is no charge on the inner surface.
- **Charge inside a cavity.** The induced charge on the cavity wall is exactly $$-q$$, and none appears on the outer surface of the grounded shell.

<div class="eq-demo" data-demo="image-charge"></div>

{% include find-page.html slug="demo-image-charge" %}
*What you are seeing:* Image charges: drag a charge near a grounded plane or sphere and watch the induced surface charge.

*How it works:* the model and the equations behind it are explained on the page [Demo: image charges]({{ found_page.url | relative_url }}).

## Going deeper

- The sphere image is the simplest **Green's function** with Dirichlet boundary conditions. Expanding it in Legendre polynomials reproduces the separation-of-variables answer (Jackson Ch. 2–3).
- Images in a *dielectric* half-space use a charge $$q'=-\dfrac{\epsilon_r-1}{\epsilon_r+1}q$$ (Griffiths Prob. 4.38).

## Exercises

1. A charge $$q$$ sits at $$(a,a)$$ inside a grounded right-angled conducting corner (the planes $$x=0$$ and $$y=0$$). Find the force on it.
2. A charge $$q$$ of mass $$m$$ is released from rest at height $$d$$ above a grounded conducting plane. How long does it take to reach the plane?
3. A dipole of moment $$p$$ is a distance $$d$$ from a grounded plane, at $$60^\circ$$ to the normal. Find the surface charge density at the point of the plane nearest the dipole.

<details markdown="1">
<summary>Answers</summary>

1. Three images: $$-q$$ at $$(-a,a)$$ and $$(a,-a)$$, $$+q$$ at $$(-a,-a)$$. The net force is $$\dfrac{kq^2}{8a^2}\left(2\sqrt2-1\right)$$, along the diagonal toward the corner.
2. The image gives $$F=kq^2/4z^2$$, an inverse-square attraction. Energy conservation and the integral $$\int_0^d\sqrt{z/(d-z)}\,dz=\pi d/2$$ give $$t=\sqrt{\dfrac{\pi^2md^3}{2kq^2}}$$.
3. $$\sigma=-\dfrac{p}{2\pi d^3}$$. Only the normal component, $$p\cos60^\circ=p/2$$, contributes at the nearest point; a dipole normal to the plane gives $$-p/\pi d^3$$ there.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
