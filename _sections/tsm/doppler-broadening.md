---
title: Doppler broadening
layout: course-section
---

An atom emits or absorbs light at sharply defined frequencies. Yet the spectral lines from a gas are not infinitely sharp: they have a width, and when the gas is hot and dilute the width is set by the motion of the atoms. Atoms moving towards the observer emit light that is shifted to higher frequencies, atoms moving away to lower ones, and the line we see is the sum over all atoms in the gas. The shape of the line is therefore a *picture of the velocity distribution*. It is the most direct spectroscopic test of the Maxwell distribution, and, read the other way, it is a thermometer that can be used on the atmosphere of a star.

## The Doppler shift

An atom at rest emits light of frequency $\nu_0$. If it moves with velocity component $v_z$ towards the observer ($z$ along the line of sight, positive towards the observer), the observer receives

$$
\nu = \nu_0\left(1 + \frac{v_z}{c}\right) ,
$$

to first order in $v/c$. The shift is positive for an approaching atom and negative for a receding one. At thermal speeds $v/c\sim10^{-6}$, so the first-order formula is accurate, and the second-order (transverse) Doppler shift, of order $v^2/c^2\sim10^{-12}$, is negligible.

Only the component of the velocity *along the line of sight* matters. Motion across the line of sight does not shift the frequency (to first order). This is why the line shape is related to the distribution of one velocity component, a Gaussian, and not to the Maxwell speed distribution.

## The line profile

The fraction of atoms with line-of-sight velocity between $v_z$ and $v_z + dv_z$ is $g(v_z)\,dv_z$, with $g$ the one-dimensional Gaussian of the section on the [Maxwell velocity distribution]({% include section-url.html slug="maxwell-velocity-distribution" %}). Those atoms emit in a band of frequencies around $\nu = \nu_0(1 + v_z/c)$, so $v_z = c(\nu - \nu_0)/\nu_0$, and the intensity at frequency $\nu$ is proportional to $g(v_z)$:

$$
I(\nu)\;\propto\;\exp\left[-\frac{mc^2(\nu - \nu_0)^2}{2k_BT\,\nu_0^2}\right] .
$$

> **Doppler-broadened line.** The line is a Gaussian centred at $\nu_0$, with standard deviation
>
> $$
> \sigma_\nu = \nu_0\sqrt{\frac{k_BT}{mc^2}} ,
> $$
>
> and full width at half maximum (FWHM)
>
> $$
> \Delta\nu = 2\sqrt{2\ln2}\;\sigma_\nu = \nu_0\sqrt{\frac{8k_BT\ln2}{mc^2}} .
> $$

The relative width $\Delta\nu/\nu_0$ is the line-of-sight velocity width divided by the speed of light. Putting in the constants, with $M$ the mass in atomic mass units and $T$ in kelvin,

$$
\frac{\Delta\nu}{\nu_0} = \frac{\Delta\lambda}{\lambda_0} = 7.16\times10^{-7}\sqrt{\frac{T}{M}} .
$$

The same ratio holds for the wavelength width, since $\Delta\lambda/\lambda_0 = \Delta\nu/\nu_0$ for a narrow line.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/kt-doppler.svg' | relative_url }}" alt="Left: three Gaussian curves for the sodium D line at 300, 600 and 1200 kelvin, getting wider as the temperature rises. Right: a Gaussian and a Lorentzian of the same width on a logarithmic scale; the Lorentzian has much heavier tails">
  <figcaption>Left: the Doppler-broadened sodium D line at three temperatures; the width grows as $\sqrt T$. Right: a Gaussian and a Lorentzian line with the same FWHM. The Doppler profile falls off much faster in the wings.</figcaption>
</figure>

### Examples

**Hydrogen in a hot gas.** The H$\alpha$ line ($\lambda_0 = 656.28$ nm) from hydrogen at $10^4$ K, a typical temperature for a nebula, is broadened by

$$
\Delta\lambda = 656.28\ \text{nm}\times7.16\times10^{-7}\sqrt{10^4/1.008} = 0.047\ \text{nm} ,
$$

corresponding to a velocity FWHM of 21 km/s.

**A sodium lamp.** For the sodium D line ($\lambda_0 = 589.0$ nm, $\nu_0 = 5.09\times10^{14}$ Hz, $M = 23$) at 500 K, $\Delta\nu/\nu_0 = 7.16\times10^{-7}\sqrt{500/23} = 3.3\times10^{-6}$, so

$$
\Delta\nu = 1.7\ \text{GHz}, \qquad \Delta\lambda = 2.0\ \text{pm} .
$$

The *natural* width of this line, due to the finite lifetime of the excited state (16 ns), is only about 10 MHz. The Doppler width is more than a hundred times larger, so in a hot, low-pressure gas the line shape is set by the thermal motion.

**Light atoms give broader lines.** At the same temperature, the width scales as $1/\sqrt M$. Hydrogen is $\sqrt{23}\approx4.8$ times broader than sodium and $14$ times broader than mercury (for lines of the same frequency).

## Doppler broadening and other broadening

The Gaussian shape is only part of the story. Three mechanisms broaden spectral lines.

- **Natural broadening** from the finite lifetime $\tau_{\text{life}}$ of the excited state, by the uncertainty principle: a Lorentzian profile of FWHM $\Gamma/2\pi = 1/(2\pi\tau_{\text{life}})$.
- **Pressure (collisional) broadening**: collisions interrupt the emission and shorten the effective lifetime, giving a Lorentzian whose width is proportional to the collision rate, hence to the pressure.
- **Doppler broadening**: a Gaussian, with width proportional to $\sqrt{T/M}$ and independent of pressure.

A Lorentzian line falls off slowly, as $1/(\nu - \nu_0)^2$, whereas a Gaussian falls off exponentially. When both occur, as they do in most real gases, the profile is the convolution of the two, called the **Voigt profile**: its core is Gaussian, controlled by the Doppler width, and its wings are Lorentzian, controlled by the natural and collisional widths. The wings can be seen only when the Gaussian has dropped well below them, as in the logarithmic plot above, and the wings are therefore where the natural and pressure broadening are measured.

## Uses

**Thermometry.** If the broadening is purely thermal, a measurement of $\Delta\nu/\nu_0$ gives the temperature of the gas without any contact with it. This is how the temperatures of stellar atmospheres, plasmas in fusion experiments, and flames are measured. If the observed lines are broader than the thermal width, the excess is attributed to other motion, such as turbulence or rotation; for independent contributions the widths add in quadrature, $\Delta^2 = \Delta_{\text{thermal}}^2 + \Delta_{\text{other}}^2$, and the thermal part has to be separated using lines of atoms of different mass.

**Mass.** For a line of known frequency from a gas of known temperature, the width reveals the mass of the emitter, which is useful for telling apart lines of different isotopes or ions.

**Laser physics.** The gain medium of a helium–neon laser is neon gas at about 400 K. The 632.8 nm line has a Doppler width of 1.5 GHz. A cavity of length 30 cm has modes spaced by $c/2L = 500$ MHz, so about three modes fall inside the gain profile and the laser can run on up to three longitudinal modes at once.

**Doppler-free spectroscopy and laser cooling.** The Doppler width hides finer structure, and a number of techniques get round it. In saturated-absorption spectroscopy, two counter-propagating laser beams interact only with atoms that have almost zero velocity along the beams, and the narrow natural-width feature appears within the broad Doppler profile. In the other direction, one can *use* the Doppler shift: a laser tuned slightly below the atomic resonance is absorbed more by atoms moving towards it, which are slowed down. This laser cooling stops working at a temperature set by the natural width $\Gamma$ of the transition, the Doppler limit $T_D = \hbar\Gamma/2k_B$. For sodium, with $\Gamma/2\pi = 9.8$ MHz, this is about 240 $\mu$K, a million times colder than the sodium lamp above, with a root-mean-square speed of about 0.3 m/s.

## Exercises

1. Starting from the Gaussian profile, show that the FWHM is $2\sqrt{2\ln2}\,\sigma_\nu\approx2.355\,\sigma_\nu$, and that it is equal to the FWHM of the distribution of line-of-sight velocities divided by $c$, times $\nu_0$.
2. The H$\alpha$ line from a hydrogen discharge has a FWHM of 0.030 nm. If the broadening is purely thermal, what is the temperature of the hydrogen?
3. Compare the Doppler widths of the H$\alpha$ lines of hydrogen and deuterium at 300 K. The isotope shift between the two lines (656.28 nm and 656.10 nm) is 0.18 nm. Can the lines be resolved at this temperature?
4. Calculate the Doppler width of the 632.8 nm line of neon ($M = 20.2$) at 400 K and the number of longitudinal modes of a 30 cm laser cavity under it.
5. What temperature would the sodium atoms in the lamp have to be at for the Doppler width to equal the natural width of 10 MHz? Is this a reasonable temperature for a vapour?
6. A star's spectral line is observed to have a width $\Delta\lambda/\lambda = 1.0\times10^{-4}$ for an element of atomic mass $M = 56$ (iron). What is the temperature if the broadening is thermal? Why might this be an overestimate?
7. The Doppler limit for cooling is $T_D = \hbar\Gamma/2k_B$. Calculate it for rubidium with $\Gamma/2\pi = 6.1$ MHz.

<details markdown="1">
<summary>Answers</summary>

1. The Gaussian is half its maximum when $x^2/2\sigma^2 = \ln2$, i.e. $x = \sigma\sqrt{2\ln2}$; the full width is twice this. The velocity distribution has FWHM $2\sqrt{2\ln2}\sqrt{k_BT/m}$, and $\Delta\nu = \nu_0\,\Delta v/c$.
2. $\Delta\lambda/\lambda_0 = 4.57\times10^{-5} = 7.16\times10^{-7}\sqrt{T/1.008}$, so $T = 1.008\times(63.8)^2 = 4100$ K.
3. $\Delta\lambda = 656.28\times7.16\times10^{-7}\sqrt{300/1.008} = 0.0081$ nm for H, and $0.0057$ nm for D (the width scales as $1/\sqrt M$). Both are much smaller than 0.18 nm, so the lines are well resolved. (This resolved isotope shift is how deuterium was first identified, in the Balmer spectrum of hydrogen.)
4. $\Delta\nu = (c/632.8\ \text{nm})\times7.16\times10^{-7}\sqrt{400/20.2} = 4.74\times10^{14}\times3.19\times10^{-6} = 1.5$ GHz. The mode spacing is $c/2L = 500$ MHz, so about three modes.
5. $\Delta\nu/\nu_0 = 10\ \text{MHz}/5.09\times10^{14}\ \text{Hz} = 1.96\times10^{-8}$, so $T = 23\times(1.96\times10^{-8}/7.16\times10^{-7})^2 = 23\times7.5\times10^{-4} = 0.017$ K. That is far too cold for a vapour: sodium would be solid. In a vapour the Doppler width always dominates; one has to cool the atoms with lasers to see the natural width.
6. $T = 56\times(10^{-4}/7.16\times10^{-7})^2 = 56\times(139.7)^2 = 1.1\times10^6$ K. That is far too hot for a stellar photosphere (about $6\times10^3$ K), so most of the width must come from other motions: turbulence, rotation, magnetic splitting and pressure broadening.
7. $T_D = \dfrac{\hbar\times2\pi\times6.1\times10^6}{2k_B} = \dfrac{1.055\times10^{-34}\times3.83\times10^7}{2\times1.381\times10^{-23}} = 1.46\times10^{-4}$ K, about 146 $\mu$K.

</details>
