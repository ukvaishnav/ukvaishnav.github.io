---
title: "Scattering and diffraction"
layout: course-section
---

When an electromagnetic wave meets an object, the charges in the object are set in motion and radiate; the **scattered wave** is that radiation. This section computes it for a free electron (Thomson scattering), for small particles (Rayleigh scattering, the blue sky), for weak scatterers of any size (the Born approximation), relates the total loss to the forward scattering (the optical theorem), and ends with the diffraction of a wave by an aperture.

The key quantity is the **differential cross-section**,

$$
\frac{d\sigma}{d\Omega}=\frac{\text{power scattered into }d\Omega\text{ per unit solid angle}}{\text{incident power per unit area}},\qquad \sigma=\int\frac{d\sigma}{d\Omega}\,d\Omega ,
$$

which has the dimensions of area: the target's effective size as seen by the wave.

## Thomson scattering by a free electron

A free electron in a plane wave $$\vec E=\vec E_0\cos(\omega t)$$ with $$\hbar\omega\ll mc^2$$ is accelerated, non-relativistically, by $$m\vec a=-e\vec E$$ (the magnetic force is smaller by $$v/c$$). It radiates as a dipole with $$\ddot{\vec p}=e^2\vec E/m$$. The Larmor power is $$P=\dfrac{e^2a^2}{6\pi\epsilon_0c^3}$$, and averaged over a cycle,

$$
\Big\langle\frac{dP}{d\Omega}\Big\rangle=\frac{e^2\langle a^2\rangle}{16\pi^2\epsilon_0c^3}\sin^2\Theta ,
$$

where $$\Theta$$ is the angle between the observation direction and $$\vec E_0$$. The incident intensity is $$I=\tfrac12\epsilon_0cE_0^2$$, and $$\langle a^2\rangle=\tfrac12(eE_0/m)^2$$. Dividing,

$$
\frac{d\sigma}{d\Omega}=r_e^2\sin^2\Theta,\qquad r_e=\frac{e^2}{4\pi\epsilon_0mc^2}=2.82\times10^{-15}\ \text{m}.
$$

**Total cross-section.** $$\sigma_T=\tfrac{8\pi}3r_e^2=6.65\times10^{-29}\ \text{m}^2$$, independent of frequency. For **unpolarized** incident light, average over the polarizations. With scattering angle $$\theta$$ (between incident and scattered directions), $$\langle\sin^2\Theta\rangle=\tfrac12(1+\cos^2\theta)$$, so

$$
\frac{d\sigma}{d\Omega}=\frac{r_e^2}{2}\,(1+\cos^2\theta),
$$

symmetric between forward and backward. At photon energies near $$mc^2$$ the Compton effect makes the scattering depend on energy and angle (quantum mechanics, and the relativistic recoil of the electron). In astrophysics, Thomson scattering by free electrons limits the luminosity of a star through the radiation pressure (the Eddington limit, Exercise 3) and in the early universe it kept the radiation tightly coupled to matter.

## Rayleigh scattering and the blue sky

A particle small compared to the wavelength ($$ka\ll1$$) sees an essentially uniform field and acquires an induced dipole $$\vec p=\alpha\vec E$$ (the section on dielectrics). It radiates exactly as in the preceding section with $$e^2/m\to\omega^2\alpha$$ in the dipole moment, so the cross-section is

$$
\frac{d\sigma}{d\Omega}=\frac{k^4\vert\alpha\vert^2}{16\pi^2\epsilon_0^2}\sin^2\Theta,\qquad \sigma=\frac{k^4\vert\alpha\vert^2}{6\pi\epsilon_0^2}.
$$

The crucial factor is $$k^4\propto\lambda^{-4}$$: **short wavelengths are scattered much more strongly**. For a dielectric sphere of radius $$a$$, $$\alpha=4\pi\epsilon_0a^3\dfrac{\epsilon_r-1}{\epsilon_r+2}$$ and

$$
\sigma=\frac{8\pi}3\,k^4a^6\,\Big\vert\frac{\epsilon_r-1}{\epsilon_r+2}\Big\vert^2 .
$$

(A conducting sphere has $$\epsilon_r\to\infty$$ for the electric dipole, but also an induced magnetic dipole $$\vec m=-2\pi a^3\vec H$$ from the eddy currents, and so $$\sigma=\tfrac{10\pi}3k^4a^6$$ and $$d\sigma/d\Omega=k^4a^6\big[\tfrac58(1+\cos^2\theta)-\cos\theta\big]$$, with more backward than forward scattering.)

This explains the **blue sky**. Sunlight is scattered by the density fluctuations of air molecules, much smaller than a wavelength, with $$\sigma\propto\lambda^{-4}$$. Blue light ($$450$$ nm) is scattered $$(700/450)^4\approx5.9$$ times more than red ($$700$$ nm), so the scattered light from the sky is blue and the transmitted light of the setting sun, from which the blue has been removed, is red. The polarization also follows: at $$\theta=90^\circ$$ the scattered light is completely polarized perpendicular to the plane of scattering, since $$\sin^2\Theta$$ vanishes in the plane of the dipole (a polarizing filter can darken the sky at $$90^\circ$$ to the sun). Clouds are white because water droplets, with $$a\sim10\ \mu$$m, are far larger than the wavelength and scatter all colours equally (Mie scattering).

## Scattering by a small dielectric or conducting sphere

The solution for a sphere of any size is the **Mie theory**, an expansion in the vector spherical harmonics of the section on multipole radiation, with coefficients fixed by the boundary conditions at the surface. For $$ka\ll1$$ it reduces to the formulas above, with corrections of relative order $$(ka)^2$$ from the electric quadrupole and magnetic dipole. For $$ka\gtrsim1$$ the cross-section oscillates with size and frequency because of resonances of the sphere (whispering-gallery modes), and for $$ka\gg1$$ it tends to twice the geometric cross-section $$2\pi a^2$$ (the **extinction paradox**): once from the shadow, once from diffraction around the edge.

Metallic nanoparticles have an additional feature: since $$\epsilon_r(\omega)\approx1-\omega_p^2/\omega^2$$, the denominator $$\epsilon_r+2$$ vanishes at $$\omega=\omega_p/\sqrt3$$, so the electric dipole polarizability has a resonance (a **surface plasmon**) that is the origin of the colours of gold and silver nanoparticle suspensions and of stained glass.

## The Born approximation

If the scatterer is weak, the field inside it is nearly the incident field, and the scattered field is the radiation of the polarization induced by the incident wave. For a medium with permittivity $$\epsilon(\vec x)=\epsilon_0\epsilon_r(\vec x)$$ differing from $$\epsilon_0$$ only inside a region, this **Born approximation** (also called the Rayleigh–Gans approximation) gives

$$
\frac{d\sigma}{d\Omega}=\frac{k^4}{16\pi^2}\,\big\vert\hat\epsilon^*\cdot\hat\epsilon_0\big\vert^2\,\Big\vert\int\big[\epsilon_r(\vec x)-1\big]\,e^{i\vec q\cdot\vec x}\,d^3x\Big\vert^2,\qquad \vec q=\vec k-\vec k',
$$

where $$\hat\epsilon_0,\hat\epsilon$$ are the incident and scattered polarization vectors and $$\vec k,\vec k'$$ the incident and scattered wavevectors, with $$\vert\vec k'\vert=k$$ and $$q=2k\sin(\theta/2)$$. The cross-section is the squared **Fourier transform** of the scatterer: scattering at wave-vector transfer $$\vec q$$ probes the structure at the length scale $$1/q$$. This is the principle of X-ray, neutron and electron diffraction.

For a uniform sphere of radius $$a$$, the Fourier transform is

$$
\int e^{i\vec q\cdot\vec x}d^3x=\frac{4\pi a^3}{3}\,F(qa),\qquad F(x)=\frac{3(\sin x-x\cos x)}{x^3} ,
$$

with $$F(0)=1$$. At small $$qa$$ it reproduces the Rayleigh formula for $$\epsilon_r-1\ll1$$ (check: $$\epsilon_r+2\to3$$), and for $$qa\gtrsim\pi$$ it develops the diffraction rings familiar from small particles. A set of $$N$$ identical scatterers at positions $$\vec x_j$$ has $$d\sigma/d\Omega=N\,(d\sigma/d\Omega)_1\,\vert\sum_je^{i\vec q\cdot\vec x_j}\vert^2/N$$: for random positions the intensities add (as in a gas, giving $$N\sigma_1$$); for an ordered array the amplitudes add, which gives Bragg peaks.

The Born approximation is valid when the phase shift across the scatterer is small, $$ka\,\vert\sqrt{\epsilon_r}-1\vert\ll1$$.

## The optical theorem

The scattering in the forward direction is related to the total power removed from the beam. The reason is interference: the total intensity ahead of the scatterer is the sum of the incident wave and the forward scattered wave, and the loss of power from the beam (scattering plus absorption, together called **extinction**) is the intensity of their cross term. For a scalar wave with scattering amplitude $$f(\theta)$$,

$$
\sigma_{\text{ext}}=\sigma_{\text{sca}}+\sigma_{\text{abs}}=\frac{4\pi}{k}\,\operatorname{Im}f(0),
$$

and for the electromagnetic case with polarization $$\hat\epsilon_0$$ (and $$f$$ normalized so that $$d\sigma/d\Omega=\vert f\vert^2$$) it is $$\sigma_{\text{ext}}=(4\pi/k)\operatorname{Im}\big[\hat\epsilon_0^*\cdot\vec f(\hat k,\hat k)\big]$$. This holds exactly, whatever the shape or composition of the scatterer and at any order in the interaction. It shows that if the scattering amplitude in the forward direction is zero, nothing is lost from the beam. It follows that the refractive index of a dilute medium, which is determined by the forward scattering amplitude of one particle, $$n=1+2\pi Nf(0)/k^2$$, is complex precisely because of extinction (the section on dispersion and causality).

## Kirchhoff diffraction theory

Light passing through an aperture in an opaque screen does not make a sharp shadow: it is **diffracted**. For short wavelengths the theory is based on the Helmholtz–Kirchhoff integral. For a scalar field $$\psi$$ with $$(\nabla^2+k^2)\psi=0$$ in a volume with surface $$S$$ (Green's theorem with the Green's function $$e^{ikR}/R$$ of the section on Green's functions),

$$
\psi(\vec x)=\frac1{4\pi}\oint_S\Big[\frac{e^{ikR}}{R}\frac{\partial\psi}{\partial n'}-\psi\,\frac{\partial}{\partial n'}\frac{e^{ikR}}{R}\Big]da',\qquad R=\vert\vec x-\vec x'\vert .
$$

**Kirchhoff's approximation:** on the aperture, $$\psi$$ and $$\partial_n\psi$$ are those of the incident wave as if the screen were absent, and on the screen's dark side they are zero. For a plane wave of unit amplitude incident normally on an aperture $$A$$ in the plane $$z=0$$ and an observation point far from the aperture ($$r\gg$$ the aperture size $$d$$, $$r\gg d^2/\lambda$$: the **Fraunhofer region**), the result is

$$
\psi(\vec x)\approx-\frac{ik\,e^{ikr}}{2\pi r}\,\frac{1+\cos\theta}{2}\int_A e^{-i\vec k_\perp\cdot\vec x'}\,d^2x' ,
$$

with $$\vec k_\perp=k\sin\theta\,\hat n_\perp$$ the transverse wavevector toward the observer, and so the diffracted intensity is the squared **Fourier transform of the aperture**. Two examples:

- A **slit** of width $$a$$: $$I(\theta)\propto\big[\sin(\tfrac12ka\sin\theta)/(\tfrac12ka\sin\theta)\big]^2$$, with the first zero at $$\sin\theta=\lambda/a$$.
- A **circular aperture** of diameter $$D$$: the Airy pattern, $$I\propto[2J_1(x)/x]^2$$ with $$x=\tfrac12kD\sin\theta$$, with the first dark ring at $$\sin\theta=1.22\,\lambda/D$$. This sets the resolution limit of telescopes and microscopes (the Rayleigh criterion).

Babinet's principle relates the diffraction pattern of an aperture to that of the complementary opaque obstacle: apart from the forward direction, they are identical. The Kirchhoff approximation is a scalar theory and cannot give the polarization, and it is inconsistent at the edges (where the assumed fields do not satisfy the boundary conditions of a conductor); for apertures much larger than $$\lambda$$ and small angles it is excellent.

## Going deeper

- The full vector diffraction problem, such as an aperture in a perfectly conducting plane, can be solved by the equivalence principle: the aperture is replaced by equivalent magnetic currents on a closed conducting plane, and Bethe's calculation for a small hole in a conducting screen gives a cross-section $$\propto k^4a^6$$ (Jackson §10.5–10.6; the hole radiates as an electric and a magnetic dipole).
- Scattering from a **fractal** or a rough surface, and **multiple scattering** in dense media (coherent backscattering, Anderson localization of light), go beyond the single-scattering theory here.
- The **Mie scattering** coefficients are given by ratios of Riccati–Bessel functions, and are computed numerically for droplets, dust and nanoparticles (Jackson Ch. 10 and Bohren–Huffman).
- Quantum scattering theory has the same structure as this section: the Born approximation, the optical theorem and the partial wave expansion all carry over, with the Green's function of the Schrödinger equation.

## Exercises

1. Find the ratio of the scattering of $$450$$ nm to $$700$$ nm light by air molecules, and the ratio of their transmitted intensities through a path of equal optical depth $$\tau_{700}=0.1$$.
2. A conducting sphere scatters with $$d\sigma/d\Omega=k^4a^6[\tfrac58(1+\cos^2\theta)-\cos\theta]$$. Compare the forward and backward scattering, and integrate to confirm $$\sigma=\tfrac{10\pi}3k^4a^6$$.
3. **Eddington limit.** A star of luminosity $$L$$ and mass $$M$$ is surrounded by ionized hydrogen. Equate the radiation force on the electrons (through Thomson scattering) with gravity on a proton–electron pair, and find $$L_E$$ in terms of $$M$$.
4. A slit of width $$0.1$$ mm is illuminated at $$\lambda=500$$ nm. Find the angle of the first minimum.
5. Find the angular size of the central Airy disc of a $$10$$ cm telescope at $$550$$ nm.
6. A scatterer has $$\operatorname{Im}f(0)=0$$. What can you say about its extinction? Show that the scalar optical theorem gives $$\sigma_{\text{sca}}\ge0$$ constrains $$\operatorname{Im}f(0)\ge0$$ for a passive scatterer.

<details markdown="1">
<summary>Answers</summary>

1. $$(700/450)^4=5.85$$. Transmission is $$e^{-\tau}$$ with $$\tau_{450}=5.85\times0.1=0.585$$: $$e^{-0.585}=0.557$$ against $$e^{-0.1}=0.905$$ at $$700$$ nm. After a long path (a setting sun) the red is transmitted far more.
2. Forward $$(\theta=0)$$: $$k^4a^6[\tfrac54-1]=\tfrac14k^4a^6$$. Backward: $$k^4a^6[\tfrac54+1]=\tfrac94k^4a^6$$, nine times larger. Integrating over $$d\Omega=2\pi\,d(\cos\theta)$$: the $$\tfrac58(1+\cos^2\theta)$$ term gives $$\tfrac58\cdot2\pi\cdot\tfrac83=\tfrac{10\pi}3$$ and the $$\cos\theta$$ term integrates to zero.
3. Radiation force on an electron $$=\sigma_TL/(4\pi r^2c)$$; gravity on the pair $$\approx GMm_p/r^2$$ (the electrons drag the protons by the Coulomb force). Equating, $$L_E=4\pi GMm_pc/\sigma_T=1.3\times10^{31}\ \text{W}\,(M/M_\odot)$$, the maximum luminosity for steady accretion.
4. $$\sin\theta=\lambda/a=5\times10^{-7}/10^{-4}=5\times10^{-3}$$, so $$\theta=0.29^\circ$$.
5. First dark ring at $$\theta=1.22\lambda/D=1.22\times5.5\times10^{-7}/0.10=6.7\times10^{-6}$$ rad $$=1.4$$ arcsec.
6. The optical theorem gives $$\sigma_{\text{ext}}=(4\pi/k)\operatorname{Im}f(0)=0$$: with no extinction there is neither scattering nor absorption, so $$f$$ cannot be that of a real scatterer unless $$f=0$$ in all directions (if it scatters at all, then $$\sigma_{\text{sca}}>0$$ and the forward amplitude must have $$\operatorname{Im}f(0)>0$$). In general $$\sigma_{\text{ext}}\ge\sigma_{\text{sca}}\ge0$$ gives $$\operatorname{Im}f(0)\ge0$$.

</details>
