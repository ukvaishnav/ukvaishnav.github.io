---
title: "Retarded potentials and radiation"
layout: course-section
---

## Retarded potentials

In the Lorenz gauge, $$V$$ and $$\vec A$$ obey wave equations with sources (the section on [potentials and gauge transformations]({{ '/teaching/emt/gauge/' | relative_url }})). Their solutions are the static formulas evaluated at the **retarded time**:

$$
V(\vec r,t)=\frac1{4\pi\epsilon_0}\int\frac{\rho(\vec r',t_r)}{\mathcal R}\,d^3r',\qquad
\vec A(\vec r,t)=\frac{\mu_0}{4\pi}\int\frac{\vec J(\vec r',t_r)}{\mathcal R}\,d^3r',
$$

with $$\mathcal R=\vert \vec r-\vec r'\vert $$ and $$t_r=t-\mathcal R/c$$. News of what the source does travels at $$c$$: the field at $$\vec r$$ now reflects the source as it was when the signal left.

Retarding the fields themselves (rather than the potentials) does **not** work; the correct fields are obtained by differentiating the retarded potentials (Jefimenko's equations).

## Liénard–Wiechert potentials

For a point charge $$q$$ on a trajectory $$\vec w(t)$$, the integrals give

$$
V(\vec r,t)=\frac{1}{4\pi\epsilon_0}\frac{q}{\mathcal R-\vec{\mathcal R}\cdot\vec v/c},\qquad
\vec A(\vec r,t)=\frac{\vec v}{c^2}V(\vec r,t),
$$

where $$\vec{\mathcal R}$$ and $$\vec v$$ are evaluated at the retarded time. The extra factor in the denominator is a geometric effect: an approaching charge "lingers" in the past light cone.

Differentiating gives fields with two parts:

- a **velocity field** that falls as $$1/\mathcal R^2$$, the generalization of Coulomb's law;
- an **acceleration field** that falls as $$1/\mathcal R$$ and is perpendicular to $$\hat{\mathcal R}$$.

Only the acceleration field radiates. Its Poynting vector falls as $$1/\mathcal R^2$$, so the power through a large sphere stays finite. **A charge moving at constant velocity does not radiate**; an accelerated one does.

## The Larmor formula

For $$v\ll c$$, the radiation field of an accelerated charge gives

$$
\frac{dP}{d\Omega}=\frac{\mu_0q^2a^2}{16\pi^2c}\sin^2\theta,\qquad
P=\frac{\mu_0q^2a^2}{6\pi c}=\frac{q^2a^2}{6\pi\epsilon_0c^3},
$$

where $$\theta$$ is measured from $$\vec a$$. Nothing is emitted along the acceleration; the pattern is a doughnut.

At relativistic speed the result is the **Liénard formula**:

$$
P=\frac{\mu_0q^2\gamma^6}{6\pi c}\left(a^2-\left\vert \frac{\vec v\times\vec a}{c}\right\vert ^2\right).
$$

For linear acceleration $$P\propto\gamma^6a^2$$; for circular motion $$P\propto\gamma^4a^2$$. This is why electron synchrotrons lose so much energy.

<div class="eq-demo" data-demo="radiation-kink"></div>

{% include find-page.html slug="demo-radiation-kink" %}
*What you are seeing:* Field lines of a charge that suddenly stops: the radiation kink travelling outward at c.

*How it works:* the model and the equations behind it are explained on the page [Demo: the radiation pulse from a charge that stops]({{ found_page.url | relative_url }}).

## Dipole radiation

**Electric dipole** $$p(t)=p_0\cos\omega t$$, observed in the far zone $$r\gg\lambda\gg d$$ ($$d$$ the size of the source):

$$
\langle\vec S\rangle=\frac{\mu_0p_0^2\omega^4}{32\pi^2c}\frac{\sin^2\theta}{r^2}\hat r,\qquad
\langle P\rangle=\frac{\mu_0p_0^2\omega^4}{12\pi c}.
$$

$$\vec E$$ is along $$\hat\theta$$, $$\vec B$$ along $$\hat\phi$$, and nothing goes out along the dipole axis. The $$\omega^4$$ law is why the sky is blue: air molecules scatter short wavelengths more strongly.

**Magnetic dipole** $$m(t)=m_0\cos\omega t$$:

$$
\langle P\rangle=\frac{\mu_0m_0^2\omega^4}{12\pi c^3}.
$$

For a source of size $$d$$ with charges moving at speed $$v$$, $$m_0/p_0\sim v$$, so magnetic dipole radiation is weaker by $$(v/c)^2$$.

**Radiation resistance.** A short antenna of length $$d$$ fed by $$I_0\cos\omega t$$ radiates as if it were a resistor

$$
R=\frac{2\pi}3\sqrt{\frac{\mu_0}{\epsilon_0}}\left(\frac d\lambda\right)^2\approx789\left(\frac d\lambda\right)^2\ \Omega .
$$

<img src="{{ '/assets/images/emt/dipole-radiation-pattern.svg' | relative_url }}" alt="Polar plot of the radiated power per unit solid angle of an oscillating dipole along the vertical axis: two lobes in the horizontal plane and zero along the axis.">

*Angular distribution of dipole radiation: none along the dipole axis, a maximum perpendicular to it.*

## Radiation reaction

Energy radiated must come from the charge, so a radiating charge feels a recoil force. For periodic or bounded motion, balancing it against the Larmor power gives the **Abraham–Lorentz force**

$$
\vec F_{\text{rad}}=\frac{\mu_0q^2}{6\pi c}\dot{\vec a}.
$$

## Going deeper

- The Abraham–Lorentz equation has runaway and pre-accelerating solutions. It is only trustworthy as a small correction; the Landau–Lifshitz form avoids the pathologies (Jackson Ch. 16).
- Multipole radiation in general: each multipole of order $$l$$ radiates with angular pattern set by vector spherical harmonics, with power down by $$(kd)^{2l}$$ (Jackson Ch. 9).
- Synchrotron radiation is beamed into a cone of half-angle $$\sim1/\gamma$$ and spread up to the critical frequency $$\sim\gamma^3\omega_0$$ (Jackson Ch. 14).

## Exercises

1. *Classical collapse of hydrogen.* An electron circles a proton at $$a_0=0.529$$ Å. Find the power it radiates, and how long it would take to spiral into the nucleus.
2. An electron in a linear accelerator gains $$10$$ MeV/m. What fraction of the input power is radiated?
3. A charge oscillates as $$z=d\cos\omega t$$. Find the average power radiated, and the factor by which it changes if $$\omega$$ is doubled.
4. A non-relativistic electron circles in a $$1$$ T field. Find the time scale on which it loses its kinetic energy by radiation.
5. An electric dipole $$p_0$$ and a magnetic dipole $$m_0$$ oscillate at the same frequency. Find the ratio of the powers they radiate.
6. Does a charge moving with constant velocity radiate?

<details markdown="1">
<summary>Answers</summary>

1. $$a=e^2/4\pi\epsilon_0ma_0^2\approx9\times10^{22}$$ m/s², so Larmor gives $$P\approx4.7\times10^{-8}$$ W. As it spirals in, $$E=-e^2/8\pi\epsilon_0r$$ and $$P\propto r^{-4}$$. Integrating $$dE/dt=-P$$ from $$a_0$$ to $$0$$,
   $$
   t=\frac{\vert E(a_0)\vert }{3P(a_0)}\approx1.6\times10^{-11}\ \mathrm s .
   $$
2. $$F=1.6\times10^{-12}$$ N, so $$a=F/m$$. The ratio of $$q^2a^2/6\pi\epsilon_0c^3$$ to $$Fc$$ is about $$4\times10^{-14}$$: radiation loss in a linac is negligible.
3. $$\langle P\rangle=\mu_0q^2d^2\omega^4/12\pi c$$; doubling $$\omega$$ multiplies it by $$16$$.
4. $$K\propto e^{-t/t_0}$$ with $$t_0=3\pi\epsilon_0m^3c^3/e^4B^2\approx2.6$$ s.
5. $$P_m/P_e=(m_0/p_0c)^2$$.
6. No. Its field has only the $$1/\mathcal R^2$$ part, whose flux through a large sphere vanishes.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
