---
title: "Magnetic dipoles and magnetic materials"
layout: course-section
---

## The magnetic dipole moment

Far from a localized current distribution, expand $$\dfrac{1}{\vert \vec r-\vec r'\vert }\approx\dfrac1r+\dfrac{\vec r\cdot\vec r'}{r^3}+\dots$$ in the vector potential.

- The monopole term is $$\dfrac{\mu_0}{4\pi r}\displaystyle\int\vec J\,d^3r'$$. It vanishes for steady currents: $$\nabla\cdot(x\vec J)=J_x$$ when $$\nabla\cdot\vec J=0$$, so each component of $$\int\vec J$$ is a surface term.
- The leading term is therefore the dipole:

$$
\vec A=\frac{\mu_0}{4\pi}\frac{\vec\mu\times\hat r}{r^2},
\qquad
\vec\mu=\frac12\int\vec r'\times\vec J\,d^3r'=\frac I2\oint\vec r'\times d\vec l' .
$$

For a flat loop, $$\vec\mu=I\vec a$$, the current times the vector area (right-hand rule). For a circle, $$\mu=I\pi R^2$$.

The field of the dipole has the same shape as the electric dipole field:

$$
\vec B=\frac{\mu_0}{4\pi}\,\frac{3(\vec\mu\cdot\hat r)\hat r-\vec\mu}{r^3}.
$$

**Example.** A wire bent into two rectangles, $$a\times b$$ in the $$xy$$-plane and $$b\times c$$ in the $$yz$$-plane, sharing a side $$b$$. The moments add as vectors: $$\vec\mu=Ib(a\hat z-c\hat x)$$ (signs follow the sense of the current in each).

In a uniform field a dipole feels torque $$\vec\tau=\vec\mu\times\vec B$$ and has energy $$U=-\vec\mu\cdot\vec B$$. In a non-uniform field it feels $$\vec F=\nabla(\vec\mu\cdot\vec B)$$.

## Orbital and spin moments

A charge $$q$$ in a circular orbit has $$I=qv/2\pi r$$, so $$\mu=qvr/2$$. Its angular momentum is $$L=mvr$$, so

$$
\vec\mu=\frac{q}{2m}\vec L .
$$

The ratio $$q/2m$$ is the **gyromagnetic ratio**. It holds for any rigid body whose charge and mass are distributed alike.

**Example.** A uniformly charged disc ($$Q$$, $$M$$, $$R$$) spins at $$\omega$$. $$L=\tfrac12MR^2\omega$$, so $$\mu=\tfrac{Q}{2M}L=\tfrac14QR^2\omega$$.

For electrons, $$\vec\mu_L=-\dfrac{\mu_B}{\hbar}\vec L$$ with the Bohr magneton $$\mu_B=e\hbar/2m$$. Spin has $$\vec\mu_S=-g_s\dfrac{\mu_B}{\hbar}\vec S$$ with $$g_s\approx2$$, twice the classical value. The total is $$\vec\mu_J=-g_J\dfrac{\mu_B}{\hbar}\vec J$$, with the Landé factor

$$
g_J=1+\frac{j(j+1)+s(s+1)-l(l+1)}{2j(j+1)} .
$$

## Magnetization and bound currents

The **magnetization** $$\vec M$$ is the dipole moment per unit volume. Adding up the dipole potentials and integrating by parts,

$$
\vec A=\frac{\mu_0}{4\pi}\int\frac{\nabla'\times\vec M}{\vert \vec r-\vec r'\vert }\,d^3r'
+\frac{\mu_0}{4\pi}\oint\frac{\vec M\times\hat n'}{\vert \vec r-\vec r'\vert }\,da' .
$$

A magnetized body produces the same field as the **bound currents**

$$
\vec J_b=\nabla\times\vec M,\qquad \vec K_b=\vec M\times\hat n .
$$

Compare $$\rho_b=-\nabla\cdot\vec P$$ and $$\sigma_b=\vec P\cdot\hat n$$ for dielectrics.

Examples with uniform $$\vec M$$ (so $$\vec J_b=0$$):

- **Sphere**, $$\vec M=M\hat z$$: $$\vec K_b=M\sin\theta\,\hat\phi$$, like a spinning charged shell. The field inside is uniform, $$\vec B=\tfrac23\mu_0\vec M$$.
- **Cylinder magnetized along its axis**: no current on the flat ends, $$K_b=M$$ around the curved surface. It is a solenoid with $$nI=M$$.
- **Cylinder magnetized across its axis**, $$\vec M=M\hat x$$: $$\vec K_b=M\sin\phi\,\hat z$$ on the curved surface, running along the length.

## The H field

Split the current into free and bound parts: $$\nabla\times\vec B=\mu_0(\vec J_f+\nabla\times\vec M)$$. Define

$$
\vec H=\frac{\vec B}{\mu_0}-\vec M,\qquad
\nabla\times\vec H=\vec J_f,\qquad \oint\vec H\cdot d\vec l=I_{f,\text{enc}} .
$$

In a solenoid filled with any material, $$H=nI$$ regardless of the core.

$$\vec H$$ is not simply "the magnetic field with sources removed": $$\nabla\cdot\vec H=-\nabla\cdot\vec M$$, which need not vanish. Its field lines can begin and end at the surface of a magnet.

**Boundary conditions.** At an interface with free surface current $$\vec K_f$$:

- $$B^\perp$$ is continuous;
- $$\vec H^\parallel_2-\vec H^\parallel_1=\vec K_f\times\hat n$$, so $$H^\parallel$$ is continuous when there is no free surface current.

## Linear and nonlinear materials

In a linear material $$\vec M=\chi_m\vec H$$, so $$\vec B=\mu_0(1+\chi_m)\vec H=\mu\vec H$$ with $$\mu_r=1+\chi_m$$.

- **Diamagnets**: $$\chi_m<0$$, small and nearly temperature independent. The orbital motion of electrons responds to oppose the applied field (Larmor precession). Present in all matter but usually hidden. Diamagnets are pushed out of strong fields.
- **Paramagnets**: $$\chi_m>0$$, small. Permanent moments from unpaired electrons, disordered by temperature, follow the Curie law $$\chi=C/T$$. Pulled into fields.
- **Ferromagnets**: exchange interactions line up neighbouring moments. Below $$T_c$$ there is a spontaneous magnetization, domains and hysteresis. Above $$T_c$$, $$\chi=C/(T-T_c)$$ (Curie–Weiss).
- **Antiferromagnets**: equal and opposite sublattices. $$\chi$$ peaks at the Néel temperature $$T_N$$ and follows $$C/(T+\theta)$$ above it.
- **Ferrimagnets**: opposite but unequal sublattices, so a net moment survives.
- **Superconductors** expel the field: $$\vec B=0$$ inside, $$\chi_m=-1$$ (perfect diamagnet).

<div class="eq-demo" data-demo="hysteresis"></div>

{% include find-page.html slug="demo-hysteresis" %}
*What you are seeing:* Hysteresis loop of a ferromagnet; the area of the loop is the energy lost per cycle.

*How it works:* the model and the equations behind it are explained on the page [Demo: a hysteresis loop]({{ found_page.url | relative_url }}).

<img src="{{ '/assets/images/emt/magnetization-types.svg' | relative_url }}" alt="Magnetization against applied field for a paramagnet (small positive slope), a diamagnet (small negative slope) and a ferromagnet (a saturating curve with a hysteresis loop).">

*Magnetization against field for the three kinds of response: diamagnetic, paramagnetic and ferromagnetic.*

## Going deeper

- The uniformly magnetized sphere and the uniformly polarized sphere are solved by the same Legendre series (the section on [separation of variables]({{ '/teaching/emt/separation/' | relative_url }})); compare $$\vec B_{\text{in}}=\tfrac23\mu_0\vec M$$ with $$\vec E_{\text{in}}=-\vec P/3\epsilon_0$$.
- The force on a dipole is $$\nabla(\vec\mu\cdot\vec B)$$ for current loops but $$(\vec\mu\cdot\nabla)\vec B$$ for "magnetic charge" dipoles; they differ by $$\vec\mu\times(\nabla\times\vec B)$$, which matters inside currents and is tested by hyperfine structure (Jackson §5.6).
- Bohr–van Leeuwen theorem: classical statistical mechanics gives zero magnetization in thermal equilibrium. Magnetism is quantum mechanical.

## Exercises

1. *(PYQ)* A ring magnet of radius $$a$$ is magnetized azimuthally with $$M$$, and a thin gap of width $$\Delta l$$ is cut in it. Find $$B$$ in the gap.
2. A large slab is magnetized perpendicular to its faces. Find $$\vec B$$ and $$\vec H$$ inside, far from the edges.
3. In a material, $$B=1.2$$ T and $$M=8\times10^5$$ A/m. Find $$H$$.
4. A ferromagnet above its Curie point has Curie constant $$C=2.5$$ K. Find $$\chi$$ at $$100$$ K above the Curie point.
5. A transformer core loses $$500$$ J/m³ per hysteresis cycle at $$50$$ Hz. Find the power lost per unit volume.
6. What is the origin of diamagnetism? What is the susceptibility of a superconductor?

<details markdown="1">
<summary>Answers</summary>

1. There is no free current, so $$H_{\text{in}}(2\pi a-\Delta l)+H_{\text{gap}}\Delta l=0$$. $$B^\perp$$ is continuous across the gap faces, so $$\mu_0H_{\text{gap}}=\mu_0(H_{\text{in}}+M)$$. Solving,

   $$
   H_{\text{in}}=-\frac{M\,\Delta l}{2\pi a},\qquad
   B_{\text{gap}}=\mu_0M\left(1-\frac{\Delta l}{2\pi a}\right).
   $$

2. $$\vec K_b=\vec M\times\hat n=0$$ on the faces, so far from the edges $$\vec B$$ inside equals $$\vec B$$ outside, which is zero. Then $$\vec H_{\text{in}}=-\vec M$$: the demagnetizing field.
3. $$H=B/\mu_0-M\approx9.55\times10^5-8\times10^5=1.55\times10^5$$ A/m.
4. $$\chi=C/(T-T_c)=2.5/100=0.025$$.
5. $$500\times50=2.5\times10^4$$ W/m³.
6. The Larmor precession of electron orbits, which induces moments opposing the field. A superconductor has $$\chi_m=-1$$.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
