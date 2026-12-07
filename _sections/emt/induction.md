---
title: "Electromagnetic induction"
layout: course-section
---

## Magnetic flux

The flux of $$\vec B$$ through a surface is $$\Phi_B=\int\vec B\cdot d\vec a$$, which is $$BA\cos\theta$$ for a uniform field through a flat area. Since $$\nabla\cdot\vec B=0$$, the flux through a closed surface is zero, and the flux through a loop is the same for every surface bounded by it.

**Example.** $$\vec B=2xy\,\hat x+3\sin y\,\hat y+5xy\,\hat z$$ through the rectangle $$0\le x\le2$$, $$0\le y\le3$$ in the $$xy$$-plane: only $$B_z$$ contributes, $$\Phi=5\int_0^2x\,dx\int_0^3y\,dy=45$$.

## Faraday's law and Lenz's law

A changing flux through a circuit drives an emf around it:

$$
\mathcal E=\oint\vec E\cdot d\vec l=-\frac{d\Phi_B}{dt},
\qquad
\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}.
$$

The differential form follows from Stokes' theorem for a fixed loop. Units: $$1\ \mathrm{Wb}=1\ \mathrm{V\,s}$$ and $$1\ \mathrm{T}=1\ \mathrm{V\,s/m^2}$$.

**Lenz's law** is the minus sign: the induced current flows so as to oppose the change in flux. A magnet pushed toward a ring is repelled; pulled away, it is attracted. A tangled loose wire in a growing field crumples (less area, less flux); in a shrinking field it opens out into a circle.

### The induced electric field is not conservative

Once $$\nabla\times\vec E\ne0$$, a voltmeter reading depends on where its leads run.

**Example.** A loop contains a $$1\ \Omega$$ and a $$9\ \Omega$$ resistor, joined at points $$P$$ and $$Q$$.

- Driven by a $$1$$ V battery, $$I=0.1$$ A, and $$V_P-V_Q$$ is the same along either side.
- Driven instead by a changing flux with $$\vert d\Phi/dt\vert =1$$ V, again $$I=0.1$$ A. Now $$\int_Q^P\vec E\cdot d\vec l$$ is $$+0.1$$ V through the $$1\ \Omega$$ side and $$-0.9$$ V through the $$9\ \Omega$$ side. Two voltmeters across the same two points read different values.

<div class="eq-demo" data-demo="two-voltmeters"></div>

{% include find-page.html slug="demo-two-voltmeters" %}
*What you are seeing:* Two voltmeters on one pair of points around a changing flux.

*How it works:* the model and the equations behind it are explained on the page [Demo: two voltmeters, one pair of points]({{ found_page.url | relative_url }}).

### A uniform field switched on or off

In a cylindrical region of uniform $$\vec B(t)$$, symmetry makes $$\vec E$$ azimuthal. Then $$E\,2\pi r=\pi r^2\,dB/dt$$:

$$
E=\frac r2\frac{dB}{dt}\quad(r<a),\qquad E=\frac{a^2}{2r}\frac{dB}{dt}\quad(r>a).
$$

Charges respond to this field even where $$\vec B$$ itself is zero.

## Motional emf

A rod of length $$L$$ moving with velocity $$\vec v$$ through $$\vec B$$: charges in it feel $$q\vec v\times\vec B$$, and they pile up until $$qE=qvB$$. The emf is

$$
\mathcal E=\int(\vec v\times\vec B)\cdot d\vec l=[\vec v\ \vec B\ \vec L],
$$

a box product. It vanishes if any two of $$\vec v,\vec B,\vec L$$ are parallel.

**Rotating rod.** A rod spinning at $$\omega$$ about one end in a perpendicular field: $$d\mathcal E=B\omega x\,dx$$, so the potential difference between the ends is $$B\omega L^2/2$$. Between two points at distances $$r_P$$, $$r_Q$$ from the axis it is $$\tfrac{B\omega}{2}(r_P^2-r_Q^2)$$, whatever the shape of the conductor joining them.

### Rods on rails

A rod of mass $$m$$ and length $$l$$ slides on frictionless rails in a perpendicular field $$B$$. The emf is $$Blv$$ and the current feels a force $$BlI$$ opposing the motion.

- **With a resistor $$R$$, pulled by a constant force $$F_0$$**: $$m\dot v=F_0-\dfrac{B^2l^2}{R}v$$. The velocity approaches the terminal value $$v_0=F_0R/B^2l^2$$ as $$v=v_0(1-e^{-t/\tau})$$, with $$\tau=mR/B^2l^2$$.
- **On an incline** of angle $$\theta$$ with vertical $$B$$: replace $$F_0$$ by $$mg\sin\theta$$ and $$Bl$$ by $$Bl\cos\theta$$. Terminal speed $$v_0=mgR\sin\theta/(B^2l^2\cos^2\theta)$$.
- **With a capacitor $$C$$**: $$q=CBlv$$, so $$I=CBl\,\dot v$$. Then $$m\dot v=F_0-B^2l^2C\dot v$$, and the rod accelerates uniformly with $$a=\dfrac{F_0}{m+B^2l^2C}$$. The capacitor acts as extra mass.
- **With an inductor $$L$$**: $$L\dot I=Blv$$ and $$m\dot v=F_0-BlI$$. Differentiating the second, $$\ddot v=-\dfrac{B^2l^2}{mL}v$$. The velocity oscillates at $$\omega=Bl/\sqrt{mL}$$. The inductor acts as a spring.

<div class="eq-demo" data-demo="rod-rails"></div>

{% include find-page.html slug="demo-rod-rails" %}
*What you are seeing:* Rod on rails with R, C or L: compare v(t) in the three cases.

*How it works:* the model and the equations behind it are explained on the page [Demo: a rod on rails with R, C or L]({{ found_page.url | relative_url }}).

## Inductance

The flux through a circuit is proportional to the currents that produce it:

$$
\Phi_1=L_1I_1+MI_2 .
$$

$$L$$ is the **self-inductance** and $$M$$ the **mutual inductance**. They depend only on geometry and the medium, and $$M_{12}=M_{21}$$ (Neumann's formula is symmetric).

- **Solenoid** ($$n$$ turns per length, radius $$R$$, length $$l$$): $$\Phi=(nl)(\mu_0nI)(\pi R^2)$$, so $$L=\mu_0n^2\pi R^2l=\mu_0n^2\times(\text{volume})$$.
- **Coaxial solenoids** (inner $$n_1,R_1$$; outer $$n_2,R_2$$; common length $$l$$): $$M=\mu_0n_1n_2\pi R_1^2l$$. The coupling constant is $$k=M/\sqrt{L_1L_2}=R_1/R_2\le1$$.
- **Long wire and a coplanar rectangle** of sides $$b$$ (away from the wire, from distance $$a$$ to $$a+b$$) and $$c$$ (parallel to it): $$\Phi=\dfrac{\mu_0Ic}{2\pi}\ln\dfrac{a+b}{a}$$, so $$M=\dfrac{\mu_0c}{2\pi}\ln\dfrac{a+b}{a}$$.

The self-induced emf is $$\mathcal E=-L\,dI/dt$$: an inductor behaves like a battery that resists changes in current.

### LR circuits

- **Growth**, with a battery $$V_0$$ switched on: $$L\dot I+IR=V_0$$ gives $$I=\dfrac{V_0}{R}\left(1-e^{-t/\tau}\right)$$, $$\tau=L/R$$.
- **Decay**, with the battery removed: $$I=I_0e^{-t/\tau}$$.

### Magnetic energy

The work done against the back emf is $$dW=LI\,dI$$, so

$$
U=\tfrac12LI^2=\tfrac12\Phi I=\frac{\Phi^2}{2L}.
$$

For a solenoid this is $$\tfrac12\mu_0n^2I^2\times\text{volume}=\dfrac{B^2}{2\mu_0}\times\text{volume}$$. The energy density of a magnetic field is

$$
u_B=\frac{B^2}{2\mu_0},\qquad\text{compare } u_E=\tfrac12\epsilon_0E^2 .
$$

## Going deeper

- The flux rule $$\mathcal E=-d\Phi/dt$$ covers both $$\partial_t\vec B$$ and moving circuits, but it fails for sliding contacts such as the Faraday disc; the safe statement is $$\mathcal E=\oint(\vec E+\vec v\times\vec B)\cdot d\vec l$$ (Feynman Vol. II, §17-2).
- Neumann's formula $$M=\dfrac{\mu_0}{4\pi}\displaystyle\oint\oint\frac{d\vec l_1\cdot d\vec l_2}{\vert \vec r_1-\vec r_2\vert }$$ makes the symmetry $$M_{12}=M_{21}$$ obvious.
- Total magnetic energy can be written $$\tfrac12\int\vec A\cdot\vec J\,d^3r$$ or $$\tfrac1{2\mu_0}\int B^2d^3r$$, just as electrostatic energy is $$\tfrac12\int\rho V$$ or $$\tfrac{\epsilon_0}{2}\int E^2$$.

## Exercises

1. A loop of radius $$1$$ m sits in a perpendicular field $$B=300t^2$$ gauss. Find the emf at $$t=1$$ s.
2. *(PYQ)* $$5\ \Omega$$, $$20$$ H and $$80$$ V are in series, switched on at $$t=0$$. Find $$dI/dt$$ when $$I=12$$ A.
3. *(PYQ)* A rod $$2$$ m long slides on rails at $$90$$ km/h through a perpendicular field of $$0.2$$ G. Find the emf.
4. *(PYQ)* A ring of radius $$1$$ m and resistance $$10\ \Omega$$ spins at $$20\pi$$ rad/s about a diameter in a $$3$$ T field. Find the average power dissipated.
5. A square loop of side $$a$$ and resistance $$R$$ lies in the plane of a long wire, between distances $$a$$ and $$2a$$ from it. The wire carries $$I_0\cos\omega t$$. Find the amplitude of the induced current.
6. A ring of resistance $$R$$ and radius $$a$$ is perpendicular to a field $$B$$, which is then switched off. How much charge flows?
7. An electron sits at radius $$a$$ in a region of uniform field $$B$$, which is switched off. Find its final speed.
8. A ring of charge $$Q$$, mass $$m$$ and radius $$a$$, free to spin, lies in a perpendicular field $$B$$ that is switched off. Find its final angular velocity.
9. A ring of radius $$r$$ containing a capacitor $$C$$ sits in a field with $$dB/dt=-\alpha$$. Find the charge on the capacitor.

<details markdown="1">
<summary>Answers</summary>

1. $$\vert \mathcal E\vert =\pi a^2\,dB/dt=\pi\times600t\times10^{-4}=0.06\pi$$ V at $$t=1$$ s.
2. $$80=5(12)+20\,dI/dt$$, so $$dI/dt=1$$ A/s.
3. $$vBl=25\times0.2\times10^{-4}\times2=1$$ mV.
4. $$\mathcal E_0=BA\omega=60\pi^2$$ V, so $$\langle P\rangle=\mathcal E_0^2/2R=180\pi^4$$ W.
5. $$\Phi=\dfrac{\mu_0aI}{2\pi}\ln2$$, so the amplitude is $$\dfrac{\mu_0aI_0\omega\ln2}{2\pi R}$$.
6. $$q=\Delta\Phi/R=\pi a^2B/R$$, however fast the field is switched off. Reversing the field instead doubles it.
7. The induced field $$E=\tfrac a2\,dB/dt$$ gives an impulse $$e\tfrac a2\Delta B$$, so $$v=\dfrac{eaB}{2m}$$.
8. The angular impulse $$\tfrac12Qa^2B=ma^2\omega$$ gives $$\omega=\dfrac{QB}{2m}$$.
9. The emf $$\pi r^2\alpha$$ is constant, so the capacitor charges to $$Q=C\pi r^2\alpha$$.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
