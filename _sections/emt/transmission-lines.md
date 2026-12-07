---
title: "Transmission lines"
layout: course-section
---

In the section on [AC circuits]({{ '/teaching/emt/ac-circuits/' | relative_url }}) a circuit was "lumped": the current was the same all along a wire, and the voltage across an element was the same at every instant. That fails once the circuit is comparable in size to the wavelength $$\lambda=c/f$$: about $$6000$$ km at mains frequency, but $$30$$ cm at $$1$$ GHz. A pair of conductors then behaves as a **transmission line** that carries waves of voltage and current. This section treats the line with circuit theory first, then shows where its waves come from in Maxwell's equations.

## The distributed model

Take two long parallel conductors (a coaxial cable, a twin lead, a strip over a ground plane). Per unit length the line has

- series resistance $$R$$ and inductance $$L$$, from the conductors;
- shunt capacitance $$C$$ and conductance $$G$$, from the insulator between them.

Model a short piece $$\Delta x$$ as $$R\Delta x$$ and $$L\Delta x$$ in series, followed by $$C\Delta x$$ and $$G\Delta x$$ across the line. Kirchhoff's laws for the piece give, as $$\Delta x\to0$$, the **telegrapher's equations**:

$$
-\frac{\partial V}{\partial x}=RI+L\frac{\partial I}{\partial t},\qquad
-\frac{\partial I}{\partial x}=GV+C\frac{\partial V}{\partial t}.
$$

The first says the voltage drops along the line because of the series elements; the second says current leaks across the line through the shunt elements.

<div class="eq-demo" data-demo="lc-ladder"></div>

{% include find-page.html slug="demo-lc-ladder" %}
*What you are seeing:* A ladder of L–C cells: watch a step travel down it, and see the speed approach $$1/\sqrt{LC}$$ as the cells get finer.

*How it works:* the model and the equations behind it are explained on the page [Demo: a ladder of L–C cells]({{ found_page.url | relative_url }}).

<img src="{{ '/assets/images/emt/tl-lumped-cell.svg' | relative_url }}" alt="A length of two-conductor line modelled as a series inductance and resistance per unit length, with a shunt capacitance and conductance between the conductors.">

*The distributed model: a short length $$\Delta z$$ of line behaves like these four elements.*

## The lossless line

With $$R=G=0$$, eliminating $$I$$ gives

$$
\frac{\partial^2V}{\partial x^2}=LC\,\frac{\partial^2V}{\partial t^2},
$$

and the same for $$I$$. The general solution is d'Alembert's,

$$
V(x,t)=f(x-ut)+g(x+ut),\qquad u=\frac1{\sqrt{LC}},
$$

a wave of any shape moving right plus one moving left, both at speed $$u$$ and without change of shape.

Put $$V=f(x-ut)$$ into $$-\partial_xV=L\,\partial_tI$$: it gives $$I=f/(Lu)=f/Z_0$$. For a left-moving wave the sign flips. So

$$
I(x,t)=\frac{1}{Z_0}\Big[f(x-ut)-g(x+ut)\Big],\qquad Z_0=\sqrt{\frac LC}.
$$

The **characteristic impedance** $$Z_0$$ is the ratio $$V/I$$ for a single travelling wave. It is real for a lossless line, so an infinitely long line looks to its source exactly like a resistor $$Z_0$$, even though it contains no resistance. The power fed in, $$V^2/Z_0$$, travels away and never comes back.

### Energy in a travelling wave

The energy per unit length is $$\tfrac12CV^2+\tfrac12LI^2$$. With $$I=V/Z_0$$ the two terms are equal, just as $$\tfrac12\epsilon_0E^2=B^2/2\mu_0$$ in a plane wave. The power is $$P=VI=V^2/Z_0$$, and it equals (energy per length)$$\times u$$.

## Common lines

For every line made of two perfect conductors in a uniform insulator ($$\mu$$, $$\epsilon$$), it turns out that $$LC=\mu\epsilon$$, so $$u=1/\sqrt{\mu\epsilon}=c/n$$ whatever the cross-section (see *Going deeper*). Only $$Z_0$$ depends on the geometry.

- **Coaxial cable**, inner radius $$a$$, outer radius $$b$$:
  $$
  C=\frac{2\pi\epsilon}{\ln(b/a)},\quad L=\frac{\mu}{2\pi}\ln\frac ba,\quad
  Z_0=\frac{1}{2\pi}\sqrt{\frac\mu\epsilon}\,\ln\frac ba\approx\frac{60\ \Omega}{\sqrt{\epsilon_r}}\ln\frac ba .
  $$
- **Parallel plates** of width $$w$$ and separation $$d\ll w$$:
  $$
  C=\frac{\epsilon w}{d},\quad L=\frac{\mu d}{w},\quad Z_0=\frac dw\sqrt{\frac\mu\epsilon}.
  $$
- **Two wires** of radius $$a$$ with centres $$D$$ apart:
  $$
  C=\frac{\pi\epsilon}{\cosh^{-1}(D/2a)},\quad L=\frac\mu\pi\cosh^{-1}\frac D{2a},\quad
  Z_0\approx\frac{120\ \Omega}{\sqrt{\epsilon_r}}\ln\frac Da\quad(D\gg a).
  $$

Because $$Z_0$$ depends only on a logarithm or a ratio, practical lines cluster around $$50$$–$$300\ \Omega$$.

## Reflection at a load

A line of impedance $$Z_0$$ ends in a load $$Z_L$$. Work at one frequency with time dependence $$e^{i\omega t}$$ and put the load at $$x=0$$:

$$
\tilde V(x)=V_+\left(e^{-i\beta x}+\Gamma_Le^{i\beta x}\right),\qquad
\tilde I(x)=\frac{V_+}{Z_0}\left(e^{-i\beta x}-\Gamma_Le^{i\beta x}\right),\qquad \beta=\frac\omega u .
$$

At the load $$\tilde V/\tilde I=Z_L$$, which fixes the **reflection coefficient**:

$$
\Gamma_L=\frac{Z_L-Z_0}{Z_L+Z_0}.
$$

- **Matched load**, $$Z_L=Z_0$$: $$\Gamma_L=0$$. The load absorbs everything; the line behaves as if it went on forever.
- **Open circuit**, $$Z_L\to\infty$$: $$\Gamma_L=+1$$. The current must vanish at the end, so the reflected voltage adds: the voltage at the end doubles.
- **Short circuit**, $$Z_L=0$$: $$\Gamma_L=-1$$. The voltage must vanish, so the wave comes back inverted.
- **Resistive load**: $$\Gamma_L$$ is real, between $$-1$$ and $$1$$. **Reactive load**: $$\vert \Gamma_L\vert =1$$, total reflection with a phase shift.

The voltage just past the junction is $$(1+\Gamma_L)V_+$$, so the **transmission coefficient** is $$\tau=1+\Gamma_L=2Z_L/(Z_L+Z_0)$$. It can exceed $$1$$; energy is still conserved because the current is smaller. The same formulas hold where one line ($$Z_1$$) joins another ($$Z_2$$): $$\Gamma=(Z_2-Z_1)/(Z_2+Z_1)$$.

**Power.** The incident power is $$\vert V_+\vert ^2/2Z_0$$. A fraction $$\vert \Gamma_L\vert ^2$$ is reflected and $$1-\vert \Gamma_L\vert ^2$$ reaches the load.

## Standing waves

The incident and reflected waves interfere:

$$
\vert \tilde V(x)\vert =\vert V_+\vert \,\left\vert 1+\Gamma_Le^{2i\beta x}\right\vert  .
$$

$$\vert \tilde V\vert $$ swings between $$\vert V_+\vert (1+\vert \Gamma_L\vert )$$ and $$\vert V_+\vert (1-\vert \Gamma_L\vert )$$. Neighbouring maxima are $$\lambda/2$$ apart, and a maximum and the next minimum $$\lambda/4$$ apart. The **voltage standing-wave ratio** is

$$
S=\frac{\vert V\vert _{\max}}{\vert V\vert _{\min}}=\frac{1+\vert \Gamma_L\vert }{1-\vert \Gamma_L\vert },\qquad 1\le S<\infty .
$$

For a real load, $$Z_L>Z_0$$ puts a voltage maximum at the load and $$Z_L<Z_0$$ a minimum. Measuring $$S$$ and the position of the first minimum (with a slotted line, historically) determines $$Z_L$$.

<div class="eq-demo" data-demo="standing-wave"></div>

{% include find-page.html slug="demo-standing-wave" %}
*What you are seeing:* Standing-wave envelope on a line: drag the load impedance and watch Γ, the VSWR and the minima move.

*How it works:* the model and the equations behind it are explained on the page [Demo: standing waves and the reflection coefficient]({{ found_page.url | relative_url }}).

## Input impedance

Seen from a distance $$l$$ before the load, the line and load together look like

$$
Z_{\text{in}}=Z_0\,\frac{Z_L+iZ_0\tan\beta l}{Z_0+iZ_L\tan\beta l}.
$$

A length of line is an impedance transformer. Special cases:

- **Half-wave line**, $$l=\lambda/2$$: $$Z_{\text{in}}=Z_L$$. The load is repeated.
- **Quarter-wave line**, $$l=\lambda/4$$: $$Z_{\text{in}}=Z_0^2/Z_L$$. A short looks open, an open looks short, a capacitive load looks inductive.
- **Shorted stub**: $$Z_{\text{in}}=iZ_0\tan\beta l$$, an inductor for $$l<\lambda/4$$.
- **Open stub**: $$Z_{\text{in}}=-iZ_0\cot\beta l$$, a capacitor for $$l<\lambda/4$$.

At microwave frequencies, stubs replace lumped coils and capacitors.

## Matching

Reflections waste power, distort signals and can damage transmitters, so a load is usually **matched** to the line.

- **Quarter-wave transformer.** To join a real $$Z_a$$ to a real $$Z_b$$, insert a $$\lambda/4$$ section of impedance $$\sqrt{Z_aZ_b}$$. It works exactly at one frequency.
- **Stub matching.** At a suitable distance from the load, the real part of the line's admittance equals $$1/Z_0$$. A shunt stub placed there cancels the remaining imaginary part.

## Pulses and the bounce diagram

Switch a source $$V_s$$ with internal resistance $$R_s$$ onto a lossless line of length $$\ell$$ (one-way delay $$T=\ell/u$$) ending in $$R_L$$.

1. At $$t=0$$ the source sees only $$Z_0$$, so it launches $$V_1=V_s\dfrac{Z_0}{R_s+Z_0}$$.
2. At $$t=T$$ the wave reaches the load and $$\Gamma_LV_1$$ heads back.
3. At $$t=2T$$ that reaches the source, and $$\Gamma_s\Gamma_LV_1$$ heads out again, with $$\Gamma_s=(R_s-Z_0)/(R_s+Z_0)$$.

The voltage at any point is the running sum of the waves that have passed it. The sum is a geometric series that converges to the DC answer $$V_sR_L/(R_s+R_L)$$. If either end is matched, the line settles after a single round trip.

**Example.** $$V_s=12$$ V, $$R_s=100\ \Omega$$, $$Z_0=50\ \Omega$$, $$R_L=200\ \Omega$$. Then $$V_1=4$$ V, $$\Gamma_L=0.6$$, $$\Gamma_s=1/3$$. The load voltage is $$6.4$$ V after $$T$$, $$7.68$$ V after $$3T$$, $$7.94$$ V after $$5T$$, approaching $$8$$ V.

<div class="eq-demo" data-demo="bounce-diagram"></div>

{% include find-page.html slug="demo-bounce-diagram" %}
*What you are seeing:* Bounce diagram: choose the source and load resistances and watch the voltage at each end build up.

*How it works:* the model and the equations behind it are explained on the page [Demo: the bounce diagram]({{ found_page.url | relative_url }}).

## Lossy lines

With $$R$$ and $$G$$ restored, a wave $$e^{i\omega t}$$ varies along the line as $$e^{\mp\gamma x}$$ with

$$
\gamma=\sqrt{(R+i\omega L)(G+i\omega C)}=\alpha+i\beta,\qquad
Z_0=\sqrt{\frac{R+i\omega L}{G+i\omega C}} .
$$

The amplitude decays as $$e^{-\alpha x}$$. For a low-loss line ($$R\ll\omega L$$, $$G\ll\omega C$$),

$$
\alpha\approx\frac{R}{2Z_0}+\frac{GZ_0}{2},\qquad \beta\approx\omega\sqrt{LC}.
$$

In general both $$\alpha$$ and the speed $$\omega/\beta$$ depend on frequency, so a pulse spreads out as it travels. Heaviside noticed that if

$$
\frac RL=\frac GC,
$$

then $$\gamma=\sqrt{RG}+i\omega\sqrt{LC}$$ exactly: every frequency decays at the same rate and travels at the same speed, and pulses keep their shape. This **distortionless line** is why early telephone cables were "loaded" with extra inductance.

## Going deeper

**Lines from Maxwell's equations: the TEM mode.** Look for fields between two perfect conductors of the form $$\vec E=\vec E_t(x,y)e^{i(\omega t-kz)}$$, $$\vec B=\vec B_t(x,y)e^{i(\omega t-kz)}$$, with no $$z$$-components. Maxwell's equations then require

$$
\nabla_t\times\vec E_t=0,\qquad\nabla_t\cdot\vec E_t=0,\qquad k=\omega\sqrt{\mu\epsilon},\qquad \vec B_t=\frac{k}{\omega}\hat z\times\vec E_t .
$$

So $$\vec E_t$$ is a two-dimensional *electrostatic* field in the cross-section: $$\vec E_t=-\nabla_t\Phi$$ with $$\nabla_t^2\Phi=0$$ and each conductor an equipotential. This is the transverse electromagnetic (TEM) mode. Three consequences:

- The speed is $$1/\sqrt{\mu\epsilon}$$ for any cross-section. Writing $$V=\int\vec E_t\cdot d\vec l$$ between the conductors and $$I=\oint\vec H\cdot d\vec l$$ around one of them, the static $$C$$ and $$L$$ per length satisfy $$LC=\mu\epsilon$$ exactly.
- $$V$$ and $$I$$ obey the telegrapher's equations, with $$Z_0=V/I$$. The circuit model is exact for this mode, not an approximation.
- A single hollow conductor cannot carry a TEM wave: a solution of Laplace's equation that is constant on the only boundary is constant everywhere, so $$\vec E_t=0$$. Waveguides need TE or TM modes, which have a cutoff frequency (the section on [waveguides and cavities]({{ '/teaching/emt/waveguides/' | relative_url }}); Jackson §8.2–8.4).

The energy does not travel in the copper. $$\vec S=\vec E\times\vec H$$ is non-zero only in the insulator, and integrating it over the cross-section gives exactly $$VI$$ (the section on [energy and momentum of the field]({{ '/teaching/emt/conservation-laws/' | relative_url }})).

**Losses from the fields.** Finite conductivity makes the fields penetrate the conductors by a skin depth $$\delta$$ (the section on [waves in conductors and plasmas]({{ '/teaching/emt/conductors-plasma/' | relative_url }})), giving $$R\approx\dfrac{1}{\sigma\delta}\times\dfrac{1}{\text{perimeter}}$$ per conductor, which rises as $$\sqrt\omega$$. Dielectric loss gives $$G=\omega C\tan\delta_e$$, with $$\tan\delta_e$$ the loss tangent.

**Reflection of plane waves is the same problem.** At normal incidence on a boundary between media, the tangential $$\vec E$$ and $$\vec H$$ are continuous, just as $$V$$ and $$I$$ are continuous at a junction of two lines. A plane wave is a transmission line with $$Z_0$$ replaced by the wave impedance $$\eta=\sqrt{\mu/\epsilon}$$ (the section on [waves in vacuum and dielectrics]({{ '/teaching/emt/em-waves/' | relative_url }})). So

$$
\Gamma=\frac{\eta_2-\eta_1}{\eta_2+\eta_1}=\frac{n_1-n_2}{n_1+n_2}\quad(\mu_1=\mu_2),
\qquad R=\vert \Gamma\vert ^2 .
$$

Glass ($$n=1.5$$) reflects $$4\%$$ at each surface. A quarter-wave layer of index $$\sqrt{n_1n_2}$$ is an **anti-reflection coating**: the quarter-wave transformer of optics. A good conductor has $$\eta\ll377\ \Omega$$, so $$\Gamma\approx-1$$, which is why metals are mirrors. Oblique incidence gives the Fresnel equations, with different effective impedances for the two polarizations (Jackson §7.3).

**The Smith chart.** Normalize $$z=Z/Z_0$$. Then $$\Gamma=(z-1)/(z+1)$$ maps the right half of the impedance plane onto the unit disc. Moving a distance $$l$$ toward the source multiplies $$\Gamma$$ by $$e^{-2i\beta l}$$: a rotation about the centre. Every matching calculation above becomes a geometric construction.

**Scattering parameters.** For a network with several ports, the natural description at high frequency is the matrix $$S_{ij}$$ relating outgoing to incoming wave amplitudes. Energy conservation makes $$S$$ unitary for a lossless network, and reciprocity makes it symmetric.

**Diffusion on a cable.** If $$L$$ and $$G$$ are negligible, the telegrapher's equations reduce to $$\partial_x^2V=RC\,\partial_tV$$: a diffusion equation, not a wave equation. Kelvin used this for the 1858 transatlantic cable and found that the signal delay grows as $$RC\ell^2$$, which limited the telegraph to a few words per minute.

## Exercises

1. A line has $$L=0.25\ \mu$$H/m and $$C=100$$ pF/m. Find $$Z_0$$ and the wave speed.
2. A coaxial cable has $$a=0.5$$ mm and $$b=1.75$$ mm and is filled with polyethylene ($$\epsilon_r=2.25$$). Find $$Z_0$$ and the wave speed.
3. A $$50\ \Omega$$ line feeds a $$100\ \Omega$$ load. Find $$\Gamma$$, the VSWR and the fraction of power reflected. What changes for a $$25\ \Omega$$ load?
4. Find $$\Gamma$$ and the VSWR for $$Z_L=50+50i\ \Omega$$ on a $$50\ \Omega$$ line.
5. Design a quarter-wave section to match a $$50\ \Omega$$ line to a $$200\ \Omega$$ load.
6. What do shorted and open $$\lambda/8$$ stubs look like?
7. A pulse reaches an open end; another reaches a shorted end. Describe the reflections.
8. Two $$50\ \Omega$$ lines are connected in parallel to the end of a third $$50\ \Omega$$ line. A wave arrives on the third line. Find the reflected and transmitted voltages.
9. A $$12$$ V source with $$R_s=100\ \Omega$$ is switched onto a $$50\ \Omega$$ line ending in $$200\ \Omega$$. Find the load voltage after one, three and five transit times, and its final value.

<details markdown="1">
<summary>Answers</summary>

1. $$Z_0=\sqrt{L/C}=50\ \Omega$$ and $$u=1/\sqrt{LC}=2\times10^8$$ m/s.
2. $$Z_0=\dfrac{60}{1.5}\ln3.5\approx50\ \Omega$$ and $$u=c/1.5=2\times10^8$$ m/s.
3. $$\Gamma=1/3$$, VSWR $$=2$$, and $$1/9$$ of the power (about $$11\%$$) is reflected. With $$25\ \Omega$$, $$\Gamma=-1/3$$: the same VSWR, but a voltage minimum at the load instead of a maximum.
4. $$\Gamma=\dfrac{50i}{100+50i}=0.2+0.4i$$, $$\vert \Gamma\vert =1/\sqrt5\approx0.45$$, VSWR $$\approx2.6$$.
5. A $$\lambda/4$$ section of impedance $$\sqrt{50\times200}=100\ \Omega$$.
6. Shorted: $$Z_{\text{in}}=iZ_0\tan(\pi/4)=iZ_0$$, an inductor of reactance $$Z_0$$. Open: $$-iZ_0$$, a capacitor of reactance $$Z_0$$.
7. At an open end the pulse reflects upright and the voltage there momentarily doubles. At a short it reflects inverted and the current doubles.
8. The wave sees $$25\ \Omega$$, so $$\Gamma=-1/3$$; each branch carries on with $$2/3$$ of the incident voltage.
9. $$V_1=4$$ V, $$\Gamma_L=0.6$$, $$\Gamma_s=1/3$$. The load voltage is $$6.4$$ V after $$T$$, $$7.68$$ V after $$3T$$ and $$7.94$$ V after $$5T$$, approaching $$12\times200/300=8$$ V.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
