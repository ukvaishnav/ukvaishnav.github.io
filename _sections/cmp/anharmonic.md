---
title: Anharmonic effects and thermal conductivity
layout: course-section
---

In the harmonic approximation, phonons never interact: a wave once started travels forever. Real crystals are not like that. They expand when heated, and they have finite thermal conductivity. Both are consequences of the terms we dropped from the potential.

## Why a harmonic crystal cannot expand

The pair potential $$V(r)$$ is asymmetric about its minimum: it rises steeply for compression and slowly for stretching. A purely harmonic potential, $$\tfrac12C(r - a)^2$$, is symmetric. In a symmetric well the mean position of a vibrating atom does not change with amplitude, so **a harmonic crystal has no thermal expansion**.

Include the next term,

$$V(x) = \tfrac12Cx^2 - \tfrac13 g\,x^3 + \cdots, \qquad x = r - a.$$

At temperature $$T$$, the average displacement is

$$\langle x\rangle \approx \frac{g}{C^2}\,k_BT,$$

increasing linearly with $$T$$. The cubic term shifts the mean separation, and the crystal expands. (The classical estimate comes from weighting $$x$$ by the Boltzmann factor $$e^{-V/k_BT}$$ and expanding to first order in $$g$$.)

## Phonon–phonon collisions

The cubic term also couples normal modes. A phonon of wavevector $$\vec k_1$$ can merge with one of $$\vec k_2$$ to give a third, $$\vec k_3$$, or a phonon can split in two. These are **three-phonon processes**. They conserve energy and crystal momentum:

$$\hbar\omega_1 + \hbar\omega_2 = \hbar\omega_3, \qquad \vec k_1 + \vec k_2 = \vec k_3 + \vec G.$$

![Normal and Umklapp three-phonon processes in a one-dimensional Brillouin zone](/assets/images/cmp/umklapp.svg)

- **Normal process** ($$\vec G = 0$$): the total phonon momentum is unchanged. It redistributes energy among modes but does not stop a heat current.
- **Umklapp process** ($$\vec G \ne 0$$, German for "flipping over"): two phonons with large wavevectors combine to give one whose wavevector would lie outside the zone, and it is folded back by $$\vec G$$. The net momentum *reverses*. This is what actually degrades a heat current.

Umklapp needs phonons with $$\lvert\vec k\rvert \sim \pi/a$$, i.e. energy of order $$k_B\theta_D/2$$. At low temperature, few such phonons exist; their number goes as $$e^{-\theta_D/2T}$$ (roughly). At high temperature, the number of phonons is proportional to $$T$$, so the Umklapp rate goes as $$T$$.

## Thermal conductivity

Place a solid between two reservoirs at temperatures $$T_h$$ and $$T_c$$. **Fourier's law** states that the heat current density is proportional to the temperature gradient:

$$\vec J_{Q} = -\kappa\,\nabla T,$$

and in one dimension $$J = -\kappa\,dT/dx$$, with $$\kappa$$ the **thermal conductivity**.

Treat the phonons as a gas of particles with mean speed $$v$$, mean free path $$\ell$$ and heat capacity per unit volume $$C_V$$. The kinetic theory result is

$$\boxed{\;\kappa = \tfrac13\,C_V\,v\,\ell\;}$$

For phonons, $$v$$ is roughly the speed of sound (independent of temperature), so the temperature dependence comes from $$C_V$$ and $$\ell$$.

![Thermal conductivity of a crystalline insulator versus temperature, with a peak at low temperature](/assets/images/cmp/kappa-vs-T.svg)

- **Very low temperature:** the mean free path is limited by the crystal boundary, so it is constant (of the order of the sample size). $$C_V \propto T^3$$, so $$\kappa \propto T^3$$.
- **High temperature:** $$C_V \to 3R$$ per mole (constant) and Umklapp scattering gives $$\ell \propto 1/T$$, so $$\kappa \propto 1/T$$.
- **In between:** a maximum. The mean free path grows rapidly as Umklapp scattering freezes out, until it is cut off by boundaries and defects. The peak is often at $$T \sim \theta_D/20$$ and can be extremely high in pure crystals.

Real crystals have impurities and defects too, which scatter phonons and further lower $$\ell$$. For a perfectly harmonic crystal there would be no phonon–phonon scattering at all, and $$\kappa$$ would be limited only by boundaries and defects.

## Going deeper

*To be written: the Grüneisen parameter and a thermodynamic derivation of $$\alpha \propto \gamma C_V$$; second sound and phonon hydrodynamics (Poiseuille flow of phonons at low temperature); the Boltzmann equation for phonons and the relaxation-time approximation; why diamond, with its high $$\theta_D$$, conducts heat better than copper; the connection to the hydrodynamic transport studied in many-body systems.*

## Exercises

1. Explain why a perfectly harmonic crystal would have no thermal expansion.
2. In a 1D crystal with $$G = 2\pi/a$$, two phonons with $$k_1 = k_2 = 0.7\pi/a$$ combine. Is the resulting process normal or Umklapp? Find the wavevector of the resulting phonon inside the first Brillouin zone.
3. Why does the thermal conductivity of an insulating crystal have a maximum as a function of temperature?
4. Estimate the phonon mean free path in a solid with $$\kappa = 100$$ W/m·K, $$C_V = 2\times10^6$$ J/m$$^3$$K and sound speed 5000 m/s.

<details markdown="1"><summary>Answers</summary>

1. A harmonic potential is symmetric about its minimum, so the average position does not shift as the amplitude increases.
2. $$k_1 + k_2 = 1.4\pi/a$$, outside the zone $$(-\pi/a, \pi/a]$$. So the process is **Umklapp**: subtract $$G = 2\pi/a$$ to get $$k_3 = -0.6\pi/a$$.
3. At low $$T$$, $$\kappa \propto C_V \propto T^3$$ because $$\ell$$ is fixed by boundaries. At high $$T$$, $$\ell \propto 1/T$$ from Umklapp scattering, so $$\kappa \propto 1/T$$. It must rise, then fall.
4. $$\ell = 3\kappa/(C_Vv) = 300/(2\times10^6\times5000) = 3\times10^{-8}$$ m, i.e. 30 nm.

</details>
