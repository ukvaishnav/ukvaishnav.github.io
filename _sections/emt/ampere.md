---
title: "Ampère's law"
layout: course-section
---

## Statement

For steady currents,

$$
\oint_{\partial S}\vec B\cdot d\vec l=\mu_0I_{\text{enc}},
\qquad
\nabla\times\vec B=\mu_0\vec J .
$$

$$I_{\text{enc}}$$ is the current through any surface $$S$$ bounded by the loop. Its sign follows the right-hand rule: curl the fingers along the loop, and currents along the thumb count as positive. With three wires, two up and one down through the loop, $$I_{\text{enc}}=I_1-I_2+I_3$$.

The two forms are related by Stokes' theorem, $$\int_S(\nabla\times\vec B)\cdot d\vec a=\oint_{\partial S}\vec B\cdot d\vec l$$, and $$\int_S\vec J\cdot d\vec a=I_{\text{enc}}$$.

<img src="{{ '/assets/images/emt/ampere-wire-solenoid.svg' | relative_url }}" alt="Left: circular magnetic field lines around a straight wire carrying current out of the page. Right: a solenoid with field lines running along its axis inside.">

*The field of a long straight wire circles it, and the field of a long solenoid runs along its axis, inside it.*

## From Biot–Savart to Ampère

Take the curl of the Biot–Savart field and use $$\nabla\times(\vec J\times\vec u)=\vec J(\nabla\cdot\vec u)-(\vec J\cdot\nabla)\vec u$$ with $$\vec u=(\vec r-\vec r')/\vert \vec r-\vec r'\vert ^3$$.

- The first term contains $$\nabla\cdot\vec u=4\pi\delta^3(\vec r-\vec r')$$ and gives exactly $$\mu_0\vec J(\vec r)$$.
- The second term becomes a surface integral after an integration by parts. It vanishes because $$\nabla'\cdot\vec J=0$$ for steady currents and the currents are confined.

So Ampère's law in this form holds only for **steady** currents. The section on [Maxwell's equations]({{ '/teaching/emt/maxwell/' | relative_url }}) shows what goes wrong otherwise, and how Maxwell fixed it.

## Using Ampère's law

Like Gauss's law, it gives the field only when symmetry fixes the direction of $$\vec B$$ and its magnitude along the loop.

**Long straight wire.** Outside, $$B\,2\pi s=\mu_0I$$, so $$B=\mu_0I/2\pi s$$. Inside a wire of radius $$R$$ with uniform current, $$I_{\text{enc}}=Is^2/R^2$$ and $$B=\mu_0Is/2\pi R^2$$. The field grows linearly inside and falls as $$1/s$$ outside.

**Ideal solenoid** ($$n$$ turns per unit length). The field outside is zero and the field inside is axial. A rectangular loop with one side of length $$l$$ inside gives $$Bl=\mu_0nIl$$:

$$
B=\mu_0nI\quad\text{(uniform inside)}.
$$

**Finite solenoid, on the axis.** Add up loops with $$dI=nI\,dx$$ using the loop formula of the section on [the Biot–Savart law and the vector potential]({{ '/teaching/emt/biot-savart/' | relative_url }}):

$$
B=\frac{\mu_0nI}{2}\left(\cos\theta_1+\cos\theta_2\right),
$$

where $$\theta_{1,2}$$ are the half-angles subtended by the two ends at the field point. Deep inside a long solenoid both angles go to zero and $$B\to\mu_0nI$$. At one end of a long solenoid, $$B=\mu_0nI/2$$.

**Infinite current sheet** with surface current $$\vec K$$. A rectangular loop straddling the sheet gives $$2Bl=\mu_0Kl$$:

$$
\vec B=\frac{\mu_0}{2}\,\vec K\times\hat n ,
$$

where $$\hat n$$ points from the sheet to the field point. The field is uniform on each side and reverses across the sheet. The jump, $$\mu_0K$$, is the magnetic boundary condition of the section on [magnetic dipoles and magnetic materials]({{ '/teaching/emt/magnetic-materials/' | relative_url }}).

<div class="eq-demo" data-demo="ampere-loops"></div>

{% include find-page.html slug="demo-ampere-loops" %}
*What you are seeing:* Ampère loops around a wire, a solenoid and a sheet: drag the loop and watch $$\oint\vec B\cdot d\vec l$$.

*How it works:* the model and the equations behind it are explained on the page [Demo: Ampèrian loops]({{ found_page.url | relative_url }}).

## Vector potentials from Stokes' theorem

Because $$\vec B=\nabla\times\vec A$$,

$$
\oint\vec A\cdot d\vec l=\int\vec B\cdot d\vec a=\Phi_B .
$$

$$\vec A$$ is to magnetic flux what $$\vec B$$ is to current. The same symmetry tricks then give $$\vec A$$.

**Solenoid** of radius $$a$$. By symmetry $$\vec A=A(s)\hat\phi$$:

$$
\vec A=\begin{cases}\dfrac{\mu_0nI}{2}\,s\,\hat\phi, & s<a,\\[2ex]
\dfrac{\mu_0nIa^2}{2s}\,\hat\phi, & s>a.\end{cases}
$$

Outside, $$\vec B=0$$ but $$\vec A\ne0$$. Its curl vanishes there; check that $$\nabla\times\left(\dfrac{c}{s}\hat\phi\right)=0$$ for $$s>0$$.

**Current sheet** $$\vec K=K\hat y$$ in the $$xy$$-plane. Expect $$\vec A=A(z)\hat y$$. A rectangle in the $$yz$$-plane, of length $$l$$ along $$y$$ and reaching from $$0$$ to $$z$$, encloses flux $$-\tfrac{\mu_0K}{2}lz$$ (for $$z>0$$), so

$$
\vec A=-\frac{\mu_0K}{2}\vert z\vert \,\hat y ,
$$

choosing $$A(0)=0$$. The kink at $$z=0$$ carries the jump in $$\vec B$$.

## Going deeper

- A toroid of $$N$$ turns has $$B=\mu_0NI/2\pi s$$ inside and zero outside; the "ideal solenoid" is its large-radius limit.
- $$\nabla\cdot\vec B=0$$ and $$\nabla\times\vec B=\mu_0\vec J$$ determine $$\vec B$$ uniquely if it vanishes at infinity (Helmholtz theorem, the section on [vector calculus and the Dirac delta]({{ '/teaching/emt/vector-calculus/' | relative_url }})).
- Ampère's law in a magnetic material involves only free currents when written for $$\vec H$$ (the section on [magnetic dipoles and magnetic materials]({{ '/teaching/emt/magnetic-materials/' | relative_url }})).

## Exercises

1. A cylinder of radius $$R$$ carries $$J=J_0s/R$$ along its axis. Find $$B$$ inside and outside.
2. Show that $$\vec A=-\dfrac{\mu_0I}{4\pi R^2}s^2\,\hat z$$ is a valid vector potential inside a long wire of radius $$R$$ carrying uniform current $$I$$.
3. A loop encloses no current. Does $$\vec B$$ vanish on it?
4. A sheet with $$\vec K=K_0\hat x$$ lies in the $$xy$$-plane. Find $$\vec B$$ for $$z>0$$.
5. Two parallel sheets carry opposite currents $$\pm\vec K$$. Find the field between and outside them.

<details markdown="1">
<summary>Answers</summary>

1. Inside, $$I_{\text{enc}}=\tfrac23\pi J_0s^3/R$$, so $$B=\dfrac{\mu_0J_0s^2}{3R}$$. Outside, $$B=\dfrac{\mu_0J_0R^2}{3s}$$.
2. $$B_\phi=-\partial_sA_z=\dfrac{\mu_0Is}{2\pi R^2}$$, which is the Ampère's-law result inside the wire.
3. Not necessarily. Ampère's law only says $$\oint\vec B\cdot d\vec l=0$$; a loop beside a wire has $$\vec B\ne0$$ all along it.
4. $$\vec B=\tfrac{\mu_0}{2}K_0\,\hat x\times\hat z=-\tfrac{\mu_0K_0}{2}\hat y$$.
5. $$\mu_0K$$ between the sheets and zero outside: the field of a flattened solenoid.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
