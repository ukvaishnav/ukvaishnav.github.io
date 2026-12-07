---
title: "Separation of variables"
layout: course-section
---

When the boundaries fit a coordinate system (planes, spheres or cylinders), Laplace's equation can be solved by assuming a product form. The product splits the PDE into separate ODEs, and the boundary conditions pick out the solution.

## Cartesian coordinates in 2D

**Problem.** A long rectangular pipe, $$0<x<a$$, $$0<y<b$$, has $$V=0$$ on the sides $$x=0$$, $$x=a$$ and $$y=0$$, and $$V=V_0$$ on the top $$y=b$$. Find $$V(x,y)$$ inside.

**Ansatz.** Try $$V(x,y)=X(x)\,Y(y)$$ in $$\partial_x^2V+\partial_y^2V=0$$:

$$
\frac1X\frac{d^2X}{dx^2}+\frac1Y\frac{d^2Y}{dy^2}=0\;\Rightarrow\;\frac1X\frac{d^2X}{dx^2}=-\frac1Y\frac{d^2Y}{dy^2}=C .
$$

The first term depends only on $$x$$ and the second only on $$y$$, so each must equal the same constant.

**Choosing the sign of $$C$$.**

- $$C=+k^2$$ makes $$X$$ exponential (monotonic) and $$Y$$ oscillatory.
- $$C=-k^2$$ makes $$X$$ oscillatory and $$Y$$ exponential.

Here $$V$$ vanishes at *both* $$x=0$$ and $$x=a$$, which needs an oscillating $$X$$. So $$C=-k^2$$:

$$
X=A\sin kx+B\cos kx,\qquad Y=Ce^{ky}+De^{-ky}.
$$

**Three homogeneous conditions.**

- $$V(0,y)=0\Rightarrow B=0$$.
- $$V(a,y)=0\Rightarrow\sin ka=0\Rightarrow k=n\pi/a$$, $$n=1,2,3,\dots$$
- $$V(x,0)=0\Rightarrow C=-D$$, so $$Y\propto\sinh ky$$.

Superposing all allowed $$n$$,

$$
V(x,y)=\sum_{n=1}^{\infty}A_n\sin\!\left(\frac{n\pi x}{a}\right)\sinh\!\left(\frac{n\pi y}{a}\right).
$$

**The fourth condition** fixes the coefficients:

$$
V_0=\sum_nA_n\sin\!\left(\frac{n\pi x}{a}\right)\sinh\!\left(\frac{n\pi b}{a}\right).
$$

Use **orthogonality**:

$$
\int_0^a\sin\!\left(\frac{m\pi x}{a}\right)\sin\!\left(\frac{n\pi x}{a}\right)dx=\frac a2\,\delta_{mn},
\qquad \delta_{mn}=\begin{cases}1,&m=n\\0,&m\neq n.\end{cases}
$$

*Proof:* $$2\sin\alpha\sin\beta=\cos(\alpha-\beta)-\cos(\alpha+\beta)$$. The integral of each cosine over $$(0,a)$$ gives $$\sin((m\mp n)\pi)/(m\mp n)\pi$$. This vanishes for $$m\neq n$$ and tends to 1 when $$m=n$$.

Multiply both sides by $$\sin(m\pi x/a)$$ and integrate over $$(0,a)$$:

$$
\frac{V_0a}{m\pi}\left(1-\cos m\pi\right)=A_m\sinh\!\left(\frac{m\pi b}{a}\right)\frac a2 .
$$

Since $$1-\cos m\pi=1-(-1)^m$$ is 2 for odd $$m$$ and 0 for even $$m$$:

$$
\boxed{V(x,y)=\sum_{n\ \text{odd}}\frac{4V_0}{n\pi}\,\frac{\sin(n\pi x/a)\,\sinh(n\pi y/a)}{\sinh(n\pi b/a)}}
$$

<div class="eq-demo" data-demo="box-fourier"></div>

{% include find-page.html slug="demo-box-fourier" %}
*What you are seeing:* Rectangular box: partial sums of the Fourier series, with equipotentials. Watch Gibbs ringing at the corners as terms are added.

*How it works:* the model and the equations behind it are explained on the page [Demo: Laplace's equation in a box]({{ found_page.url | relative_url }}).

## Cartesian coordinates in 3D

With $$V=X(x)Y(y)Z(z)$$,

$$
\frac1X\frac{d^2X}{dx^2}+\frac1Y\frac{d^2Y}{dy^2}+\frac1Z\frac{d^2Z}{dz^2}=0,
$$

which is a function of $$x$$ plus a function of $$y$$ plus a function of $$z$$. Each is separately constant.

**Problem.** A rectangular box $$a\times b\times c$$ is made of six conducting faces, insulated from each other. The face $$y=b$$ is at $$V_0$$, and the other five are grounded. Find $$V$$ inside.

Zero potential on both $$x$$-faces and both $$z$$-faces forces oscillating $$X$$ and $$Z$$:

$$
X=\sin\frac{n_1\pi x}{a},\qquad Z=\sin\frac{n_2\pi z}{c},\qquad \frac1Y\frac{d^2Y}{dy^2}=k_1^2+k_2^2\equiv k^2 ,
$$

and $$V(y=0)=0$$ makes $$Y\propto\sinh ky$$, with $$k=\pi\sqrt{n_1^2/a^2+n_2^2/c^2}$$. Applying the sixth condition with double orthogonality,

$$
V(x,y,z)=\sum_{n_1,n_2\ \text{odd}}\frac{16V_0}{n_1n_2\pi^2}\,
\frac{\sin\frac{n_1\pi x}{a}\,\sin\frac{n_2\pi z}{c}\,\sinh\!\left(\pi y\sqrt{\frac{n_1^2}{a^2}+\frac{n_2^2}{c^2}}\right)}{\sinh\!\left(\pi b\sqrt{\frac{n_1^2}{a^2}+\frac{n_2^2}{c^2}}\right)} .
$$

## Spherical coordinates (azimuthal symmetry)

Write $$V=R(r)\,\Theta(\theta)\,\Phi(\phi)$$. If the problem has **azimuthal symmetry**, $$V$$ is independent of $$\phi$$ and $$\Phi$$ is constant. Then

$$
\underbrace{\frac1R\frac{d}{dr}\!\left(r^2\frac{dR}{dr}\right)}_{\text{function of }r}+\underbrace{\frac{1}{\Theta\sin\theta}\frac{d}{d\theta}\!\left(\sin\theta\frac{d\Theta}{d\theta}\right)}_{\text{function of }\theta}=0 .
$$

**Radial part.** Both $$r^l$$ and $$r^{-(l+1)}$$ give $$\frac1R\frac{d}{dr}(r^2R')=l(l+1)$$, so

$$
R(r)=A_lr^l+\frac{B_l}{r^{l+1}}.
$$

**Angular part.** With $$x=\cos\theta$$, $$d/dx=-\frac{1}{\sin\theta}\,d/d\theta$$, the angular equation becomes **Legendre's equation**:

$$
\frac{d}{dx}\!\left[(1-x^2)\frac{dP_l}{dx}\right]+l(l+1)P_l=0,\qquad l=0,1,2,\dots
$$

**General solution with azimuthal symmetry:**

$$
\boxed{V(r,\theta)=\sum_{l=0}^{\infty}\left(A_lr^l+\frac{B_l}{r^{l+1}}\right)P_l(\cos\theta)}
$$

The constants $$A_l$$ and $$B_l$$ are fixed by the boundary conditions.

### Legendre polynomials

1. **Parity:** $$P_l(-x)=(-1)^lP_l(x)$$. Odd $$l$$ gives odd (antisymmetric) functions, and even $$l$$ gives even (symmetric) ones.
2. **Orthogonality:** $$\displaystyle\int_{-1}^{1}P_l(x)P_{l'}(x)\,dx=\frac{2}{2l+1}\delta_{ll'}$$.
3. **The first few:** $$P_0=1$$, $$P_1=x$$, $$P_2=\tfrac32x^2-\tfrac12$$, $$P_3=\tfrac52x^3-\tfrac32x$$.
4. $$P_l$$ is a polynomial of degree $$l$$.
5. **Rodrigues' formula:** $$P_l(x)=\dfrac{1}{2^l\,l!}\dfrac{d^l}{dx^l}(x^2-1)^l$$.

A useful decomposition: $$\cos^2\theta=\tfrac23P_2(\cos\theta)+\tfrac13P_0(\cos\theta)$$.

### Worked examples

**Example 1.** Concentric conducting shells: the inner ($$r=a$$) is grounded, and the outer ($$r=b$$) is at $$V_0$$. Find $$V$$ for $$a<r<b$$.

$$V(a)=0$$ for all $$\theta$$ needs $$B_l=-a^{2l+1}A_l$$ for every $$l$$ (by orthogonality), so $$V=\sum A_l\left(r^l-a^{2l+1}/r^{l+1}\right)P_l$$. At $$r=b$$ the potential is constant, so only $$l=0$$ survives:

$$
V(r)=V_0\,\frac{b}{b-a}\left(1-\frac ar\right).
$$

**Example 2.** The inner shell (radius $$R$$, conducting) is grounded, and the outer non-conducting shell (radius $$2R$$) is charged so that $$V=V_0\cos\theta$$ on it. Again $$B_l=-R^{2l+1}A_l$$. At $$r=2R$$, $$V_0P_1(\cos\theta)$$ must match, so only $$l=1$$ survives:

$$
A_1\left(2R-\frac{R^3}{4R^2}\right)=V_0\;\Rightarrow\;A_1=\frac{4V_0}{7R},\qquad
V(r,\theta)=\frac47\frac{V_0}{R}\left(r-\frac{R^3}{r^2}\right)\cos\theta .
$$

**Example 3.** $$V(a)=0$$ and $$V(b)=V_0\cos^2\theta$$. Write $$V_0\cos^2\theta=V_0\left[\tfrac23P_2+\tfrac13P_0\right]$$, so only $$l=0$$ and $$l=2$$ survive:

$$
A_0=\frac{V_0}{3}\frac{b}{b-a},\qquad A_2=\frac{2V_0}{3}\frac{b^3}{b^5-a^5},
$$

$$
V(r,\theta)=\frac{V_0}{3}\frac{b}{b-a}\left(1-\frac ar\right)+\frac{2V_0}{3}\frac{b^3}{b^5-a^5}\left(r^2-\frac{a^5}{r^3}\right)\frac{3\cos^2\theta-1}{2}.
$$

**Example 4: charge density as a boundary condition.** The inner shell ($$r=R$$) is grounded, and the inner surface of an outer conducting shell ($$r=2R$$) carries $$\sigma=\sigma_0\cos\theta$$. At a conductor surface, $$\sigma=\epsilon_0\vec E\cdot\hat n$$, with $$\hat n$$ the outward normal of the conductor, which here is $$-\hat r$$. So

$$
\sigma_0\cos\theta=-\epsilon_0E_r\big\vert _{2R}=\epsilon_0\sum_lA_l\left(l(2R)^{l-1}+(l+1)\frac{R^{2l+1}}{(2R)^{l+2}}\right)P_l(\cos\theta).
$$

Only $$l=1$$ survives: $$\sigma_0=\epsilon_0A_1\left(1+\tfrac14\right)$$, so $$A_1=\dfrac45\dfrac{\sigma_0}{\epsilon_0}$$ and

$$
V(r,\theta)=\frac45\frac{\sigma_0}{\epsilon_0}\left(r-\frac{R^3}{r^2}\right)\cos\theta .
$$

**Example 5: uniformly polarized sphere.** Solved this way in the section on [dielectrics]({{ '/teaching/emt/dielectrics/' | relative_url }}).

## Cylindrical coordinates (no $$z$$ or $$\phi$$ dependence)

If the boundaries are coaxial cylinders, $$V=V(s)$$ and

$$
\frac1s\frac{d}{ds}\!\left(s\frac{dV}{ds}\right)=0\;\Rightarrow\;V=A\ln s+B .
$$

**Example (JAM).** In a coaxial cable the inner conductor (radius $$a=2$$ mm) is at 10 V and the outer one ($$b=5$$ mm) is grounded. The spherical expansion does *not* apply, because the geometry is cylindrical. From $$V(b)=0$$ and $$V(a)=V_0$$,

$$
V(s)=V_0\,\frac{\ln(b/s)}{\ln(b/a)}\;\Rightarrow\;V(3.5\ \text{mm})=10\,\frac{\ln(5/3.5)}{\ln(5/2)}\approx3.89\ \text{V}.
$$

## Going deeper

- Without azimuthal symmetry, $$\Phi=e^{im\phi}$$ and the angular functions become spherical harmonics $$Y_{lm}(\theta,\phi)$$. In cylindrical coordinates with $$z$$-dependence, the radial functions are Bessel functions (Jackson Ch. 3).
- The sign of the separation constant is a physical choice: the oscillating direction is the one with two zero-potential walls.

## Exercises

1. A charge-free region is the shell $$a<r<b$$, and the potential does not depend on $$\phi$$. Write the most general separable solution.
2. The surface of a sphere of radius $$a$$ is held at $$V_0\cos\theta+V_2P_2(\cos\theta)$$, with no charge outside. Find $$V$$ for $$r\ge a$$ and the radial field just outside.
3. A spherical cavity of radius $$a$$ has its northern hemisphere at $$+V_0$$ and its southern at $$-V_0$$. Find the field at the centre.

<details markdown="1">
<summary>Answers</summary>

1. $$\sum_l\left(A_lr^l+B_lr^{-(l+1)}\right)P_l(\cos\theta)$$. Neither $$r=0$$ nor $$r=\infty$$ is in the region, so both kinds of term are allowed.
2. $$V=V_0\dfrac{a^2}{r^2}\cos\theta+V_2\dfrac{a^3}{r^3}P_2(\cos\theta)$$ and $$E_r(a^+)=\dfrac1a\left[2V_0\cos\theta+3V_2P_2(\cos\theta)\right]$$.
3. Only odd $$l$$ appear, and at the centre only $$l=1$$ survives, with coefficient $$\tfrac32V_0/a$$. So $$\vec E(0)=-\dfrac{3V_0}{2a}\hat z$$, pointing from the positive hemisphere to the negative one.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
