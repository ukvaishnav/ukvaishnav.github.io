---
title: "AC circuits"
layout: course-section
---

## Average and rms values

For a periodic signal of period $$T$$:

$$
\langle V\rangle=\frac1T\int_0^TV\,dt,\qquad
V_{\text{rms}}=\sqrt{\langle V^2\rangle}.
$$

A pure sinusoid has $$\langle V\rangle=0$$ and, since $$\langle\sin^2\rangle=\langle\cos^2\rangle=\tfrac12$$, $$V_{\text{rms}}=V_0/\sqrt2$$. Cross terms between different frequencies, or between $$\sin$$ and $$\cos$$ of the same frequency, average to zero.

**Example.** $$V=5+4\sin\omega t+3\cos\omega t$$. Then $$\langle V\rangle=5$$ and $$\langle V^2\rangle=25+\tfrac{16}{2}+\tfrac92=\tfrac{75}{2}$$, so $$V_{\text{rms}}=\sqrt{75/2}\approx6.1$$.

## Phasors and complex impedance

A sinusoid $$V_0\cos(\omega t+\phi)$$ is the projection of a vector of length $$V_0$$ rotating at $$\omega$$. Adding sinusoids of the same frequency is adding these vectors. Two of amplitudes $$V_1,V_2$$ and phase difference $$\delta$$ add to

$$
V_3=\sqrt{V_1^2+V_2^2+2V_1V_2\cos\delta},\qquad
\tan\phi=\frac{V_2\sin\delta}{V_1+V_2\cos\delta}.
$$

Algebraically, write $$\tilde V=V_0e^{i\omega t}$$ and take the real part at the end. Then $$d/dt\to i\omega$$, and each element has a complex impedance $$Z=\tilde V/\tilde I$$:

- **Resistor**: $$Z_R=R$$. Current in phase with voltage.
- **Capacitor**: $$I=C\,dV/dt$$, so $$Z_C=\dfrac{1}{i\omega C}$$, reactance $$X_C=1/\omega C$$. Current **leads** voltage by $$\pi/2$$.
- **Inductor**: $$V=L\,dI/dt$$, so $$Z_L=i\omega L$$, reactance $$X_L=\omega L$$. Current **lags** voltage by $$\pi/2$$.

Impedances combine like resistances: they add in series, and their reciprocals add in parallel.

## Series LCR

With $$V=V_0\cos\omega t$$ across $$R$$, $$L$$, $$C$$ in series,

$$
Z=R+i\left(\omega L-\frac1{\omega C}\right),\qquad
\vert Z\vert =\sqrt{R^2+(X_L-X_C)^2},\qquad
\tan\delta=\frac{X_L-X_C}{R}.
$$

The current is $$I=(V_0/\vert Z\vert )\cos(\omega t-\delta)$$. It lags if the circuit is inductive ($$X_L>X_C$$) and leads if capacitive.

<div class="eq-demo" data-demo="phasor"></div>

{% include find-page.html slug="demo-phasor" %}
*What you are seeing:* Rotating phasor diagram for a series LCR circuit, with ω as a slider.

*How it works:* the model and the equations behind it are explained on the page [Demo: the phasor diagram of a series LCR circuit]({{ found_page.url | relative_url }}).

## Power

The instantaneous power is $$P=VI$$. Averaged over a cycle,

$$
\langle P\rangle=\tfrac12V_0I_0\cos\delta=V_{\text{rms}}I_{\text{rms}}\cos\delta
=\tfrac12\,\mathrm{Re}\!\left(\tilde V^*\tilde I\right).
$$

$$\cos\delta=R/\vert Z\vert $$ is the **power factor**. A purely reactive circuit ($$R=0$$) draws current but absorbs no average power.

## Resonance, bandwidth and Q

For the series circuit,

$$
\langle P\rangle=\frac{V_0^2R}{2\left[R^2+\left(\omega L-\frac{1}{\omega C}\right)^2\right]}.
$$

It peaks at $$\omega_0=1/\sqrt{LC}$$, where $$X_L=X_C$$, $$Z=R$$, the power factor is $$1$$ and $$\langle P\rangle_{\max}=V_0^2/2R$$.

The **half-power points** are at

$$
\omega_{1,2}=\mp\frac{R}{2L}+\sqrt{\omega_0^2+\frac{R^2}{4L^2}},
$$

so the **bandwidth** is $$\omega_2-\omega_1=R/L$$. The **quality factor**

$$
Q=\frac{\omega_0}{\omega_2-\omega_1}=\frac{\omega_0L}{R}
$$

measures the sharpness of the resonance. Small $$R$$ means a tall, narrow peak.

<div class="eq-demo" data-demo="resonance-power"></div>

{% include find-page.html slug="demo-resonance-power" %}
*What you are seeing:* Power versus frequency for several values of R; read off the bandwidth.

*How it works:* the model and the equations behind it are explained on the page [Demo: power against frequency and the bandwidth]({{ found_page.url | relative_url }}).

## Parallel circuits

**R, L and C in parallel** across $$V_0\cos\omega t$$:

$$
\frac1Z=\frac1R+i\left(\omega C-\frac1{\omega L}\right).
$$

$$\langle P\rangle=\tfrac12V_0^2\,\mathrm{Re}(1/Z)=V_0^2/2R$$, independent of frequency: only the resistor absorbs power, and it always sees the full voltage. The total current is smallest at $$\omega_0=1/\sqrt{LC}$$, where the inductor and capacitor currents cancel.

**A real inductor (L with R) in parallel with C.**

$$
\frac1Z=\frac{1}{R+i\omega L}+i\omega C=\frac{R}{R^2+\omega^2L^2}+i\left(\omega C-\frac{\omega L}{R^2+\omega^2L^2}\right).
$$

Resonance (current in phase with voltage) needs the imaginary part to vanish:

$$
\omega=\sqrt{\frac1{LC}-\frac{R^2}{L^2}} .
$$

## Going deeper

- The series LCR circuit is a damped driven oscillator: $$L\leftrightarrow m$$, $$R\leftrightarrow$$ damping, $$1/C\leftrightarrow$$ spring constant. $$Q$$ is also $$2\pi\times$$(energy stored)/(energy lost per cycle).
- Complex impedance is the Fourier (or Laplace) transform of the circuit's differential equation. Transfer functions and filters follow from the same algebra.
- At high frequency, wires are no longer "lumped": the next section treats a line whose inductance and capacitance are spread along its length.

## Exercises

1. Find the average and rms values of $$V=5+4\sin\omega t+3\cos\omega t$$.
2. A $$10\ \Omega$$ resistor, a $$0.1$$ H inductor and a capacitor are in series across $$2\sin(100t)$$ V. The power factor is $$1/\sqrt2$$. Find $$C$$.
3. A coil draws $$1$$ A from $$100$$ V DC and $$0.5$$ A from $$100$$ V AC at $$50$$ Hz. Find its resistance and inductance.
4. A resistor $$R$$ in series with element A makes the current lag by $$\theta_1$$; with element B it leads by $$\theta_2$$. All three in series give phase $$\theta$$. How are the angles related?
5. An LR circuit has power factor $$0.6$$ and a CR circuit $$0.5$$. All four elements in series give power factor $$1$$. Find $$R_L/R_C$$.
6. Find the rms value of $$I=I_1+I_2\sin\omega t$$.
7. What does a DC ammeter read in an AC circuit?
8. Find the time difference corresponding to a phase difference of $$\pi/4$$ at $$50$$ Hz.
9. What is the power factor of a series LCR circuit at resonance?

<details markdown="1">
<summary>Answers</summary>

1. $$\langle V\rangle=5$$ and $$\langle V^2\rangle=25+8+\tfrac92=\tfrac{75}{2}$$, so $$V_{\text{rms}}=\sqrt{75/2}\approx6.1$$.
2. $$\vert X_L-X_C\vert =R=10\ \Omega$$. With $$X_L=10\ \Omega$$, $$X_C=20\ \Omega$$, so $$C=1/(100\times20)=500\ \mu$$F.
3. $$R=100\ \Omega$$ and $$\vert Z\vert =200\ \Omega$$, so $$X_L=100\sqrt3\ \Omega$$ and $$L=X_L/2\pi f\approx0.55$$ H.
4. $$\tan\theta=\tan\theta_2-\tan\theta_1$$. A is an inductor with $$X_A=R\tan\theta_1$$, B a capacitor with $$X_B=R\tan\theta_2$$.
5. $$X_L=\tfrac43R_L$$ and $$X_C=\sqrt3R_C$$; power factor $$1$$ needs $$X_L=X_C$$, so $$R_L/R_C=3\sqrt3/4$$.
6. $$\sqrt{I_1^2+I_2^2/2}$$.
7. Zero: it reads the average current.
8. $$T/8=2.5$$ ms.
9. $$1$$.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
