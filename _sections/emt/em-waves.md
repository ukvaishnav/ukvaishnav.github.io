---
title: "Waves in vacuum and dielectrics"
layout: course-section
---

## The wave equation

In vacuum ($$\rho=0$$, $$\vec J=0$$) Maxwell's equations are

$$
\nabla\cdot\vec E=0,\quad \nabla\cdot\vec B=0,\quad
\nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\quad
\nabla\times\vec B=\mu_0\epsilon_0\frac{\partial\vec E}{\partial t}.
$$

Take the curl of the last one. With $$\nabla\times(\nabla\times\vec B)=\nabla(\nabla\cdot\vec B)-\nabla^2\vec B=-\nabla^2\vec B$$ and Faraday's law,

$$
\nabla^2\vec B=\mu_0\epsilon_0\frac{\partial^2\vec B}{\partial t^2},
\qquad\text{and likewise}\qquad
\nabla^2\vec E=\mu_0\epsilon_0\frac{\partial^2\vec E}{\partial t^2}.
$$

Both fields obey the wave equation with speed $$c=1/\sqrt{\mu_0\epsilon_0}\approx3\times10^8$$ m/s. Maxwell recognized this number as the measured speed of light.

## Plane waves

Use complex notation, $$\vec E=\mathrm{Re}\,\tilde{\vec E}$$ with

$$
\tilde{\vec E}=\vec E_0\,e^{i(\vec k\cdot\vec r-\omega t)} .
$$

On such a wave, $$\nabla\to i\vec k$$ and $$\partial_t\to-i\omega$$. The wave equation becomes $$k^2=\omega^2/c^2$$:

$$
\omega=kc,\qquad k=\frac{2\pi}{\lambda},\qquad \omega=\frac{2\pi}{T},\qquad \lambda\nu=c .
$$

A relation $$\omega(k)$$ is a **dispersion relation**. From it,

- the **phase velocity** is $$v_p=\omega/k$$;
- the **group velocity** is $$v_g=d\omega/dk=v_p-\lambda\,\dfrac{dv_p}{d\lambda}$$.

In vacuum $$v_p=v_g=c$$: there is no dispersion.

## Transversality and the right-handed triad

The divergence equations give $$\vec k\cdot\vec E_0=0$$ and $$\vec k\cdot\vec B_0=0$$: both fields oscillate perpendicular to the direction of travel. Faraday's law gives $$\vec k\times\vec E_0=\omega\vec B_0$$, so

$$
\vec B_0=\frac1c\,\hat k\times\vec E_0,\qquad B_0=\frac{E_0}{c}.
$$

$$\hat k$$, $$\hat E$$, $$\hat B$$ form a right-handed set: $$\hat k=\hat E\times\hat B$$, and $$\vec E$$ and $$\vec B$$ are in phase. The Poynting vector points along $$\hat k$$ (the section on [energy and momentum of the field]({{ '/teaching/emt/conservation-laws/' | relative_url }})).

<div class="eq-demo" data-demo="plane-wave-3d"></div>

{% include find-page.html slug="demo-plane-wave-3d" %}
*What you are seeing:* A plane wave in 3D: E, B and k, with adjustable direction and polarization.

*How it works:* the model and the equations behind it are explained on the page [Demo: a plane wave and its polarization]({{ found_page.url | relative_url }}).

## Polarization

The **plane of polarization** contains $$\vec k$$ and $$\vec E$$. Superpose two waves along $$z$$:

$$
\vec E=a\cos(\omega t-kz)\,\hat x+b\cos(\omega t-kz+\delta)\,\hat y .
$$

Eliminating $$t$$, the tip of $$\vec E$$ at fixed $$z$$ traces

$$
\left(\frac{E_x}{a}\right)^2+\left(\frac{E_y}{b}\right)^2-2\frac{E_x}{a}\frac{E_y}{b}\cos\delta=\sin^2\delta ,
$$

an ellipse tilted at $$\theta=\tfrac12\tan^{-1}(\tan2\alpha\cos\delta)$$, with $$\tan\alpha=b/a$$.

- $$\delta=0$$ or $$\pi$$: **linear** (plane) polarization along $$a\hat x\pm b\hat y$$.
- $$\delta=\pm\pi/2$$ and $$a=b$$: **circular** polarization.
- Anything else: **elliptical** polarization.

The sense of rotation (left or right circular) is found by plotting $$\vec E$$ at two successive times, for example $$\omega t-kz=0$$ and $$\pi/4$$.

## Waves in a linear dielectric

Without free charges or currents, $$\nabla\cdot\vec D=0$$ and $$\nabla\times\vec H=\partial\vec D/\partial t$$, with $$\vec D=\epsilon\vec E$$, $$\vec H=\vec B/\mu$$. Everything above carries over with $$\mu_0\epsilon_0\to\mu\epsilon$$:

$$
v=\frac1{\sqrt{\mu\epsilon}}=\frac cn,\qquad n=\sqrt{\mu_r\epsilon_r}\approx\sqrt{\epsilon_r}
$$

for most non-magnetic materials. The wave is still transverse, and $$\vec k\times\vec H_0=-\omega\vec D_0$$ gives $$H_0=\epsilon vE_0$$.

The **wave impedance** is the ratio of the field amplitudes:

$$
Z=\frac{E_0}{H_0}=\sqrt{\frac{\mu}{\epsilon}},\qquad
Z_{\text{vac}}=\sqrt{\frac{\mu_0}{\epsilon_0}}=120\pi\approx377\ \Omega,\qquad
Z\approx\frac{Z_{\text{vac}}}{n}.
$$

## Going deeper

- At normal incidence on an interface, reflection works exactly like reflection at a junction of two transmission lines, with $$Z_0$$ replaced by $$\eta=\sqrt{\mu/\epsilon}$$: $$\Gamma=(n_1-n_2)/(n_1+n_2)$$ (the section on [transmission lines]({{ '/teaching/emt/transmission-lines/' | relative_url }})).
- At oblique incidence, the boundary conditions give Snell's law, the Fresnel coefficients and Brewster's angle (Griffiths §9.3, Jackson §7.3).
- In a dispersive medium the group velocity carries energy and information; the phase velocity can exceed $$c$$ without violating relativity (the section on [waves in conductors and plasmas]({{ '/teaching/emt/conductors-plasma/' | relative_url }})).
- Any field in vacuum is a superposition of plane waves (a Fourier integral). Gaussian beams, which describe laser light, are the simplest localized solutions.

## Exercises

1. $$\vec E=10\sin(5x+12y-\omega t)\,\hat z$$ V/m, with $$x,y$$ in nm. Find the wavelength and $$\omega$$.
2. $$\vec E=E_0\hat z\cos\!\left(\tfrac k2(x-\sqrt3y)-\omega t\right)$$. Along which direction does $$\vec B$$ oscillate?
3. $$\vec E=30\pi\,\hat x\,e^{i(\omega t+kz)}$$ V/m and $$\vec H=H_0\hat y\,e^{i(\omega t+kz)}$$ in vacuum. Find $$H_0$$.
4. In vacuum, $$\partial_yE=-\partial_tB$$ and $$\partial_yB=-\tfrac{1}{c^2}\partial_tE$$. Which choice fits: (A) $$\vec E=E\hat x$$, $$\vec B=B\hat y$$, $$\vec k=k\hat z$$; (B) $$\vec E=E\hat x$$, $$\vec B=B\hat z$$, $$\vec k=-k\hat y$$; (C) $$\vec E=E\hat x$$, $$\vec B=-B\hat z$$, $$\vec k=k\hat y$$; (D) $$\vec E=-E\hat x$$, $$\vec B=-B\hat z$$, $$\vec k=-k\hat x$$?
5. Find the intensity of $$\vec E=(p\hat x+q\hat y)e^{i\omega(t-z/c)}$$.
6. $$\vec E=(\hat x+\hat y)E_0e^{i(\omega t-\vec k\cdot\vec r)}$$ and $$\vec B=(\hat x-\hat y-\hat z)B_0e^{i(\omega t-\vec k\cdot\vec r)}$$. Find $$\langle\vec S\rangle$$ and the relation between $$E_0$$ and $$B_0$$.
7. State the polarization of (a) $$\tfrac{\sqrt3}{2}\cos(\omega t-kz)\hat x+\tfrac12\cos(\omega t-kz+\pi/4)\hat y$$; (b) $$E_0\sin(kz-\omega t+\pi/3)\hat x+\tfrac{E_0}{\sqrt2}\sin(kz-\omega t-\pi/6)\hat y$$.
8. A medium has $$n(\lambda)=n_0+a/\lambda^2-b/\lambda^4$$. At what wavelength are the group and phase velocities equal?

<details markdown="1">
<summary>Answers</summary>

1. $$k=\sqrt{5^2+12^2}=13\ \mathrm{nm^{-1}}$$, so $$\lambda=2\pi/13$$ nm and $$\omega=kc\approx3.9\times10^{18}$$ rad/s.
2. $$\hat k=\tfrac12\hat x-\tfrac{\sqrt3}2\hat y$$, so $$\hat B=\hat k\times\hat z=-\tfrac{\sqrt3}{2}\hat x-\tfrac12\hat y$$.
3. $$H_0=E_0/Z_{\text{vac}}=30\pi/120\pi=0.25$$ A/m.
4. C. Faraday's law gives $$\partial_yE_x=\partial_tB_z$$, matching the first equation with $$B_z=-B$$; the direction of travel is $$\hat x\times(-\hat z)=\hat y$$.
5. $$\tfrac12\epsilon_0c(p^2+q^2)$$.
6. $$\langle\vec S\rangle=\dfrac{1}{2\mu_0}\mathrm{Re}(\vec E\times\vec B^*)=\dfrac{E_0B_0}{2\mu_0}(-\hat x+\hat y-2\hat z)$$. The amplitudes are $$\sqrt2E_0$$ and $$\sqrt3B_0$$, so $$\sqrt2E_0=c\sqrt3B_0$$.
7. (a) Elliptical. (b) The phase difference is $$\pi/2$$ but the amplitudes differ: elliptical.
8. Where $$dn/d\lambda=0$$: $$-2a/\lambda^3+4b/\lambda^5=0$$, so $$\lambda=\sqrt{2b/a}$$.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
