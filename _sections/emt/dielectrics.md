---
title: "Dielectrics"
layout: course-section
---

## Induced dipoles

A neutral atom has zero dipole moment. In an external field $$\vec E$$, the nucleus and the electron cloud are pulled apart by a distance $$d$$, and the atom acquires a dipole moment $$p=qd$$.

A crude model: treat the electron cloud as a uniformly charged sphere of radius $$a$$. Inside it the field is $$kqr/a^3$$. The nucleus settles where the cloud's pull balances the external push:

$$
q\left(\frac{kq\,d}{a^3}\right)=qE\;\Rightarrow\;p=qd=4\pi\epsilon_0a^3E=3\epsilon_0vE ,
$$

where $$v=\tfrac43\pi a^3$$ is the volume of the atom. In general $$\vec p=\alpha\vec E$$, and $$\alpha$$ is the **polarizability**.

## Polarization

The polarization $$\vec P$$ is the dipole moment per unit volume: a volume $$d^3r$$ at $$\vec r$$ carries $$d\vec p=\vec P\,d^3r$$. In a **linear dielectric**, $$\vec P\propto\vec E$$:

$$
\vec P=\chi_e\epsilon_0\vec E,
$$

and the electric susceptibility $$\chi_e$$ is dimensionless.

<img src="{{ '/assets/images/emt/dielectric-polarization.svg' | relative_url }}" alt="Left: an atom with the electron cloud centred on the nucleus. Right: in an electric field the cloud shifts opposite to the field, making an induced dipole.">

*An atom in an electric field: the electron cloud is displaced against the field and the atom acquires a dipole moment.*

## Bound charges

The potential of a polarized object is a sum of dipole potentials:

$$
V=\frac1{4\pi\epsilon_0}\int_{\mathcal V}\frac{\vec P(\vec r')\cdot(\vec r-\vec r')}{\vert \vec r-\vec r'\vert ^3}\,d^3r'=k\int_{\mathcal V}\vec P(\vec r')\cdot\vec\nabla'\!\left(\frac1{\vert \vec r-\vec r'\vert }\right)d^3r' .
$$

Integrate by parts, $$\int f\,dg=[fg]-\int g\,df$$ (the vector version uses the divergence theorem):

$$
V=k\oint_{\partial\mathcal V}\frac{\vec P\cdot\hat n}{\vert \vec r-\vec r'\vert }\,da'-k\int_{\mathcal V}\frac{\vec\nabla'\cdot\vec P}{\vert \vec r-\vec r'\vert }\,d^3r'
=k\oint\frac{\sigma_b\,da'}{\vert \vec r-\vec r'\vert }+k\int\frac{\rho_b\,d^3r'}{\vert \vec r-\vec r'\vert },
$$

with the **bound** (induced) charge densities

$$
\boxed{\sigma_b=\vec P\cdot\hat n,\qquad \rho_b=-\vec\nabla\cdot\vec P}.
$$

A polarized object behaves exactly like these two charge distributions. The surface charge is positive where $$\vec P$$ points out of the surface and negative where it points in.

**Example: uniformly polarized cylinder.** With $$\vec P=P_0\hat x$$ along the axis, $$\rho_b=0$$. The end faces carry $$\sigma_b=\pm P_0$$, and the curved surface carries none, since $$\vec P\perp\hat n$$ there.

**Example: uniformly polarized sphere** with $$\vec P=P_0\hat z$$: $$\rho_b=0$$ and $$\sigma_b=P_0\cos\theta$$.

**Example: radially polarized shell.** $$\vec P=P_0\hat r$$ for $$R<r<2R$$:

$$
\rho_b=-\frac1{r^2}\frac{d}{dr}\left(r^2P_0\right)=-\frac{2P_0}{r},\qquad \sigma_b=\begin{cases}-P_0,&r=R\\+P_0,&r=2R.\end{cases}
$$

The total bound charge is zero, as it must be.

## Gauss's law in a dielectric: the displacement field

Split the total charge into the part we control (free) and the part the material produces (bound):

$$
\rho=\rho_f+\rho_b,\qquad \rho_b=-\vec\nabla\cdot\vec P .
$$

Then $$\epsilon_0\vec\nabla\cdot\vec E=\rho_f-\vec\nabla\cdot\vec P$$. Define the **displacement field**

$$
\vec D=\epsilon_0\vec E+\vec P\qquad\Rightarrow\qquad \boxed{\vec\nabla\cdot\vec D=\rho_f},\qquad \oint\vec D\cdot d\vec a=q_{f,\text{enc}} .
$$

**Linear, isotropic dielectrics.**

$$
\vec D=\epsilon_0(1+\chi_e)\vec E=\epsilon_0\epsilon_r\vec E=\epsilon\vec E,\qquad \vec P=\frac{\chi_e}{1+\chi_e}\vec D=\frac{\epsilon_r-1}{\epsilon_r}\vec D .
$$

Here $$\epsilon_r=1+\chi_e$$ is the relative permittivity (dielectric constant $$K$$), and $$\epsilon$$ is the permittivity of the medium.

**$$\vec D$$ is not "the field of the free charges".** $$\vec\nabla\times\vec E=0$$, but $$\vec\nabla\times\vec D=\vec\nabla\times\vec P$$, which need not vanish. So $$\vec D$$ is not generally conservative, and by Helmholtz's theorem its divergence alone does not determine it:

$$
\vec D(\vec r)=\frac{1}{4\pi}\int\frac{\rho_f(\vec r')(\vec r-\vec r')}{\vert \vec r-\vec r'\vert ^3}d^3r'+\frac1{4\pi}\vec\nabla\times\int\frac{\vec\nabla'\times\vec P}{\vert \vec r-\vec r'\vert }d^3r' .
$$

Use $$\oint\vec D\cdot d\vec a=q_f$$ only when there is enough symmetry, as with Gauss's law for $$\vec E$$.

**Example: charge inside a dielectric shell.** A point charge $$+Q$$ sits at the centre of a thick shell ($$R_1<r<R_2$$) of dielectric constant $$K$$. The free charge alone fixes $$\vec D=\dfrac{Q}{4\pi r^2}\hat r$$ everywhere. Then

$$
\vec E=\begin{cases}\dfrac{Q}{4\pi\epsilon_0r^2}\hat r,&r<R_1\\[8pt]\dfrac{Q}{4\pi\epsilon_0Kr^2}\hat r,&R_1<r<R_2\\[8pt]\dfrac{Q}{4\pi\epsilon_0r^2}\hat r,&r>R_2,\end{cases}
\qquad \vec P=\frac{K-1}{K}\frac{Q}{4\pi r^2}\hat r\ \ (R_1<r<R_2).
$$

The bound surface charges are $$\sigma_b(R_1)=-\dfrac{K-1}{K}\dfrac{Q}{4\pi R_1^2}$$ and $$\sigma_b(R_2)=+\dfrac{K-1}{K}\dfrac{Q}{4\pi R_2^2}$$. The inner one partially screens $$Q$$.

## The uniformly polarized sphere

**Problem.** Find the field everywhere for a sphere of radius $$a$$ with uniform $$\vec P=P\hat z$$.

The only source is $$\sigma_b=P\cos\theta=P\,P_1(\cos\theta)$$, which has azimuthal symmetry. So

$$
V(r,\theta)=\begin{cases}\displaystyle\sum_l\frac{B_l}{r^{l+1}}P_l(\cos\theta),&r>a\\[10pt]\displaystyle\sum_lA_lr^lP_l(\cos\theta),&r<a.\end{cases}
$$

Two boundary conditions at $$r=a$$:

- *Continuity of $$V$$:* $$B_l=A_la^{2l+1}$$.
- *Jump in $$E_r$$* (from a pillbox): $$E_r(a^+)-E_r(a^-)=\sigma/\epsilon_0$$, so $$\displaystyle\sum_l\left[\frac{(l+1)B_l}{a^{l+2}}+lA_la^{l-1}\right]P_l=\frac P{\epsilon_0}P_1$$.

Only $$l=1$$ survives: $$\dfrac{2B_1}{a^3}+A_1=\dfrac P{\epsilon_0}$$ with $$B_1=A_1a^3$$, so $$A_1=\dfrac{P}{3\epsilon_0}$$:

$$
V=\begin{cases}\dfrac{P}{3\epsilon_0}\dfrac{a^3}{r^2}\cos\theta,&r>a\ \text{(a pure dipole, }\ p=\tfrac43\pi a^3P\text{)}\\[10pt]\dfrac{P}{3\epsilon_0}r\cos\theta=\dfrac{P}{3\epsilon_0}z,&r<a,\end{cases}
\qquad
\boxed{\vec E_\text{inside}=-\frac{\vec P}{3\epsilon_0}}\ \text{(uniform)}.
$$

The same calculation shows that any sphere with surface charge $$\sigma_0\cos\theta$$ has the uniform interior field $$-\dfrac{\sigma_0}{3\epsilon_0}\hat z$$.

## Boundary conditions

At an interface between media 1 and 2, with $$\hat n$$ pointing from 1 into 2:

- **Normal components** (pillbox, $$\oint\vec D\cdot d\vec a=q_f$$):
  $$
  (\vec D_2-\vec D_1)\cdot\hat n=\sigma_f,\qquad (E_2)_\perp-(E_1)_\perp=\frac{\sigma}{\epsilon_0}\ \ (\sigma\text{ total}).
  $$
- **Tangential components** (thin rectangular loop, $$\oint\vec E\cdot d\vec l=0$$):
  $$
  (E_2)_\parallel=(E_1)_\parallel .
  $$

**Refraction of field lines.** With no free surface charge, $$\epsilon_1E_1\cos\theta_1=\epsilon_2E_2\cos\theta_2$$ and $$E_1\sin\theta_1=E_2\sin\theta_2$$, where the angles are measured from the normal. Dividing,

$$
\frac{\tan\theta_1}{\epsilon_1}=\frac{\tan\theta_2}{\epsilon_2}.
$$

Equivalently, $$\epsilon_1\tan\theta_1'=\epsilon_2\tan\theta_2'$$ if the angles are measured from the *surface*. Read exam options carefully: they differ in exactly this convention.

**Example (GATE).** The plane $$z=0$$ separates $$\epsilon_1=2\epsilon_0$$ ($$z>0$$) from $$\epsilon_2=5\epsilon_0$$ ($$z<0$$). In region 1, $$\vec E_1=2\hat i-3\hat j+5\hat k$$. Find $$\vec D_2$$.

The normal component of $$\vec D$$ is continuous: $$D_{2z}=\epsilon_1E_{1z}=10\epsilon_0$$. The tangential component of $$\vec E$$ is continuous, so $$\vec D_{2\parallel}=\epsilon_2(2\hat i-3\hat j)=\epsilon_0(10\hat i-15\hat j)$$. Hence

$$
\vec D_2=\epsilon_0\left(10\hat i-15\hat j+10\hat k\right).
$$

If a free surface charge $$\sigma_f$$ were present, $$D_{2z}=10\epsilon_0-\sigma_f$$ instead.

**Example (GATE).** A spherical boundary separates $$\epsilon_1$$ (inside) from $$\epsilon_2$$ (outside). At $$P(r,\pi/4)$$ in the $$xy$$-plane, $$\vec E_1=7\hat r-3\hat\phi$$. If $$\vec E_2$$ at $$P$$ is parallel to the x-axis, find $$\epsilon_2/\epsilon_1$$.

At $$\phi=\pi/4$$, a vector along $$\hat x$$ has equal $$\hat r$$ and $$-\hat\phi$$ parts: $$(E_2)_\perp=(E_2)_\parallel=E_2/\sqrt2$$. Then

- tangential: $$E_2/\sqrt2=3$$
- normal: $$\epsilon_2E_2/\sqrt2=7\epsilon_1$$

so $$\epsilon_2/\epsilon_1=7/3$$.

## Dielectrics in capacitors

Filling a capacitor completely with a dielectric multiplies its capacitance by the dielectric constant: $$C_\text{med}=KC_\text{vac}$$. For partial fillings, cut the capacitor into pieces that are each completely filled, then combine them.

**Slabs in series** (thicknesses $$t_i$$, constants $$K_i$$, the rest air):

$$
C=\frac{A\epsilon_0}{\dfrac{t_1}{K_1}+\dfrac{t_2}{K_2}+\cdots+\left(d-\sum t_i\right)}.
$$

**Side by side** (each fills half the area): parallel,

$$
C=\frac{K_1+K_2}{2}\cdot\frac{A\epsilon_0}{d}.
$$

**Stacked** (each fills half the gap): series,

$$
C=\frac{2K_1K_2}{K_1+K_2}\cdot\frac{A\epsilon_0}{d}.
$$

**Four quadrants.** $$K_1$$ and $$K_2$$ lie one after the other between the plates in the top half, and $$K_3$$ and $$K_4$$ likewise in the bottom half. Each half is a series pair, and the two halves are in parallel:

$$
C=\left(\frac{K_1K_2}{K_1+K_2}+\frac{K_3K_4}{K_3+K_4}\right)\frac{A\epsilon_0}{d}.
$$

Grouping $$K_1$$ with $$K_3$$ in parallel first is *wrong*: the interface between columns is not an equipotential.

**Example (JAM): bound charge at an interface.** Two layers, $$K_1=2$$ and $$K_2=4$$, each 5 cm thick, fill a capacitor across 100 V. With no free charge at the interface, $$K_1E_1=K_2E_2$$, and $$E_1\tfrac d2+E_2\tfrac d2=V_0$$:

$$
E_1=\frac{K_2}{K_1+K_2}\frac{2V_0}{d},\qquad E_2=\frac{K_1}{K_1+K_2}\frac{2V_0}{d}.
$$

At the interface the two bound surface charges are $$+P_1$$ (top of layer 1) and $$-P_2$$ (bottom of layer 2):

$$
\sigma_b=P_1-P_2=\epsilon_0(K_1-1)E_1-\epsilon_0(K_2-1)E_2=\frac{2\epsilon_0V_0}{d}\,\frac{K_1-K_2}{K_1+K_2}=-\frac{2000}{3}\epsilon_0\ \text{C/m}^2 .
$$

## Force on a dielectric

A slab of dielectric constant $$K$$ is pushed a distance $$x$$ into a parallel-plate capacitor with plates $$a\times b$$ and gap $$d$$. The filled and empty parts are in parallel:

$$
C(x)=K\frac{a x\epsilon_0}{d}+\frac{a(b-x)\epsilon_0}{d}=C_0\left[(K-1)\frac xb+1\right],\qquad \frac{dC}{dx}=\frac{(K-1)C_0}{b}.
$$

**Isolated capacitor (charge $$Q$$ fixed).** Move the slab quasi-statically by $$dx$$, so $$dW_\text{ext}+dW_\text{ele}=0$$ and $$F_\text{ext}=dU/dx$$ with $$U=Q^2/2C$$:

$$
F_\text{ele}=\frac{Q^2}{2C^2}\frac{dC}{dx}=\frac{Q^2}{2C^2}\frac{(K-1)C_0}{b}.
$$

The slab is pulled in, and the force depends on $$x$$, decreasing as more of the slab goes in.

**Connected to a battery ($$V$$ fixed).** Now the battery also does work, $$dW_\text{bat}=V\,dq$$, while $$dU=\tfrac12V\,dq$$:

$$
F_\text{ele}=\frac{V^2}{2}\frac{dC}{dx}=\frac{V^2}{2}\frac{(K-1)C_0}{b}\qquad\text{(constant)}.
$$

<div class="eq-demo" data-demo="dielectric-refraction"></div>

{% include find-page.html slug="demo-dielectric-refraction" %}
*What you are seeing:* Field-line refraction at a dielectric boundary, with adjustable $$\epsilon_1/\epsilon_2$$.

*How it works:* the model and the equations behind it are explained on the page [Demo: refraction of field lines at a dielectric boundary]({{ found_page.url | relative_url }}).

## Going deeper

- The local field acting on a molecule differs from the macroscopic $$\vec E$$. This leads to the Clausius–Mossotti relation $$\alpha=\dfrac{3\epsilon_0}{N}\dfrac{\epsilon_r-1}{\epsilon_r+2}$$ (Griffiths §4.4.1, Jackson §4.5).
- In anisotropic crystals $$\chi_e$$ is a tensor and $$\vec D$$ need not be parallel to $$\vec E$$. This is the origin of birefringence.

## Exercises

1. *(NET)* A field line crosses from a dielectric $$\epsilon_1$$ into $$\epsilon_2$$. How are its angles $$\theta_1$$, $$\theta_2$$ related?
2. A sphere carries surface charge $$\sigma=\sigma_0\cos\theta$$. Find the field inside.
3. What is the field at the centre of a uniformly polarized sphere?

<details markdown="1">
<summary>Answers</summary>

1. With the angles measured from the normal, $$\tan\theta_1/\epsilon_1=\tan\theta_2/\epsilon_2$$; measured from the interface, $$\epsilon_1\tan\theta_1=\epsilon_2\tan\theta_2$$. Check which convention the figure uses.
2. $$\vec E=-\dfrac{\sigma_0}{3\epsilon_0}\hat z$$, uniform.
3. $$-\vec P/3\epsilon_0$$. This is the previous exercise with $$\sigma_b=\vec P\cdot\hat n=P\cos\theta$$.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
