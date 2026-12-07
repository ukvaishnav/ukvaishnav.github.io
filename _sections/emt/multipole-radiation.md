---
title: "Multipole radiation"
layout: course-section
---

The section on radiation treated the electric dipole, the lowest and usually strongest radiator. This section organizes radiation from any localized source into multipoles, finds the next terms (magnetic dipole and electric quadrupole), and then applies the results to antennas, whose size is comparable to the wavelength and for which the multipole expansion is not enough.

## Vector spherical harmonics

For radiation we need solutions of the vector wave equation. Outside the source, with time dependence $$e^{-i\omega t}$$ and $$k=\omega/c$$, each Cartesian component of $$\vec E$$ and $$\vec B$$ obeys $$(\nabla^2+k^2)\psi=0$$, whose solutions are $$h_l^{(1)}(kr)Y_{lm}(\theta,\phi)$$ for outgoing waves ($$h_l^{(1)}$$ is the spherical Hankel function, which at large $$r$$ behaves like $$(-i)^{l+1}e^{ikr}/kr$$).

A vector field is more than three scalar ones, because its direction is tied to the angles. The **vector spherical harmonics**

$$
\vec X_{lm}(\theta,\phi)=\frac1{\sqrt{l(l+1)}}\,\vec L\,Y_{lm}(\theta,\phi),\qquad \vec L=-i\,\vec r\times\nabla ,
$$

are transverse to $$\hat r$$ ($$\hat r\cdot\vec X_{lm}=0$$) and orthonormal over the sphere. They are the eigenfunctions of the total angular momentum of the photon, with quantum numbers $$l\ge1$$ and $$m$$. The complete solution outside the source is a sum of two kinds of multipole fields:

- **Electric (TM) multipoles** $$(l,m)$$: the magnetic field is transverse, $$\vec B=a_E(l,m)\,h_l^{(1)}(kr)\,\vec X_{lm}$$, and $$\vec E=(ic/k)\,\nabla\times\vec B$$ follows from Ampère–Maxwell, with a radial component.
- **Magnetic (TE) multipoles** $$(l,m)$$: the electric field is transverse, $$\vec E=a_M(l,m)\,h_l^{(1)}(kr)\,\vec X_{lm}$$, and $$\vec B=-(i/\omega)\nabla\times\vec E$$.

The parity of the multipole is $$(-1)^l$$ for $$E_l$$ and $$(-1)^{l+1}$$ for $$M_l$$. The electric dipole is $$E1$$, the magnetic dipole $$M1$$ and the electric quadrupole $$E2$$. The coefficients $$a_E(l,m),a_M(l,m)$$ are determined by the source.

## Multipole expansion of the radiation field

The coefficients are integrals of the charge and current over the source. For a source of size $$d\ll\lambda$$ (the **long-wavelength limit**), the electric ones reduce to the electric multipole moments

$$
q_{lm}=\int\rho(\vec x)\,r^lY_{lm}^*(\theta,\phi)\,d^3x,
\qquad a_E(l,m)\propto\frac{k^{l+2}}{(2l+1)!!}\sqrt{\frac{l+1}{l}}\;q_{lm},
$$

and the magnetic ones to the magnetic multipole moments $$m_{lm}$$ (integrals of $$\vec r\times\vec J$$ weighted by $$r^lY_{lm}^*$$, with the same power of $$k$$). The power in the multipole $$(l,m)$$ is proportional to $$\vert a_{E,M}(l,m)\vert^2$$ and therefore to

$$
P_l\ \propto\ (kd)^{2l}\times P_1 ,
$$

so each higher multipole is weaker than the one before by $$(kd)^2=(2\pi d/\lambda)^2\ll1$$. This is the reason for the hierarchy: for an atom ($$d\sim0.1$$ nm, $$\lambda\sim500$$ nm), $$(kd)^2\sim10^{-6}$$, and the electric dipole dominates; $$E2$$ and $$M1$$ radiation come with a rate $$10^{-6}$$ times smaller (they cause the "forbidden" lines). Where the electric dipole vanishes by symmetry (a symmetric charge distribution, or a transition between states of the same parity), $$M1$$ and $$E2$$ are the leading terms, and they are comparable to each other: a magnetic moment $$m\sim qvd$$ and a quadrupole $$Q\sim qd^2$$ give powers of the same order for a source with $$v\sim\omega d$$.

## Energy and angular momentum of multipole radiation

The power radiated into the multipole $$(l,m)$$ is, for the electric case, $$P(l,m)=\dfrac{Z_0}{2k^2}\vert a_E(l,m)\vert^2$$ with the same expression for the magnetic case, and the multipole carries angular momentum about the $$z$$-axis in proportion:

$$
\frac{dL_z}{dt}=\frac{m}{\omega}\,P(l,m).
$$

A photon of energy $$\hbar\omega$$ therefore carries $$m\hbar$$ of angular momentum along $$z$$, as it should. A dipole rotating in the $$xy$$-plane radiates only the $$m=+1$$ multipole of $$E1$$, and the radiation carries away angular momentum at a rate $$P/\omega$$, which exerts a torque on the source. The angular distribution of a pure multipole is $$\vert\vec X_{lm}\vert^2$$: for $$l=1,m=0$$ it is $$\tfrac3{8\pi}\sin^2\theta$$ (the dipole pattern).

## Electric quadrupole radiation

For an electric quadrupole, the radiation comes from the traceless tensor

$$
Q_{\alpha\beta}(t)=\int\rho(\vec x,t)\,\big(3x_\alpha x_\beta-r^2\delta_{\alpha\beta}\big)\,d^3x .
$$

The instantaneous power radiated is

$$
P(t)=\frac1{720\pi\epsilon_0c^5}\sum_{\alpha\beta}\Big(\frac{d^3Q_{\alpha\beta}}{dt^3}\Big)^2 .
$$

For a harmonic quadrupole $$Q_{\alpha\beta}\cos\omega t$$, with amplitude $$Q_{\alpha\beta}$$, the time average is

$$
\langle P\rangle=\frac{\omega^6}{1440\pi\epsilon_0c^5}\sum_{\alpha\beta}Q_{\alpha\beta}^2 .
$$

The pattern has four lobes (for an axially symmetric quadrupole, $$\sin^2\theta\cos^2\theta$$). The comparison with the dipole result $$\omega^4p_0^2/12\pi\epsilon_0c^3$$ shows the expected suppression: $$P_{E2}/P_{E1}\sim(\omega Q/cp)^2\sim(kd)^2$$. The magnetic dipole radiates with

$$
\langle P\rangle=\frac{\mu_0\,\omega^4\,m_0^2}{12\pi c^3},
$$

the same as the electric dipole with $$p_0\to m_0/c$$, and with the roles of $$\vec E$$ and $$\vec B$$ swapped (its pattern is again $$\sin^2\theta$$ but the polarization is rotated by $$90^\circ$$). A small loop of radius $$a$$ carrying $$I_0\cos\omega t$$ is the standard example.

## The centre-fed linear antenna

When the size is comparable to $$\lambda$$ the multipole expansion is useless and one integrates the source directly. For a thin antenna of length $$d$$ along $$z$$, fed in the centre, the current is approximately a standing wave that vanishes at the ends,

$$
I(z,t)=I_0\sin\Big(k\Big[\frac d2-\vert z\vert\Big]\Big)\,e^{-i\omega t}.
$$

Each element $$I\,dz$$ radiates as a dipole, and at a distant point the contributions differ in phase by $$kz\cos\theta$$. Adding them:

$$
\frac{dP}{d\Omega}=\frac{Z_0I_0^2}{8\pi^2}\;\frac{\big[\cos\big(\tfrac12kd\cos\theta\big)-\cos\big(\tfrac12kd\big)\big]^2}{\sin^2\theta},\qquad Z_0=\sqrt{\mu_0/\epsilon_0}=377\ \Omega .
$$

For a **half-wave antenna** ($$kd=\pi$$) the cosine at the end vanishes and the pattern is $$\cos^2(\tfrac\pi2\cos\theta)/\sin^2\theta$$, only a little narrower than the dipole pattern $$\sin^2\theta$$. The total power, written as $$P=\tfrac12I_0^2R_{\text{rad}}$$ defines the **radiation resistance** of the antenna,

$$
R_{\text{rad}}=\frac{Z_0}{4\pi}\operatorname{Cin}(2\pi)=73\ \Omega\quad(kd=\pi),
$$

with $$\operatorname{Cin}(x)=\gamma_E+\ln x-\operatorname{Ci}(x)$$ the cosine integral combination ($$\operatorname{Cin}(2\pi)=2.44$$). A short antenna with a triangular current distribution has $$R_{\text{rad}}=20\pi^2(d/\lambda)^2$$ ohms, which falls off quickly for $$d\ll\lambda$$, one reason small antennas are inefficient.

## Antenna arrays

Several identical antennas at positions $$\vec r_j$$ with currents $$I_je^{i\alpha_j}$$ radiate as a single antenna multiplied by the **array factor**

$$
\text{AF}(\theta,\phi)=\sum_jI_j\,e^{i(\alpha_j-k\,\hat n\cdot\vec r_j)} ,
$$

so the intensity is the product of the single-element pattern and $$\vert\text{AF}\vert^2$$. For $$N$$ equal elements along a line with spacing $$d$$ and progressive phase $$\alpha$$ between neighbours,

$$
\vert\text{AF}\vert=\Big\vert\frac{\sin(N\psi/2)}{\sin(\psi/2)}\Big\vert,\qquad \psi=kd\cos\theta+\alpha .
$$

Principal maxima occur at $$\psi=2\pi n$$, where $$\vert\text{AF}\vert=N$$, and there are $$N-2$$ weak secondary maxima between the $$N-1$$ nulls of $$N\psi/2=m\pi$$. For $$\alpha=0$$ the main lobe is **broadside** ($$\theta=90^\circ$$); choosing $$\alpha=-kd$$ turns it **end-fire** ($$\theta=0$$), and tuning $$\alpha$$ steers the beam electronically, which is how phased-array radars work. The width of the main lobe is $$\Delta\theta\sim\lambda/Nd$$: the longer the array, the narrower the beam, as with diffraction from a slit. If $$d>\lambda$$ additional principal maxima, the **grating lobes**, appear.

## Going deeper

- The multipole expansion of radiation is the classical counterpart of the selection rules for atomic transitions: a photon of the multipole $$(l,m)$$ carries angular momentum $$l$$ and parity $$(-1)^l$$ or $$(-1)^{l+1}$$, and the rate falls as $$(kd)^{2l}$$ (Jackson Ch. 9 and 16).
- Exact antenna theory requires solving an integral equation for the current distribution (Pocklington's or Hallén's equation); the sinusoidal current is the leading approximation for thin wires (see any text on antennas).
- The **directivity** of an antenna is $$D=4\pi\,(dP/d\Omega)_{\max}/P_{\text{total}}$$, $$1.5$$ for a short dipole and $$1.64$$ for a half-wave dipole. By reciprocity the same factor gives the antenna's **effective area** when receiving, $$A=D\lambda^2/4\pi$$.
- Radiation from a source with $$d\sim\lambda$$, such as a cavity opening or an aperture, is computed from the Kirchhoff or equivalence-principle methods (section on scattering and diffraction).

## Exercises

1. Estimate the ratio of the power radiated by the electric quadrupole and electric dipole of a hydrogen atom radiating at $$\lambda=121.6$$ nm, taking $$d=a_0$$.
2. A half-wave antenna carries a peak current $$1$$ A. Find the radiated power and the radiation resistance.
3. A dipole $$\vec p=p_0(\hat x\cos\omega t+\hat y\sin\omega t)$$ rotates in the $$xy$$-plane. Find the ratio of the angular momentum radiated about $$z$$ per unit time to the power radiated.
4. A circular loop of radius $$a$$ carries $$I_0\cos\omega t$$. Find the radiation resistance for $$ka\ll1$$ and evaluate it for $$a=\lambda/20$$.
5. Four identical in-phase antennas are spaced $$\lambda/2$$ apart along $$z$$. Find the directions of the nulls and of the principal maximum of the array factor.
6. Show that an axially symmetric time-dependent quadrupole $$Q_{zz}\cos\omega t$$ (with $$Q_{xx}=Q_{yy}=-Q_{zz}/2$$) has no radiation along its axis.

<details markdown="1">
<summary>Answers</summary>

1. $$(kd)^2=(2\pi a_0/\lambda)^2=(2\pi\times0.0529/121.6)^2=7.5\times10^{-6}$$, so the quadrupole power is smaller by a factor of that order (the numerical factors in the exact ratio change it by a modest factor).
2. $$R_{\text{rad}}=73\ \Omega$$ and $$P=\tfrac12I_0^2R=36.5$$ W.
3. A rotating dipole radiates only $$m=+1$$, so $$dL_z/dt=P/\omega$$ and the ratio is $$1/\omega$$.
4. $$\langle P\rangle=\mu_0\omega^4m_0^2/12\pi c^3$$ with $$m_0=\pi a^2I_0$$. Setting $$P=\tfrac12I_0^2R$$: $$R=\dfrac{\mu_0\pi a^4\omega^4}{6c^3}=\dfrac{Z_0\pi}{6}(ka)^4$$. For $$a=\lambda/20$$, $$ka=\pi/10=0.314$$, $$(ka)^4=9.7\times10^{-3}$$ and $$R\approx377\times0.524\times9.7\times10^{-3}\approx1.9\ \Omega$$. Small loops are poor radiators.
5. The array factor is $$\sin(N\psi/2)/\sin(\psi/2)$$ with $$N=4$$ and $$\psi=\pi\cos\theta$$. Nulls: $$2\pi\cos\theta=m\pi$$ with $$\psi/2\neq n\pi$$: $$\cos\theta=\pm\tfrac12$$ ($$\theta=60^\circ,120^\circ$$) and $$\cos\theta=\pm1$$ ($$\theta=0,180^\circ$$, where $$\psi=\pm\pi$$). The principal maximum is at $$\psi=0$$, $$\theta=90^\circ$$ (broadside).
6. An axially symmetric source has $$m=0$$, and the vector harmonic $$\vec X_{20}$$ is proportional to $$\sin\theta\cos\theta\,\hat\phi$$-type angular dependence that vanishes at $$\theta=0$$ and $$\pi$$. Equivalently, by symmetry the field on the axis cannot point in any transverse direction, and radiation is transverse.

</details>
