---
title: "Waves in conductors and plasmas"
layout: course-section
---

## Plasmas

A plasma is a gas of free ions and electrons, neutral on average. If the electrons are pushed sideways by a field, the exposed ions pull them back and they oscillate. The heavy ions hardly move, so only the electrons matter.

### Conductivity of a plasma

Take $$\vec E=\vec E(\vec r)e^{-i\omega t}$$ and ignore collisions. Newton's law $$m\dot{\vec v}=q\vec E$$ gives

$$
-i\omega m\vec v=q\vec E\;\Rightarrow\;\vec v=\frac{iq}{m\omega}\vec E .
$$

The velocity lags the field by $$\pi/2$$. With $$n$$ electrons per unit volume, $$\vec J=nq\vec v=\sigma(\omega)\vec E$$ with

$$
\sigma(\omega)=i\,\frac{nq^2}{m\omega},
$$

which is purely imaginary: the current is out of phase with the field and, on average, absorbs no energy.

### Dispersion relation

With $$\rho\approx0$$ and $$\vec J=\sigma\vec E$$, the curl of Faraday's law gives

$$
\left(\nabla^2-\frac1{c^2}\frac{\partial^2}{\partial t^2}\right)\vec E=\mu_0\sigma\frac{\partial\vec E}{\partial t}.
$$

For a plane wave $$e^{i(\vec k\cdot\vec r-\omega t)}$$,

$$
k^2=\frac{\omega^2}{c^2}\left(1-\frac{\omega_p^2}{\omega^2}\right),\qquad
\omega_p=\sqrt{\frac{nq^2}{m\epsilon_0}} ,
$$

where $$\omega_p$$ is the **plasma frequency**.

- **$$\omega>\omega_p$$**: $$k$$ is real and the wave propagates. The plasma is transparent.
- **$$\omega<\omega_p$$**: $$k=i\beta$$ is imaginary, so $$\vec E\propto e^{-\beta z}e^{-i\omega t}$$. The field dies off over the penetration depth

$$
d=\frac1\beta=\frac{c}{\sqrt{\omega_p^2-\omega^2}} ,
$$

and the wave is reflected.

For $$\omega>\omega_p$$,

$$
v_p=\frac{c}{\sqrt{1-\omega_p^2/\omega^2}}>c,\qquad
v_g=c\sqrt{1-\omega_p^2/\omega^2}<c,\qquad v_pv_g=c^2 .
$$

The phase velocity exceeds $$c$$, but energy travels at $$v_g<c$$.

<div class="eq-demo" data-demo="plasma-slab"></div>

{% include find-page.html slug="demo-plasma-slab" %}
*What you are seeing:* A wave hitting a plasma slab: vary ω across ω_p and watch transmission turn into reflection.

*How it works:* the model and the equations behind it are explained on the page [Demo: a wave hitting a plasma slab]({{ found_page.url | relative_url }}).

<img src="{{ '/assets/images/emt/plasma-dispersion.svg' | relative_url }}" alt="Left: the dielectric function of a plasma against frequency, negative below the plasma frequency. Right: the dispersion relation of waves in a plasma, lying above the light line and with a cutoff at the plasma frequency.">

*Left, the dielectric function; right, the dispersion relation $$\omega^2=\omega_p^2+c^2k^2$$ compared with the vacuum light line.*

## Conductors

In an ohmic conductor $$\vec J=\sigma\vec E$$ with real $$\sigma$$, and any free charge inside disappears quickly, so $$\rho=0$$. The same steps give

$$
\left(\nabla^2-\frac1{c^2}\frac{\partial^2}{\partial t^2}\right)\vec E=\mu\sigma\frac{\partial\vec E}{\partial t},
\qquad
k=\frac\omega c\sqrt{1+\frac{i\sigma}{\epsilon\omega}}=\alpha+i\beta
$$

(with $$c\to1/\sqrt{\mu\epsilon}$$ for the medium). A wave along $$z$$ is

$$
\vec E=\vec E_0\,e^{-\beta z}\,e^{i(\alpha z-\omega t)} :
$$

a travelling wave whose amplitude decays. The **skin depth** is $$d=1/\beta$$.

Squaring $$k$$ and separating real and imaginary parts,

$$
\alpha=\frac\omega c\left[\frac12\left(\sqrt{1+\left(\frac{\sigma}{\epsilon\omega}\right)^2}+1\right)\right]^{1/2},\qquad
\beta=\frac\omega c\left[\frac12\left(\sqrt{1+\left(\frac{\sigma}{\epsilon\omega}\right)^2}-1\right)\right]^{1/2}.
$$

The ratio $$\sigma/\epsilon\omega$$ compares the conduction current with the displacement current.

**Poor conductor** (or high frequency), $$\sigma/\epsilon\omega\ll1$$:

$$
\alpha\approx\frac\omega c,\qquad \beta\approx\frac\sigma2\sqrt{\frac\mu\epsilon},\qquad d\approx\frac2\sigma\sqrt{\frac\epsilon\mu},
$$

independent of frequency.

**Good conductor** (or low frequency), $$\sigma/\epsilon\omega\gg1$$:

$$
\alpha\approx\beta\approx\sqrt{\frac{\sigma\mu\omega}{2}},\qquad
d=\sqrt{\frac{2}{\sigma\mu\omega}},\qquad
k\approx\sqrt{\sigma\mu\omega}\,e^{i\pi/4}.
$$

### Phase and impedance

Faraday's law still gives $$\vec B_0=(k/\omega)\,\hat z\times\vec E_0$$, but now $$k$$ is complex.

- In a good conductor $$\vec B$$ lags $$\vec E$$ by $$\pi/4$$, and it is much larger relative to $$\vec E$$ than in vacuum: the field is mostly magnetic.
- In a poor conductor the two are nearly in phase.

The wave impedance is $$Z=E_0/H_0=\mu\omega/k$$:

$$
Z_{\text{good}}=\sqrt{\frac{\mu\omega}{2\sigma}}\,(1-i),\qquad Z_{\text{poor}}\approx\sqrt{\frac\mu\epsilon}.
$$

A good conductor's impedance is tiny compared with $$377\ \Omega$$, which is why metals reflect almost all incident light.

## Going deeper

- With collisions at rate $$\gamma$$, the free-electron conductivity becomes $$\sigma=\dfrac{nq^2}{m(\gamma-i\omega)}$$ (Drude model). It reduces to the plasma result for $$\omega\gg\gamma$$ and to a real DC conductivity for $$\omega\ll\gamma$$. Metals become transparent in the ultraviolet, above their plasma frequency.
- In a magnetized plasma, left and right circular polarizations travel at different speeds (Faraday rotation), and the dispersion relation gains resonances at the cyclotron frequency (Jackson §7.6).
- At very low temperature, the anomalous skin effect replaces Ohm's law when the electron mean free path exceeds the skin depth.

## Exercises

1. Find the skin depth of copper ($$\sigma\approx6\times10^7$$ S/m) at $$1$$ MHz and at $$50$$ Hz.
2. The ionosphere has $$n\sim10^{12}$$ electrons per m³. Find its plasma frequency, and say which radio signals it reflects.
3. In a plasma, what happens to $$v_p$$ and $$v_g$$ as $$\omega\to\omega_p$$?
4. In a good conductor, what is the phase difference between $$\vec E$$ and $$\vec B$$?
5. By what factor does a wave in a good conductor decay over one wavelength?

<details markdown="1">
<summary>Answers</summary>

1. $$d=\sqrt{2/\sigma\mu_0\omega}\approx65\ \mu$$m at $$1$$ MHz and $$\approx9$$ mm at $$50$$ Hz, so making a mains conductor much thicker than about a centimetre gains little.
2. $$f_p=\omega_p/2\pi=\dfrac{1}{2\pi}\sqrt{ne^2/m\epsilon_0}\approx9$$ MHz. Lower-frequency signals (AM, shortwave) reflect and travel beyond the horizon; FM and satellite signals pass through.
3. $$v_pv_g=c^2$$, so $$v_g\to0$$ and $$v_p\to\infty$$.
4. $$\vec B$$ lags $$\vec E$$ by $$45^\circ$$.
5. $$\alpha=\beta$$, so over one wavelength $$2\pi/\alpha$$ the amplitude falls by $$e^{-2\pi}\approx2\times10^{-3}$$.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
