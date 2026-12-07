---
title: "Radiation from relativistic charges"
layout: course-section
---

The Larmor formula holds only for charges moving slowly compared with $$c$$. For a charge with $$v\sim c$$ the radiation is beamed strongly forward, its spectrum extends to frequencies far above the frequency of the motion, and new phenomena appear: synchrotron radiation, bremsstrahlung, Cherenkov and transition radiation. All of them follow from the Liénard–Wiechert fields of the section on retarded potentials. This section assembles the results; the units are SI, and $$\vec\beta=\vec v/c$$, $$\gamma=(1-\beta^2)^{-1/2}$$.

## The Liénard–Wiechert fields in full

For a point charge $$q$$ on a trajectory $$\vec r_q(t')$$, with $$\vec R=\vec x-\vec r_q(t')$$, $$R=\vert\vec R\vert$$, $$\hat n=\vec R/R$$ evaluated at the **retarded time** $$t'=t-R/c$$,

$$
\vec E=\frac{q}{4\pi\epsilon_0}\Big[\frac{(\hat n-\vec\beta)}{\gamma^2(1-\hat n\cdot\vec\beta)^3R^2}+\frac{\hat n\times\big((\hat n-\vec\beta)\times\dot{\vec\beta}\big)}{c\,(1-\hat n\cdot\vec\beta)^3R}\Big],\qquad \vec B=\frac{\hat n\times\vec E}{c}.
$$

The first term is the **velocity field**, falling as $$1/R^2$$: it is the Coulomb field of the uniformly moving charge, flattened along the direction of motion. The second is the **acceleration (radiation) field**, falling as $$1/R$$ and present only if $$\dot{\vec\beta}\neq0$$. Only the second carries energy to infinity.

The energy radiated per unit solid angle and per unit **retarded** time (the time of the charge, $$dt'$$, and not the time of the observer, $$dt$$; the two differ by the factor $$dt/dt'=1-\hat n\cdot\vec\beta$$) is

$$
\frac{dP(t')}{d\Omega}=\frac{q^2}{16\pi^2\epsilon_0c}\,\frac{\big\vert\hat n\times[(\hat n-\vec\beta)\times\dot{\vec\beta}]\big\vert^2}{(1-\hat n\cdot\vec\beta)^5}.
$$

The power of the fifth order in the denominator is the origin of all relativistic beaming: one factor comes from the Poynting flux ($$E^2$$ gives $$(1-\hat n\cdot\vec\beta)^{-6}$$, cancelled by one factor from the Jacobian between $$t$$ and $$t'$$).

**Total power (Liénard).** Integrating over angles gives the relativistic generalization of Larmor's formula,

$$
P=\frac{q^2}{6\pi\epsilon_0c}\,\gamma^6\Big[\dot{\vec\beta}^2-\big(\vec\beta\times\dot{\vec\beta}\big)^2\Big].
$$

For acceleration **parallel** to the velocity, $$P_\parallel=\dfrac{q^2\gamma^6\dot\beta^2}{6\pi\epsilon_0c}=\dfrac{q^2\gamma^6a^2}{6\pi\epsilon_0c^3}$$. For **perpendicular** acceleration (circular motion), $$P_\perp=\dfrac{q^2\gamma^4a^2}{6\pi\epsilon_0c^3}$$. The emitted power is a Lorentz scalar (the energy and the time of emission transform in the same way), and in the rest frame of the particle it reduces to Larmor's formula; the covariant form is $$P=-\dfrac{q^2}{6\pi\epsilon_0m^2c^3}\dfrac{dp^\mu}{d\tau}\dfrac{dp_\mu}{d\tau}$$.

Comparing the two cases for given **force** $$F$$: a longitudinal force gives $$a=F/(\gamma^3m)$$, so that $$P_\parallel=q^2F^2/(6\pi\epsilon_0m^2c^3)$$, independent of energy, while a transverse force gives $$a=F/(\gamma m)$$ and $$P_\perp=\gamma^2q^2F^2/(6\pi\epsilon_0m^2c^3)$$. A linear accelerator therefore loses very little energy to radiation, whereas a circular machine loses a lot (Exercise 2).

## Angular distribution of radiation from fast charges

Consider the two limiting cases with $$\gamma\gg1$$.

**Acceleration parallel to $$\vec v$$** (e.g. a linear accelerator or the instant of deceleration in a target). With $$\theta$$ the angle between $$\hat n$$ and $$\vec\beta$$,

$$
\frac{dP}{d\Omega}=\frac{q^2a^2}{16\pi^2\epsilon_0c^3}\,\frac{\sin^2\theta}{(1-\beta\cos\theta)^5}.
$$

The non-relativistic pattern $$\sin^2\theta$$ has been pushed forward: the maximum is at $$\cos\theta_{\max}=\dfrac{\sqrt{1+15\beta^2}-1}{3\beta}$$, which for $$\gamma\gg1$$ gives $$\theta_{\max}\approx\dfrac1{2\gamma}$$. The radiation is confined to a cone of opening angle of order $$1/\gamma$$ around the velocity.

**Acceleration perpendicular to $$\vec v$$** (circular motion). With $$\theta$$ and $$\phi$$ the polar and azimuthal angles about $$\vec\beta$$, and $$\dot{\vec\beta}$$ along the $$x$$-axis,

$$
\frac{dP}{d\Omega}=\frac{q^2a^2}{16\pi^2\epsilon_0c^3}\,\frac{1}{(1-\beta\cos\theta)^3}\Big[1-\frac{\sin^2\theta\cos^2\phi}{\gamma^2(1-\beta\cos\theta)^2}\Big].
$$

Again the radiation is a narrow forward cone of half-angle $$\sim1/\gamma$$, like the beam of a headlight. The reason is the relativistic aberration of the isotropic-looking pattern in the rest frame: half of the radiation emitted into the forward hemisphere of the rest frame appears in the cone $$\theta<1/\gamma$$ of the lab frame.

## Synchrotron radiation

A charge of energy $$E=\gamma mc^2$$ moving in a circle of radius $$\rho$$ in a magnetic field $$B$$ ($$\rho=\gamma mv/(qB)$$) has $$a=v^2/\rho$$, so

$$
P=\frac{q^2c}{6\pi\epsilon_0\rho^2}\,\beta^4\gamma^4\ \longrightarrow\ \frac{q^2c\,\gamma^4}{6\pi\epsilon_0\rho^2}\quad(\beta\to1).
$$

The energy radiated per revolution is $$\Delta E=P\cdot2\pi\rho/c=\dfrac{q^2\gamma^4}{3\epsilon_0\rho}$$; for electrons $$\Delta E\,[\text{keV}]=88.5\,E^4[\text{GeV}^4]/\rho[\text{m}]$$. The $$\gamma^4=(E/mc^2)^4$$ makes synchrotron losses enormous for electrons: a proton ring and an electron ring of the same size and energy differ in loss by $$(m_p/m_e)^4\approx10^{13}$$. This is why the Large Hadron Collider uses protons, why the next electron–positron colliders are either linear or enormous, and why the electron storage rings are tuned to use the radiation as a tool.

**Spectrum.** The observer sees a short pulse each time the cone sweeps past. The duration of the pulse in the observer's time is $$\Delta t\sim\dfrac{\rho}{c\gamma^3}$$ (the arc of angle $$1/\gamma$$ takes $$\rho/(\gamma c)$$ to traverse, and the charge nearly keeps pace with its own radiation, so that the pulse is compressed by $$1/\gamma^2$$). A pulse of this duration contains frequencies up to the **critical frequency**

$$
\omega_c=\frac32\,\gamma^3\,\frac{c}{\rho}=\frac32\,\gamma^2\omega_B\ ,\qquad \omega_B=\frac{v}{\rho}\ \text{the orbital frequency}.
$$

The power spectrum per unit frequency is a universal function $$dP/d\omega\propto F(\omega/\omega_c)$$, with $$F(x)=x\int_x^\infty K_{5/3}(\xi)\,d\xi$$, rising as $$\omega^{1/3}$$ for $$\omega\ll\omega_c$$ and falling exponentially as $$e^{-2\omega/(3\omega_c)}$$ for $$\omega\gg\omega_c$$. The spectrum is therefore **broad and continuous** from the infrared to hard X-rays for the same machine, and it is the basis of the synchrotron light sources. The harmonics of the orbital frequency, up to the order $$\gamma^3$$, are merged into a continuum.

**Polarization.** In the orbital plane the radiation is linearly polarized in that plane; above and below the plane it is elliptically polarized (the sense of rotation reverses on crossing the plane), a fact that makes synchrotron sources useful for circular-dichroism studies. Astronomically, the same radiation from electrons spiralling in the interstellar magnetic field is observed in the Crab nebula and in radio galaxies, and the polarization of the light tells us the direction of the field.

**Undulators.** A periodic magnet array of period $$\lambda_u$$ makes the beam oscillate with small amplitude. The radiation observed on the axis has the wavelength $$\lambda\approx\dfrac{\lambda_u}{2\gamma^2}\big(1+\tfrac{K^2}{2}\big)$$, and a narrow spectrum with strong harmonics. For $$\gamma\sim10^4$$ and $$\lambda_u=2$$ cm, $$\lambda\sim1$$ Å: the relativistic Doppler shift compresses a centimetre period into an angstrom wave (Exercise 3).

## Bremsstrahlung

When a fast charge is deflected by the Coulomb field of a nucleus (charge $$Ze$$) it radiates, and this is **bremsstrahlung** ("braking radiation"). In the non-relativistic regime the radiation is that of a dipole of acceleration $$a$$, and the Fourier spectrum of the pulse is flat up to $$\omega\sim v/b$$, where $$b$$ is the impact parameter. The energy radiated per frequency for an encounter at impact parameter $$b$$ is

$$
\frac{dW}{d\omega}(b)\approx\frac{2}{3\pi}\,\frac{z^2e^2}{4\pi\epsilon_0c}\Big(\frac{\Delta v}{c}\Big)^2\quad(\omega\lesssim v/b),
$$

with $$\Delta v=\dfrac{2zZe^2}{4\pi\epsilon_0 mvb}$$ (small-angle deflection by an impulse). Integrating over $$b$$ from $$b_{\min}$$ to $$b_{\max}\sim v/\omega$$ with the density $$2\pi b\,db$$ of a medium with $$N$$ nuclei per unit volume,

$$
\frac{dW}{d\omega\,dx}=\frac{16}{3}\,\frac{Z^2z^2e^6N}{(4\pi\epsilon_0)^3\,m^2c^3v^2}\,\ln\frac{b_{\max}}{b_{\min}} .
$$

The spectrum per unit frequency is flat (up to a logarithm) and is cut off at $$\hbar\omega=E_{\text{kin}}$$ (quantum effect: the photon cannot carry more energy than the electron had). The factor $$1/m^2$$ explains why light particles radiate much more than heavy ones: the bremsstrahlung of a muon is $$(m_e/m_\mu)^2\approx2\times10^{-5}$$ times that of an electron of the same velocity.

For ultra-relativistic electrons the energy loss by bremsstrahlung in matter is proportional to the energy itself, $$-dE/dx=E/X_0$$, so that $$E=E_0e^{-x/X_0}$$ with the **radiation length** $$X_0\propto1/(Z^2N)$$ (about $$0.56$$ cm in lead and $$36$$ cm in water). Above a critical energy of tens of MeV this dominates the ionization loss, and an electron entering a dense material produces a **shower**: bremsstrahlung photons make electron–positron pairs, which radiate again. The X-ray tube is the same effect in the laboratory: electrons of tens of keV decelerating in a metal anode give a continuum with the sharp short-wavelength limit $$\lambda_{\min}=hc/eV$$ (the Duane–Hunt law).

## Cherenkov radiation

A charge moving in a medium of refractive index $$n$$ at a speed $$v>c/n$$ **faster than the phase velocity of light in that medium** emits radiation, although it moves uniformly. This is not a result of acceleration but of the polarization wake that the charge leaves behind it: the dipoles induced in the medium radiate spherical wavelets, which interfere constructively only on a cone, as a boat's bow wave or a sonic boom.

**Cherenkov angle.** The wavelets emitted from the successive positions of the charge have an envelope (a cone) with half-angle $$\theta_c$$ to the direction of motion,

$$
\cos\theta_c=\frac{1}{n\beta},\qquad\text{and the radiation is emitted at an angle } \theta_c\text{ to the track, with threshold }\beta>1/n .
$$

The radiation is polarized with $$\vec E$$ in the plane containing the track and the ray, and the wavefronts are perpendicular to the cone. In water ($$n=1.33$$) the threshold is $$\beta=0.75$$, i.e. an electron energy of $$0.26$$ MeV kinetic, and for $$\beta\to1$$ the angle is $$\theta_c=41^\circ$$.

**Frank–Tamm formula.** The energy radiated per unit path length and per unit frequency is

$$
\frac{d^2W}{dx\,d\omega}=\frac{q^2\mu_0}{4\pi}\,\omega\Big(1-\frac{1}{\beta^2n^2(\omega)}\Big)\qquad(\mu_r=1),
$$

with the range of $$\omega$$ restricted to the region in which $$n(\omega)\beta>1$$ (this is where the dispersion enters). The energy per unit frequency rises linearly with $$\omega$$, so the radiation is rich in the blue and ultraviolet, which gives the characteristic blue glow of a reactor pool. The number of photons per unit length in the visible range for a singly charged particle with $$\beta\approx1$$ is of the order of $$10^2$$–$$10^3$$ per centimetre.

Applications: threshold and ring-imaging Cherenkov detectors measure the velocity of a particle (and combined with the momentum, its mass, which identifies it), and the water-Cherenkov detectors of neutrino physics (Super-Kamiokande) detect the charged leptons made by neutrino interactions through the ring of light on the wall.

## Transition radiation

A charge moving uniformly with constant velocity radiates nothing in a homogeneous medium (with $$v<c/n$$), but it does when it crosses the boundary between two media with different dielectric properties. The field of the charge in each medium is different, and the readjustment at the interface is radiation: **transition radiation**.

For a charge crossing from vacuum into a perfect conductor at normal incidence, the picture is simple: the charge $$q$$ approaching the surface at speed $$v$$ and its **image** $$-q$$ approaching from the other side form a dipole that annihilates when the charge arrives. The charge and image are suddenly lost, and the radiation emitted in the vacuum half-space is that of this sudden stopping of the dipole. For $$\gamma\gg1$$ the radiation is concentrated in the forward cone $$\theta\sim1/\gamma$$, and the energy radiated per unit frequency and solid angle, in the non-relativistic estimate, is

$$
\frac{d^2W}{d\omega\,d\Omega}=\frac{q^2}{4\pi^3\epsilon_0c}\,\frac{\beta^2\sin^2\theta}{(1-\beta^2\cos^2\theta)^2}.
$$

For ultrarelativistic particles the total energy radiated by crossing from vacuum into a metal with plasma frequency $$\omega_p$$ is **proportional to $$\gamma$$**: $$W\approx\dfrac{q^2\gamma\,\omega_p}{12\pi\epsilon_0c}$$ (hence a threshold detector that distinguishes particles of the same momentum through their different $$\gamma$$), with typical photon energies in the X-ray range $$\hbar\omega\sim\gamma\hbar\omega_p$$. Since one interface radiates only a small fraction of a photon, practical **transition radiation detectors** use stacks of hundreds of thin foils, with the interference of the successive foils fixing the spectrum, to separate electrons from heavier particles at the same momentum.

## Going deeper

- The **Fourier-spectral derivation** of synchrotron radiation (Jackson §14.6) uses the expansion of the Liénard–Wiechert integral in terms of Airy functions, giving the exact function $$F(\omega/\omega_c)$$ and the angular dependence of the two polarizations. The **Schwinger** formula for the spectrum is the classical limit of a quantum calculation; the quantum corrections are controlled by $$\hbar\omega_c/E$$.
- The **Weizsäcker–Williams method** treats the field of a fast charge as a pulse of equivalent photons, $$dN\propto(\alpha/\pi)\,d\omega/\omega\,\ln(\ldots)$$, which allows one to convert photon cross sections into those for charged particle collisions (Jackson §15.4).
- Coherent emission: when electrons radiate in phase (a bunch shorter than the wavelength), the power scales as $$N^2$$ instead of $$N$$, which is the principle behind free-electron lasers and coherent transition radiation as a bunch-length diagnostic.
- The **Smith–Purcell effect**: a charge passing over a metal grating radiates at $$\lambda=\dfrac d{m}\big(\dfrac1\beta-\cos\theta\big)$$.

## Exercises

1. Show that for $$\gamma\gg1$$ and acceleration along $$\vec v$$, the maximum of $$\sin^2\theta/(1-\beta\cos\theta)^5$$ occurs at $$\theta\approx1/(2\gamma)$$.
2. A $$10$$ GeV electron moves on a circle of radius $$100$$ m. Find the energy lost per turn, and compare it with the energy lost by a $$10$$ GeV proton on the same ring.
3. An undulator with $$\lambda_u=3$$ cm and $$K\ll1$$ is traversed by $$5$$ GeV electrons. Find the wavelength on the axis.
4. A particle of unit charge has $$\beta=0.9$$ in water ($$n=1.33$$). Does it emit Cherenkov light? Find the angle, and the minimum kinetic energy for an electron to radiate.
5. The number of Cherenkov photons per unit length is $$dN/dx=2\pi\alpha\sin^2\theta_c\,\big(\lambda_1^{-1}-\lambda_2^{-1}\big)$$. Estimate it for $$\beta=1$$ in water between $$400$$ and $$700$$ nm.
6. For transition radiation by a slow charge hitting a conductor, $$d^2W/d\omega\,d\Omega$$ is independent of $$\omega$$. What fixes the total energy, and why is there no low-frequency divergence?

<details markdown="1">
<summary>Answers</summary>

1. Put $$\beta\cos\theta\approx(1-\gamma^{-2}/2)(1-\theta^2/2)\approx1-\tfrac12(\gamma^{-2}+\theta^2)$$. Then $$1-\beta\cos\theta\approx\tfrac12(\gamma^{-2}+\theta^2)$$ and $$f=\theta^2/(\gamma^{-2}+\theta^2)^5$$. Setting $$d f/d\theta^2=0$$: $$(\gamma^{-2}+\theta^2)-5\theta^2=0$$ gives $$\theta^2=\gamma^{-2}/4$$, i.e. $$\theta=1/(2\gamma)$$.
2. $$\Delta E=88.5\times10^4/100\ \text{keV}=8.85\times10^{3}$$ keV $$\approx8.9$$ MeV, i.e. $$0.09\%$$ of the energy. For protons, scale by $$(m_e/m_p)^4=8\times10^{-14}$$ at the same energy, so about $$7\times10^{-10}$$ keV per turn (negligible).
3. $$\gamma=5000/0.511=9.8\times10^3$$; $$\lambda=\lambda_u/(2\gamma^2)=0.03/(2\times9.6\times10^7)=1.6\times10^{-10}$$ m $$=1.6$$ Å (X-rays).
4. $$n\beta=1.197>1$$, so yes. $$\cos\theta_c=1/1.197=0.835$$, $$\theta_c=33.4^\circ$$. The threshold $$\beta=1/n=0.752$$, $$\gamma=1.52$$, and so $$T=(\gamma-1)mc^2=0.52\times0.511=0.27$$ MeV.
5. $$\sin^2\theta_c=1-1/1.77=0.435$$. $$\lambda_1^{-1}-\lambda_2^{-1}=(1/400-1/700)\ \text{nm}^{-1}=1.07\times10^{-3}\ \text{nm}^{-1}=1.07\times10^{6}\ \text{m}^{-1}$$. So $$dN/dx=2\pi\times\tfrac1{137}\times0.435\times1.07\times10^6\approx2.1\times10^4\ \text{m}^{-1}$$, about $$210$$ photons per centimetre.
6. The total $$\int d\omega\,d\Omega$$ is a flat spectrum times the bandwidth, so the energy is set by the upper cutoff, $$\omega_{\max}\sim v/a$$ with $$a$$ the length over which the charge and its image are lost (for a real metal, the plasma frequency or the atomic scale). At low frequencies nothing diverges, since the integrand is flat (not $$\propto1/\omega$$) and the bandwidth goes to zero.

</details>
