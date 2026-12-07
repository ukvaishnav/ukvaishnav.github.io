---
title: "Vector calculus and the Dirac delta"
layout: course-section
---

Electrodynamics is written in the language of vector fields. This section collects the tools used again and again in the rest of the course: divergence, the divergence theorem, Taylor expansion in three variables, the Helmholtz theorem and the Dirac delta function.

## Divergence

For a vector field $$\vec E(x,y,z)$$ the divergence is the scalar

$$
\vec\nabla\cdot\vec E=\frac{\partial E_x}{\partial x}+\frac{\partial E_y}{\partial y}+\frac{\partial E_z}{\partial z}.
$$

Picture it as a measure of how much the field spreads out from a point. Lines diverging from a point (a source) give $$\vec\nabla\cdot\vec E>0$$, lines converging (a sink) give $$\vec\nabla\cdot\vec E<0$$, and a uniform field gives $$\vec\nabla\cdot\vec E=0$$. **The divergence is non-zero only where the source of the field is present.** Magnetic field lines form closed loops and have no source point, so $$\vec\nabla\cdot\vec B=0$$.

In spherical polar coordinates, with $$\vec E=E_r\hat r+E_\theta\hat\theta+E_\phi\hat\phi$$,

$$
\vec\nabla\cdot\vec E=\frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2E_r\right)+\frac{1}{r\sin\theta}\frac{\partial}{\partial\theta}\left(\sin\theta\,E_\theta\right)+\frac{1}{r\sin\theta}\frac{\partial E_\phi}{\partial\phi}.
$$

**Example.** For $$\vec E=2x\,\hat i+(y-2)\,\hat j+z^3\,\hat k$$, $$\vec\nabla\cdot\vec E=2+1+3z^2=3(1+z^2)>0$$ everywhere.

**Example: point charge.** Take $$\vec E=kq\,\vec r/r^3$$ with $$r^2=x^2+y^2+z^2$$. Then

$$
\frac{\partial E_x}{\partial x}=\frac{kq}{r^3}\left[1-\frac{3x^2}{r^2}\right]=\frac{kq}{r^5}\left(r^2-3x^2\right),
$$

and similarly for $$y$$ and $$z$$. Adding,

$$
\vec\nabla\cdot\vec E=\frac{kq}{r^5}\left(3r^2-3(x^2+y^2+z^2)\right)=0\qquad\text{everywhere except } r=0.
$$

The divergence vanishes everywhere except at the one point where the charge sits, which is exactly where the calculation breaks down. The Dirac delta (below) is the tool that handles that point.

<img src="{{ '/assets/images/emt/vector-calculus-fields.svg' | relative_url }}" alt="Three panels: arrows radiating from a point (positive divergence), arrows circulating around a point (non-zero curl), and a family of level curves with arrows along the gradient, perpendicular to them.">

*Three pictures to keep in mind: a source (divergence), a swirl (curl) and the gradient of a scalar function, which crosses the level curves at right angles.*

## The divergence theorem

For a volume $$\mathcal V$$ bounded by a closed surface $$\Sigma$$,

$$
\int_{\mathcal V}\left(\vec\nabla\cdot\vec E\right)d^3r=\oint_{\Sigma}\vec E\cdot d\vec a .
$$

The total "outflow" from inside the volume equals the flux through its boundary.

## Taylor expansion in three variables

In one variable, about $$x_0$$:

$$
f(x)=f(x_0)+\left.\frac{df}{dx}\right\vert _{x_0}\frac{(x-x_0)}{1!}+\left.\frac{d^2f}{dx^2}\right\vert _{x_0}\frac{(x-x_0)^2}{2!}+\cdots
$$

In three variables, about $$\vec r_0=(x_0,y_0,z_0)$$, the first-order terms combine into a dot product with the gradient:

$$
\psi(\vec r)=\psi(\vec r_0)+\left.\frac{\partial\psi}{\partial x}\right\vert _{\vec r_0}(x-x_0)+\left.\frac{\partial\psi}{\partial y}\right\vert _{\vec r_0}(y-y_0)+\left.\frac{\partial\psi}{\partial z}\right\vert _{\vec r_0}(z-z_0)+\cdots
=\psi(\vec r_0)+(\vec r-\vec r_0)\cdot\vec\nabla\psi\big\vert _{\vec r_0}+\cdots
$$

We will use this for the force on a dipole (the section on [dipoles and the multipole expansion]({{ '/teaching/emt/multipoles/' | relative_url }})) and for the multipole expansion.

A gradient worth remembering:

$$
\vec\nabla\left(\frac{1}{\vert \vec r-\vec r_0\vert }\right)=-\frac{\vec r-\vec r_0}{\vert \vec r-\vec r_0\vert ^3}.
$$

*Proof:* $$\dfrac{\partial}{\partial x}\left[(x-x_0)^2+(y-y_0)^2+(z-z_0)^2\right]^{-1/2}=-\dfrac{x-x_0}{\vert \vec r-\vec r_0\vert ^3}$$, and likewise for $$y$$ and $$z$$.

## The Dirac delta function

The delta function is not an ordinary function. It is defined by

$$
\delta(x-x_0)=\begin{cases}0, & x\neq x_0\\ \infty, & x=x_0\end{cases}
\qquad\text{and}\qquad
\int_{-\infty}^{\infty}\delta(x-x_0)\,dx=1 .
$$

It is best understood as the limit of an ever-sharper peak of unit area. Two common choices:

$$
\delta(x-x_0)=\lim_{\sigma\to0}\frac{1}{\sqrt{2\pi\sigma^2}}\,e^{-(x-x_0)^2/2\sigma^2},
\qquad
\delta(x)=\lim_{a\to0}\operatorname{rect}_a(x),\quad
\operatorname{rect}_a(x)=\begin{cases}\dfrac{1}{2a}, & x\in(-a,a)\\[4pt] 0, & \text{otherwise.}\end{cases}
$$

### Properties

1. $$f(x)\,\delta(x-x_0)=f(x_0)\,\delta(x-x_0)$$
2. $$\displaystyle\int_{-\infty}^{\infty}f(x)\,\delta(x-x_0)\,dx=f(x_0)$$
3. $$\displaystyle\delta\big(f(x)\big)=\sum_{i}\frac{1}{\vert f'(x_i)\vert }\,\delta(x-x_i)$$, where the $$x_i$$ are the roots, $$f(x_i)=0$$.

*Proof of 3.* Near a root, a small interval $$\Delta f$$ around $$f=0$$ corresponds to $$\Delta x=\Delta f/\vert f'(x_i)\vert $$. Using the rectangle representation, $$\delta(f)$$ has height $$1/(2\Delta f)$$ on that interval, while $$\delta(x-x_i)$$ has height $$1/(2\Delta x)$$. So

$$
\delta(f)=\frac{1}{2\Delta f}=\frac{1}{\vert f'(x_i)\vert }\cdot\frac{1}{2\Delta x}\;\longrightarrow\;\frac{1}{\vert f'(x_i)\vert }\,\delta(x-x_i).
$$

Adding the contribution of every root gives property 3.

**Example.** $$\delta(\cos\theta)$$. The roots are $$\theta_n=(2n+1)\pi/2$$, where $$\lvert\tfrac{d}{d\theta}\cos\theta\rvert=\lvert\sin\theta_n\rvert=1$$. So $$\delta(\cos\theta)=\sum_n\delta\!\left(\theta-(2n+1)\tfrac{\pi}{2}\right)$$.

**Example.** Evaluate $$\displaystyle\int_{-\pi}^{\pi}\left(2+3\cos^2\theta\right)\delta\!\left(\sin\theta-\tfrac12\right)d\theta$$.

The roots in $$(-\pi,\pi)$$ are $$\theta=\pi/6$$ and $$5\pi/6$$, where $$\vert \cos\theta\vert =\sqrt3/2$$. Hence

$$
\delta\!\left(\sin\theta-\tfrac12\right)=\frac{2}{\sqrt3}\left[\delta\!\left(\theta-\tfrac{\pi}{6}\right)+\delta\!\left(\theta-\tfrac{5\pi}{6}\right)\right],
$$

and the integral is $$\dfrac{2}{\sqrt3}\left[2\left(2+3\cdot\tfrac34\right)\right]=\dfrac{17}{\sqrt3}$$.

**Example.** Evaluate $$\displaystyle\int_{-\infty}^{\infty}\left(x^3-3x^2+5x\right)\delta\!\left(2x^2-3x+1\right)dx$$.

The roots of $$2x^2-3x+1$$ are $$x=\tfrac12$$ and $$x=1$$. The derivative $$4x-3$$ equals $$-1$$ and $$+1$$ there, so both weights are 1:

$$
\int(\cdots)=f\!\left(\tfrac12\right)+f(1)=\left(\tfrac18-\tfrac34+\tfrac52\right)+(1-3+5)=\tfrac{15}{8}+3=\tfrac{39}{8}.
$$

### The three-dimensional delta function

$$
\delta^3(\vec r)=\delta(x)\,\delta(y)\,\delta(z),\qquad
\int_{\mathcal V}\delta^3(\vec r)\,d^3r=\begin{cases}1, & \text{if }\mathcal V\text{ contains the origin}\\ 0, & \text{otherwise.}\end{cases}
$$

### Charge density of a point charge

Average the charge over a small volume $$\Delta V$$: the average density is $$q/\Delta V$$ if $$\Delta V$$ contains the charge and zero otherwise. Taking $$\Delta V\to0$$ gives exactly the 3D delta function:

$$
\rho(\vec r)=q\,\delta^3(\vec r).
$$

The same idea writes any surface or line charge as a volume density:

| Distribution | Volume charge density |
|---|---|
| Sheet $$\sigma$$ on the plane $$z=0$$ | $$\rho=\sigma\,\delta(z)$$ |
| Cylindrical surface $$\sigma$$, radius $$a$$ | $$\rho=\sigma\,\delta(s-a)$$ |
| Ring $$(Q,R)$$ in the plane $$z=0$$, spherical coordinates | $$\rho=\dfrac{Q}{2\pi R^2}\,\delta(r-R)\,\delta\!\left(\theta-\tfrac{\pi}{2}\right)$$ |
| The same ring, cylindrical coordinates | $$\rho=\dfrac{Q}{2\pi R}\,\delta(s-R)\,\delta(z)$$ |

Each entry follows from charge divided by volume element. For the ring in spherical coordinates, the charge in an element is $$\lambda R\,d\phi$$ with $$\lambda=Q/2\pi R$$, and the volume element is $$r^2\sin\theta\,dr\,d\theta\,d\phi$$. The leftover factors $$1/dr$$ and $$1/d\theta$$ become $$\delta(r-R)$$ and $$\delta(\theta-\pi/2)$$.

### Divergence of $$\hat r/r^2$$

Gauss's law for a point charge (the section on [flux and Gauss's law]({{ '/teaching/emt/gauss/' | relative_url }})) gives $$\vec\nabla\cdot\vec E=\rho/\epsilon_0=q\,\delta^3(\vec r)/\epsilon_0$$, while $$\vec E=\dfrac{q}{4\pi\epsilon_0}\dfrac{\hat r}{r^2}$$. Comparing the two sides,

$$
\vec\nabla\cdot\left(\frac{\hat r}{r^2}\right)=4\pi\,\delta^3(\vec r).
$$

This is the precise statement of "zero everywhere except at the origin".

## The Helmholtz theorem

A vector field that vanishes fast enough at infinity is completely fixed by its divergence and its curl:

$$
\vec F(\vec r)=-\frac{1}{4\pi}\vec\nabla\int\frac{\vec\nabla'\cdot\vec F(\vec r')}{\vert \vec r-\vec r'\vert }\,d^3r'+\frac{1}{4\pi}\vec\nabla\times\int\frac{\vec\nabla'\times\vec F(\vec r')}{\vert \vec r-\vec r'\vert }\,d^3r'.
$$

For the electrostatic field, $$\vec\nabla\cdot\vec E=\rho/\epsilon_0$$ and $$\vec\nabla\times\vec E=0$$, so only the first term survives:

$$
\vec E=-\vec\nabla V,\qquad V(\vec r)=\frac{1}{4\pi\epsilon_0}\int\frac{\rho(\vec r')}{\vert \vec r-\vec r'\vert }\,d^3r'.
$$

Maxwell's equations are statements about divergences and curls, and this theorem is why that is enough.

## Going deeper

- The delta function is properly a *distribution*: it is defined only by what it does inside an integral. The identity $$\nabla^2(1/r)=-4\pi\delta^3(\vec r)$$ is the starting point of the Green's function method (Jackson, Ch. 1).
- The Helmholtz decomposition splits any field into a curl-free (longitudinal) part and a divergence-free (transverse) part. In the Coulomb gauge (the section on [potentials and gauge transformations]({{ '/teaching/emt/gauge/' | relative_url }})) this split separates the instantaneous Coulomb field from radiation.

## Exercises

1. Evaluate $$\displaystyle\int_0^{2\pi}\cos\theta\,\delta(\cos\theta)\,d\theta$$.
2. Show that $$\vec\nabla\cdot\left(e^{-\mu r}\,\hat r/r^2\right)=-\dfrac{\mu\,e^{-\mu r}}{r^2}+4\pi\,\delta^3(\vec r)$$. (This is used for the Yukawa-type field in the section on [electric potential and conductors]({{ '/teaching/emt/potential/' | relative_url }}).)

<details markdown="1">
<summary>Answers</summary>

1. $$0$$. The roots of $$\cos\theta$$ in the range are $$\theta=\pi/2,3\pi/2$$, and the integrand's other factor, $$\cos\theta$$, vanishes at both.
2. Use $$\vec\nabla\cdot(f\vec A)=\vec A\cdot\vec\nabla f+f\,\vec\nabla\cdot\vec A$$ with $$f=e^{-\mu r}$$ and $$\vec A=\hat r/r^2$$. The first term is $$-\mu e^{-\mu r}/r^2$$. The second is $$e^{-\mu r}\,4\pi\delta^3(\vec r)=4\pi\delta^3(\vec r)$$, since $$e^{0}=1$$.

</details>
