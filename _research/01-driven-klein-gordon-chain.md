---
title: Multiple attractors and diffusive transport in a periodically driven Klein–Gordon chain
short_title: Driven Klein–Gordon chain
order: 1
topic: Nonlinear dynamics
description: Shake one end of a nonlinear chain and it can settle into either a clean travelling wave or chaos, under identical conditions. Which one you get depends on where you start.

citation: U. Kumar, S. Mishra, A. Kundu, and A. Dhar, Physical Review E 109, 064124 (2024).
doi: https://doi.org/10.1103/PhysRevE.109.064124
arxiv: https://arxiv.org/abs/2310.14072
hero_image: /assets/images/research/driven-klein-gordon-chain.svg
hero_alt: A nonlinear oscillator chain driven at its left end and damped at both ends, with panels showing the current against driving amplitude, a coherent wave and a chaotic state, and Fourier-law heat conduction
hero_caption: (a) Beyond F₂ the chain is bistable. (b) A coherent resonant wave and a chaotic state coexist. (c) With a drive scaled as 1/√N, heat flows diffusively.
thumbnail: /assets/images/research/driven-klein-gordon-chain.svg
thumbnail_alt: Driven nonlinear chain with coherent and chaotic responses
---
## The question

Push a swing at the right rhythm and it settles into a steady motion. Now replace the swing with a long chain of coupled, nonlinear oscillators and shake only the first one. Where does the energy go, and what state does the chain end up in?

One might expect a unique answer for a given drive. We found that this is not so: the same chain, driven in exactly the same way, can settle into two completely different long-time states.

<div class="callout"><strong>Main result.</strong> A periodically driven nonlinear chain is bistable. An ordered travelling wave and a chaotic state coexist as stable attractors at the same driving strength, and the initial condition decides which one the chain reaches. With a suitably weakened drive, the same chain also conducts heat diffusively, obeying Fourier's law.</div>

## The model

Each particle in the chain sits in its own anharmonic well (a quadratic plus quartic on-site potential) and is joined to its neighbours by harmonic springs. In dimensionless form,

$$
\ddot q_\ell = -q_\ell - q_\ell^{3} + (q_{\ell+1} + q_{\ell-1} - 2q_\ell),
$$

with the boundary terms added at the ends. The first particle is pushed by a periodic force $F_d \cos \omega_d t$, and friction at the boundaries removes the energy that the drive injects. Small-amplitude waves in this chain can only travel at frequencies between $1$ and $\sqrt{5}$, and we drive inside this band.

## A plateau, and what lies beyond it

Earlier work by Prem, Bulchandani and Sondhi ([arXiv:2209.03977](https://arxiv.org/abs/2209.03977)) had found a surprising feature. As the driving amplitude $F_d$ is increased, the energy current first rises, then stays flat over a window $F_1 < F_d < F_2$. Inside this window the energy is carried by a **resonant nonlinear wave**: a clean, periodic wave that travels down the chain. Above $F_2$ the plateau seemed to end abruptly and the chain became chaotic.

We asked whether the wave really disappears at $F_2$. It does not. When the chain is started close to the wave, the wave survives far beyond $F_2$: for a drive frequency $\omega_d = 1.5$, the plateau extends from $F_2 \approx 10$ to at least $F_d \approx 40$. Started from random initial conditions, the same chain falls instead onto a chaotic state that carries a lower current.

So above $F_2$ the chain has **two stable attractors**:

- the **resonant nonlinear wave**: periodic, with a Lyapunov exponent that decays to zero and a sharp peak at the driving frequency in its spectrum;
- a **chaotic state**: irregular, with a positive Lyapunov exponent and a broadened spectrum.

By perturbing the wave and measuring the smallest kick that destroys it, we showed that its basin of attraction shrinks at first and then levels off as $F_d$ grows. The wave stays a robust attractor with a finite basin. The "transition" at $F_2$ is therefore not the end of the wave. It marks the point where a random initial state starts to land in the chaotic basin instead.

## Describing the wave analytically

Deep inside the chain, the wave is well described by a single travelling harmonic,

$$
q_\ell \approx 2r \cos(\omega_d t - k\ell),
\qquad
J = 2 r^2 \omega_d \sin k ,
$$

where the amplitude $r$ and wavenumber $k$ are fixed by the nonlinear dispersion relation. Near the driven end the amplitude shows a boundary layer that decays into this bulk value. Adding the third harmonic $3\omega_d$, whose amplitude is only about 2% of the first, noticeably improves agreement with simulations, especially at higher driving frequencies.

## How robust is the wave to noise?

Real systems are never perfectly noiseless, so we added thermal noise at the boundaries. At low temperatures ($T \lesssim 0.1$) the wave and the bistability survive, though the window over which they persist shrinks as $T$ rises. Above about $T \approx 0.2$ the plateau disappears. Starting from the noiseless wave and switching on noise, the chain stays in the wave up to a critical drive and then turns chaotic.

## From a periodic push to Fourier's law

The second half of the paper asks a different question: can a purely mechanical, periodic drive produce ordinary heat conduction? We removed the friction at the driven end, kept a heat bath at the far end, and weakened the drive with chain length as $F_d = A/\sqrt{N}$, a protocol proposed by Komorowski, Lebowitz and Olla.

The result is textbook diffusion. The temperature profiles converge as the chain gets longer, the current falls as $J \propto 1/N$, and the bulk profile matches that of the same chain driven by two heat baths at different temperatures. The dynamics in the bulk are deterministic and Hamiltonian, so the irreversibility comes entirely from the chain's own nonlinear scattering.

If instead the drive is kept fixed as $N$ grows, the current still falls as $1/N$, but the temperature of the first particle grows roughly as $N^{0.56}$.

## From classical chains to quantum devices

The boundary-driven Klein–Gordon chain was introduced by Prem, Bulchandani and Sondhi as a classical model motivated by experiments on arrays of superconducting qubits, where light is fed in at one end of a chain of coupled nonlinear resonators. This connection has since been taken up on the quantum side.

Filippo Ferrari, Fabrizio Minganti, Camille Aron, and Vincenzo Savona (EPFL) studied the quantum version of this setup: a Bose–Hubbard chain driven and damped at its boundaries, inspired by circuit-QED designs. They build on our results in several places. Referring to our work, they note that without fluctuations the chaotic and resonant-nonlinear-wave steady states coexist, and they compare the wavelength and phase coherence of their quantum wave with those of the classical chain. Their central finding is that quantum fluctuations change the picture. At strong driving the chain still forms an ordered, non-chaotic wave, but quantum noise erodes its phase coherence and can destabilize it in long chains. At intermediate driving the chain becomes chaotic, with a slowly relaxing "prethermal" region extending along it.

> F. Ferrari, F. Minganti, C. Aron, and V. Savona, "Chaotic and quantum dynamics in driven-dissipative bosonic chains," *Communications Physics* **8**, 407 (2025). [Article](https://doi.org/10.1038/s42005-025-02314-8) · [arXiv](https://arxiv.org/abs/2409.12225)

The same EPFL group has since extended the analysis to chains driven by multi-photon processes, again citing our classical description of the resonant nonlinear wave ([arXiv:2508.13398](https://arxiv.org/abs/2508.13398)).

Together these works make the question raised by our paper, which of several coexisting states a driven chain selects, a concrete one for quantum hardware, where both the preparation and the noise level can be controlled.

## Why it matters

- **A current–drive curve can hide multistability.** Measuring the current under one preparation protocol can make a stable state look as if it has vanished.
- **Coherence can survive strong driving and weak noise.** Ordered energy transport persists well beyond where it first appears to break down.
- **Mechanical driving can mimic a heat bath.** A periodic push, combined with intrinsic chaos, produces the same diffusive transport as a temperature difference.

## Methods

Long-time molecular-dynamics simulations with a velocity-Verlet integrator, for chains of up to 3200 particles; Lyapunov exponents and power spectra to distinguish ordered from chaotic motion; perturbation tests of basin stability; and harmonic-balance calculations up to the third harmonic.

## Publication

U. Kumar, S. Mishra, A. Kundu, and A. Dhar, "Observation of multiple attractors and diffusive transport in a periodically driven Klein–Gordon chain," *Physical Review E* **109**, 064124 (2024).

[Journal article](https://doi.org/10.1103/PhysRevE.109.064124) · [arXiv preprint](https://arxiv.org/abs/2310.14072)
