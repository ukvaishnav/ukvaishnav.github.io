---
title: Johnson–Nyquist noise
layout: course-section
---

Connect a very sensitive voltmeter across a resistor, with nothing else attached, no battery and no current. The meter does not read zero. It shows a small random voltage that fluctuates in time, and it grows if the resistor is warmed. This is **Johnson–Nyquist noise**, observed by J. B. Johnson at Bell Labs in 1927 and explained by H. Nyquist in 1928. It is the Brownian motion of the electrons in the resistor, and it is the electrical version of the Langevin equation of the previous section, with the resistance playing the role of the friction. It is also the setting in which the fluctuation–dissipation theorem is most often used.

## The result

> **Johnson–Nyquist noise.** An open-circuit resistor $R$ at temperature $T$ has a fluctuating voltage with zero mean and a mean square, in a frequency band of width $\Delta f$ (positive frequencies, in hertz),
>
> $$
> \langle V^2\rangle = 4k_BT\,R\,\Delta f .
> $$

The noise is **white**: its power spectral density, $S_V = 4k_BTR$ (in V$^2$/Hz), is the same at all frequencies up to very high ones. The mean-square voltage depends only on the resistance, the temperature and the bandwidth of the measuring instrument, and not on the material or shape of the resistor.

For example, for a 1 k$\Omega$ resistor at 300 K measured over a bandwidth of 1 MHz,

$$
V_{\text{rms}} = \sqrt{4\times1.38\times10^{-23}\times300\times10^3\times10^6}\ \text{V} = 4.1\ \mu\text{V} .
$$

Equivalently, a resistor short-circuited has a fluctuating current with $\langle I^2\rangle = 4k_BT\,\Delta f/R$. These small voltages are what limit the sensitivity of every amplifier, radio receiver and detector: a signal smaller than the noise of its source resistance cannot be measured.

## Derivation from the Langevin equation

Close the resistor on itself through an inductance $L$ (any real circuit has some). The current $I$ flows through $L$ and $R$, and the thermal noise of the resistor is represented by a random voltage source $V_n(t)$ in series with it. Kirchhoff's law gives

$$
L\,\frac{dI}{dt} = -R\,I + V_n(t) .
$$

This is exactly the Langevin equation, with the dictionary

| Brownian particle | Circuit |
|---|---|
| velocity $v$ | current $I$ |
| mass $m$ | inductance $L$ |
| friction $\zeta$ | resistance $R$ |
| random force $\xi$ | random voltage $V_n$ |

The magnetic energy $\tfrac12LI^2$ is the "kinetic energy" of the circuit, which equipartition requires to be $\tfrac12k_BT$ on average, $\langle I^2\rangle = k_BT/L$. As we saw in the previous section, this is only possible if the noise obeys the fluctuation–dissipation relation $\langle\xi\xi\rangle = 2\zeta k_BT\delta$, that is,

$$
\langle V_n(t)\,V_n(t')\rangle = 2k_BT\,R\,\delta(t - t') .
$$

The result does not depend on $L$. The inductance was only a device to say that the circuit is in equilibrium with a bath at temperature $T$: the noise voltage is a property of the resistor, and it is the same whatever it is connected to.

To convert this into a statement about a frequency band, note that the Fourier transform of $\langle V_n(0)V_n(t)\rangle$ is $2k_BTR$ at all frequencies $f$, positive and negative (a delta function is flat in frequency). The positive and negative frequencies both contribute to a real signal, so a band $\Delta f$ of positive frequencies carries a mean-square voltage $2\times2k_BTR\,\Delta f = 4k_BTR\,\Delta f$.

## The $k_BT/C$ noise

A resistor in parallel with a capacitor $C$ is a low-pass filter with a cut-off frequency $f_c = 1/2\pi RC$. The noise voltage of the resistor charges the capacitor:

$$
RC\,\frac{dV}{dt} = -V + V_n .
$$

This is the overdamped Langevin equation again, for the voltage across the capacitor, whose "potential energy" is $\tfrac12CV^2$. Equipartition says $\tfrac12C\langle V^2\rangle = \tfrac12k_BT$:

$$
\boxed{\langle V^2\rangle = \frac{k_BT}{C}}
$$

The mean-square voltage across the capacitor does not depend on $R$ at all. You can confirm it from the spectrum: the filter lets through the fraction $1/[1 + (f/f_c)^2]$ of the noise power at frequency $f$, so

$$
\langle V^2\rangle = \int_0^\infty\frac{4k_BTR}{1 + (2\pi fRC)^2}\,df = 4k_BTR\cdot\frac{1}{4RC} = \frac{k_BT}{C} .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ne-johnson-rc.svg' | relative_url }}" alt="Log-log plot of the noise spectrum of a resistor, flat at 4kTR, and of the voltage across a capacitor in parallel, which is flat up to the cut-off frequency and falls as one over frequency squared above it; the area under the second curve is kT over C">
  <figcaption>The noise spectrum of a resistor is flat (white). A capacitor filters it above $f_c = 1/2\pi RC$. A larger $R$ gives a larger noise density but a smaller bandwidth, and the area under the curve, the total mean-square voltage, is $k_BT/C$ whatever $R$ is.</figcaption>
</figure>

For $C = 1$ pF at 300 K, $\sqrt{\langle V^2\rangle} = 64\ \mu$V. For the small capacitance of a pixel in an image sensor, $C\sim1$ fF, the voltage noise is 2 mV, which corresponds to a charge noise $\sqrt{k_BTC}/e\approx40$ electrons. This "$kTC$ noise" is a basic limit for the reset of a capacitor, and one of the reasons why designers cool sensors or use correlated sampling.

## Nyquist's argument

Nyquist did not use the Langevin equation. He used thermodynamics: noise had to be there, or one could build a perpetual-motion machine.

Take a long lossless transmission line, of length $\ell$ and characteristic impedance $R$, with a resistor $R$ at each end, both at temperature $T$. Because the resistors match the line, a wave that reaches either end is completely absorbed, and each resistor is the source of waves running the other way. In equilibrium, each resistor emits as much power into the line as it absorbs.

The line behaves as a one-dimensional cavity. Its standing waves have frequencies $f_n = nv/2\ell$, where $v$ is the wave speed, so the number of modes in a band $\Delta f$ is $2\ell\Delta f/v$. Each mode is a classical oscillator with two quadratic degrees of freedom and by equipartition has energy $k_BT$. The total energy in the band is $2\ell\,k_BT\,\Delta f/v$, half of it travelling in each direction, so the power flowing along the line towards one resistor, energy per unit length times speed, is

$$
P = \frac{1}{\ell}\cdot\frac{\ell\,k_BT\,\Delta f}{v}\cdot v = k_BT\,\Delta f .
$$

This is the power that one resistor delivers to the other, so a resistor $R$ at temperature $T$ is a source of noise power $k_BT\Delta f$ into a matched load. Model the resistor as a noise voltage source $V_n$ in series with $R$. Into a matched load $R$, the power is $\langle V_n^2\rangle/4R$. Setting the two equal gives $\langle V_n^2\rangle = 4k_BTR\,\Delta f$, the result found above.

The noise power per unit bandwidth available from any resistor is $k_BT$, independent of $R$. At 300 K this is $4.1\times10^{-21}$ W/Hz, or $-174$ dBm/Hz, a number that every radio engineer knows.

### Quantum correction

The classical equipartition energy $k_BT$ per mode is only right when the mode frequency is low enough that $hf\ll k_BT$. Quantum mechanically, the average energy of a mode of frequency $f$ is $hf/(e^{hf/k_BT} - 1)$, plus a zero-point part that cannot be extracted as power. In Nyquist's argument this replaces $k_BT$:

$$
\langle V^2\rangle = 4R\,\Delta f\;\frac{hf}{e^{hf/k_BT} - 1} .
$$

It is Planck's law for black-body radiation in one dimension. The noise stays white up to a frequency $f\sim k_BT/h$, which is 6 THz at 300 K but only 80 GHz at 4 K. At room temperature, the classical formula is accurate for all electronics; it fails for very high-frequency or cryogenic circuits, such as superconducting qubit amplifiers, where $hf\gtrsim k_BT$.

## Related noise and uses

- **Current noise.** A resistor can also be pictured as a current source of spectral density $4k_BT/R$ in parallel with a noiseless resistor (the Norton equivalent). The two pictures are equivalent.
- **Equilibrium versus non-equilibrium noise.** Johnson noise exists in equilibrium, with no current. When a current flows, a second kind of noise appears, **shot noise**, with spectral density $2eI$ for charge carriers that arrive independently. The first is described by the fluctuation–dissipation theorem and the temperature, the second by the discreteness of charge. Comparing them gives the effective charge of the carriers in some systems.
- **Johnson noise thermometry.** The noise voltage of a known resistance gives the temperature, without any calibration against a reference: $T = \langle V^2\rangle/(4k_BR\Delta f)$. It is used at very low and very high temperatures, where other thermometers fail, and it has been used in experiments that measure $k_B$ itself.
- **Mechanical analogues.** The Brownian motion of a bead, the thermal vibration of an AFM cantilever ($\tfrac12k\langle x^2\rangle = \tfrac12k_BT$, which is used to calibrate its stiffness), and the thermal noise of the mirror suspensions of gravitational-wave detectors are all the same effect, with the mechanical friction in the place of $R$.

## Exercises

1. Calculate the rms noise voltage of a 10 k$\Omega$ resistor at 300 K over a bandwidth of 10 kHz.
2. Find the noise power per unit bandwidth available from a resistor at 300 K, at 77 K and at 4 K, in W/Hz.
3. What capacitance has an rms $k_BT/C$ noise voltage of 1 mV at 300 K?
4. For the $RL$ circuit of the derivation, show that $\langle I^2\rangle = k_BT/L$, and evaluate the rms current for $L = 1\ \mu$H at 300 K.
5. A 1 k$\Omega$ resistor is measured through an amplifier of bandwidth 100 kHz and the rms voltage is 1.28 $\mu$V. What is the temperature of the resistor?
6. At what frequency does the quantum correction reach 10% of the classical noise power at 300 K and at 4 K? (For $x = hf/k_BT\ll1$, $x/(e^x - 1)\approx1 - x/2$.)

<details markdown="1">
<summary>Answers</summary>

1. $\sqrt{4\times4.14\times10^{-21}\times10^4\times10^4} = 1.29\ \mu$V.
2. $k_BT$: $4.1\times10^{-21}$ W/Hz at 300 K, $1.1\times10^{-21}$ W/Hz at 77 K, $5.5\times10^{-23}$ W/Hz at 4 K.
3. $C = k_BT/V^2 = 4.14\times10^{-21}/10^{-6} = 4.1\times10^{-15}$ F, about 4 fF.
4. Equipartition for the "kinetic" energy: $\tfrac12L\langle I^2\rangle = \tfrac12k_BT$. For $L = 1\ \mu$H, $I_{\text{rms}} = \sqrt{4.14\times10^{-21}/10^{-6}} = 6.4\times10^{-8}$ A, or 64 nA.
5. $T = V^2/(4k_BR\Delta f) = (1.28\times10^{-6})^2/(4\times1.38\times10^{-23}\times10^3\times10^5) = 297$ K.
6. The correction is $x/2 = 0.1$ for $x = 0.2$, so $f = 0.2\,k_BT/h$. At 300 K, $k_BT/h = 6.25$ THz, so $f = 1.25$ THz. At 4 K, $k_BT/h = 83$ GHz, so $f = 17$ GHz.

</details>
