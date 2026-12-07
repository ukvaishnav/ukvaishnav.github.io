---
title: "Flux and Gauss's law"
layout: course-section
---

## Plane angle and solid angle

A plane angle is arc over radius, $$\theta=l/r$$. A point inside a closed curve sees a total angle $$2\pi$$, and a point outside sees zero.

The solid angle is its three-dimensional cousin. A patch of area $$A$$ on a sphere of radius $$R$$ subtends

$$
\Omega=\frac{A}{R^2}.
$$

For a general surface element $$d\vec A$$ at distance $$r$$,

$$
d\Omega=\frac{d\vec A\cdot\hat r}{r^2}=\frac{dA\cos\theta}{r^2},
$$

and in spherical polar coordinates $$d\Omega=\sin\theta\,d\theta\,d\phi$$. **A point inside a closed surface sees $$\Omega_\text{net}=4\pi$$. A point outside sees $$\Omega_\text{net}=0$$.**

## Electric flux

For a uniform field through a flat area,

$$
\Phi=EA\cos\theta=\vec E\cdot\vec A .
$$

Only the projected area $$A_\text{proj}=A\cos\theta$$ matters. A field parallel to the surface gives zero flux. For a non-uniform field or a curved surface, $$d\Phi=\vec E\cdot d\vec A$$.

**Example: hemisphere in a uniform field.** A closed hemisphere (curved surface plus flat base) in a uniform field has $$\Phi_\text{net}=0$$. Every line that enters also leaves. The flux through the curved surface alone equals the flux through its projection, $$E\,\pi R^2$$. If the field makes angle $$\theta$$ with the flat face, it is $$E\,\pi R^2\sin\theta$$.

**Example: flux of a point charge through a ring.** A charge $$q$$ sits on the axis of a ring, which it sees under a half-angle $$\theta$$. Find the flux through the flat disc spanning the ring.

Take an annulus of radius $$r=x\tan\psi$$ and width $$dr=x\sec^2\psi\,d\psi$$, where $$x$$ is the distance of the charge from the ring's plane. The field there is $$kq\cos^2\psi/x^2$$, at angle $$\psi$$ to the normal:

$$
d\Phi=\left(\frac{kq\cos^2\psi}{x^2}\right)(2\pi r\,dr)\cos\psi=\frac{q}{2\epsilon_0}\sin\psi\,d\psi
\;\Rightarrow\;
\Phi=\frac{q}{2\epsilon_0}\int_0^\theta\sin\psi\,d\psi=\frac{q}{2\epsilon_0}(1-\cos\theta).
$$

This is just $$q/\epsilon_0$$ times the fraction of the full solid angle the disc subtends, $$\Omega/4\pi$$.

- An infinite plane ($$\theta\to\pi/2$$) catches half of everything: $$\Phi=q/2\epsilon_0$$.
- With charges $$q_1$$ and $$q_2$$ on opposite sides of the ring, at half-angles $$\theta_1$$ and $$\theta_2$$, the net flux is $$\dfrac{q_1}{2\epsilon_0}(1-\cos\theta_1)-\dfrac{q_2}{2\epsilon_0}(1-\cos\theta_2)$$.

## Gauss's law

**The total electric flux through a closed surface equals the enclosed charge divided by $$\epsilon_0$$:**

$$
\oint_\Sigma\vec E\cdot d\vec a=\frac{q_\text{enc}}{\epsilon_0}=\frac{1}{\epsilon_0}\int_{\mathcal V}\rho\,d^3r .
$$

Applying the divergence theorem to the left side gives the differential form:

$$
\int_{\mathcal V}\vec\nabla\cdot\vec E\,d^3r=\int_{\mathcal V}\frac{\rho}{\epsilon_0}\,d^3r\quad\text{for every }\mathcal V
\;\Rightarrow\;
\boxed{\vec\nabla\cdot\vec E=\frac{\rho}{\epsilon_0}} .
$$

### Gauss's law from Coulomb's law

Gauss's law is not an extra assumption; it follows from Coulomb's law. Write the field of an arbitrary distribution,

$$
\vec E(\vec r)=\frac{1}{4\pi\epsilon_0}\int\rho(\vec r')\frac{\hat{\mathscr r}}{\mathscr r^2}\,d^3r',\qquad \vec{\mathscr r}=\vec r-\vec r' .
$$

Take its flux through $$\Sigma$$ and swap the order of integration:

$$
\oint_\Sigma\vec E\cdot d\vec a=\frac{1}{4\pi\epsilon_0}\int d^3r'\,\rho(\vec r')\oint_\Sigma\frac{d\vec a\cdot\hat{\mathscr r}}{\mathscr r^2}
=\frac{1}{4\pi\epsilon_0}\int d^3r'\,\rho(\vec r')\oint_\Sigma d\Omega .
$$

The inner integral is the total solid angle that $$\Sigma$$ subtends at $$\vec r'$$: $$4\pi$$ if $$\vec r'$$ is inside and $$0$$ if it is outside. So only enclosed charge contributes, and the flux is $$q_\text{enc}/\epsilon_0$$. The argument works only because the field falls as exactly $$1/r^2$$, which makes $$\hat{\mathscr r}\cdot d\vec a/\mathscr r^2$$ a pure solid angle.

**A question to test this.** In a hypothetical universe where the Coulomb force falls as $$1/r^3$$, what is the field near the centre of a uniformly charged spherical shell?

Draw a thin double cone through the point. The two caps it cuts on the shell carry charges $$\sigma\Omega l_L^2$$ and $$\sigma\Omega l_R^2$$. With a $$1/r^3$$ law their fields are $$k\sigma\Omega/l_L$$ and $$k\sigma\Omega/l_R$$, which no longer cancel. The nearer cap wins and pushes the point away, toward the far wall. Near the centre the field therefore points *radially inward*. In our $$1/r^2$$ universe the two caps cancel exactly, which is why the field inside a shell is zero.

## Using Gauss's law to find flux

**A charge near an infinite sheet.** A charge $$q$$ at distance $$d$$ from an infinite plane sends half its flux through it: $$\Phi=q/2\epsilon_0$$. Picture two planes at $$\pm d$$ enclosing the charge, sharing $$q/\epsilon_0$$ equally.

**Charges and cubes.** Use symmetry to complete the cube.

- *Charge at a corner.* Eight cubes around the corner enclose it, so one cube gets $$\Phi=q/8\epsilon_0$$. The three faces that meet at the charge have the field running along them, so they get zero. The other three faces share $$q/8\epsilon_0$$ equally, $$q/24\epsilon_0$$ each.
- *Charge at the centre of a face.* Two cubes enclose it, so $$\Phi_\text{cube}=q/2\epsilon_0$$.
- *Charge pushed slightly inside, along the body diagonal from the corner.* The three far faces barely notice and stay at $$\approx q/24\epsilon_0$$. The cube now encloses the charge, so $$3\phi_\text{near}+3\left(\tfrac{q}{24\epsilon_0}\right)=\tfrac{q}{\epsilon_0}$$, giving $$\phi_\text{near}\approx\dfrac{7q}{24\epsilon_0}$$.

The same trick works when a charge sits just inside a cube, very close to one face: the flux through that face is $$\approx\tfrac{q}{\epsilon_0}-\tfrac{q}{2\epsilon_0}=\tfrac{q}{2\epsilon_0}$$.

## Using Gauss's law to find the field

Gauss's law gives the field directly when we can build a surface on which

1. $$\vec E$$ is either parallel or perpendicular to the normal $$\hat n$$, and
2. $$\vert \vec E\vert $$ is constant wherever $$\vec E\parallel\hat n$$.

Then $$EA_\parallel=q_\text{enc}/\epsilon_0$$, so $$E=q_\text{enc}/(A_\parallel\epsilon_0)$$. This needs one of three symmetries.

### Planar symmetry

**Infinite uniformly charged sheet.** Use a pillbox through the sheet. Flux leaves through both faces, so $$2EA=\sigma A/\epsilon_0$$:

$$
E=\frac{\sigma}{2\epsilon_0}.
$$

**Infinite charged conducting sheet.** All the charge sits on the surface and the field inside the conductor is zero. Flux leaves through one face only:

$$
E=\frac{\sigma}{\epsilon_0}.
$$

### Cylindrical symmetry

**Infinite line charge.** A coaxial cylinder of radius $$r$$ and length $$l$$ gives $$E(2\pi rl)=\lambda l/\epsilon_0$$:

$$
E=\frac{\lambda}{2\pi\epsilon_0r}=\frac{2k\lambda}{r}.
$$

**Uniformly charged infinite cylinder** (density $$\rho$$, radius $$R$$):

$$
\vec E=\begin{cases}\dfrac{\rho}{2\epsilon_0}\,r\,\hat r, & r<R\\[8pt] \dfrac{\rho R^2}{2\epsilon_0r}\,\hat r, & r>R.\end{cases}
$$

The field grows linearly inside, peaks at the surface and falls as $$1/r$$ outside.

### Spherical symmetry

**Uniformly charged spherical shell** $$(Q,R)$$: $$\Phi=E\cdot4\pi r^2$$, so

$$
E=\begin{cases}0, & r<R\\ \dfrac{kQ}{r^2}, & r>R.\end{cases}
$$

The field jumps at the surface. The jump is $$\sigma/\epsilon_0$$, which we will meet again as a boundary condition.

**Uniformly charged solid sphere** $$(Q,R)$$, with $$\rho=Q/\tfrac43\pi R^3$$: inside, $$q_\text{enc}=Qr^3/R^3$$, so

$$
\vec E=\begin{cases}\dfrac{Q}{4\pi\epsilon_0R^3}\,\vec r=\dfrac{\rho}{3\epsilon_0}\,\vec r, & r<R\\[8pt] \dfrac{kQ}{r^2}\,\hat r, & r>R.\end{cases}
$$

<div class="eq-demo" data-demo="gauss-surfaces"></div>

{% include find-page.html slug="demo-gauss-surfaces" %}
*What you are seeing:* Gaussian surfaces: E(r) for a shell, a solid sphere and a cylinder, with a draggable radius.

*How it works:* the model and the equations behind it are explained on the page [Demo: Gaussian surfaces]({{ found_page.url | relative_url }}).

## Going deeper

- Gauss's law is one of Maxwell's equations and survives into electrodynamics unchanged. Coulomb's law does not: for moving charges it is replaced by the Liénard–Wiechert fields (the section on [retarded potentials and radiation]({{ '/teaching/emt/radiation/' | relative_url }})).
- The "$$1/r^2$$ ⇔ zero field inside a shell" link is the basis of the Cavendish-type null experiments that bound the photon mass.

## Exercises

1. *(NET Dec 2014)* A solid sphere of radius $$R$$ has $$\rho(r)=\rho_0\left(1-\dfrac{ar}{R}\right)$$. If $$E(R/2)=1.25\,E(R)$$, find $$a$$.
2. A thick shell $$a<r<b$$ carries $$\rho=k/r^2$$. Find $$E$$ in all three regions.
3. *(NET Dec 2023)* A neutral conducting shell of radius $$R$$ is centred at the origin. A charge $$Q$$ sits inside it, off-centre at $$x=a$$. Find the field outside, at $$x=b>R$$.
4. True or false: (A) the field of a dipole cannot be found using Gauss's law; (B) Gauss's law does not hold for a dipole because its field falls as $$1/r^3$$.

<details markdown="1">
<summary>Answers</summary>

1. Gauss's law gives $$E(r)=\dfrac{\rho_0}{\epsilon_0}\left(\dfrac r3-\dfrac{ar^2}{4R}\right)$$. Then $$\tfrac16-\tfrac{a}{16}=1.25\left(\tfrac13-\tfrac a4\right)$$, so $$a=1$$.
2. $$E=0$$ for $$r<a$$. For $$a<r<b$$, $$q_\text{enc}=4\pi k(r-a)$$ and $$E=\dfrac{k(r-a)}{\epsilon_0r^2}$$. For $$r>b$$, $$E=\dfrac{k(b-a)}{\epsilon_0r^2}$$.
3. $$\dfrac{Q}{4\pi\epsilon_0b^2}\hat x$$. The charge on the outer surface spreads uniformly and remembers nothing of where $$Q$$ sits inside.
4. A is true: there is no symmetry that makes Gauss's law usable. B is false: Gauss's law always holds; it just isn't useful here.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
