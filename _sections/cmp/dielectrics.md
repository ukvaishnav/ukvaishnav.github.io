---
title: Polarization and the local field
layout: course-section
---

An insulator has no free charges, but an electric field still displaces its bound charges slightly. The material becomes **polarised**, and the field inside is changed.

## Polarization and susceptibility

The **polarization** $$\vec P$$ is the dipole moment per unit volume. For a linear isotropic dielectric,

$$\vec P = \varepsilon_0\chi_e\vec E, \qquad \vec D = \varepsilon_0\vec E + \vec P = \varepsilon_0\varepsilon_r\vec E, \qquad \varepsilon_r = 1 + \chi_e.$$

On the microscopic scale, $$\vec P = N\alpha\vec E_\text{loc}$$, where $$N$$ is the number density of atoms, $$\alpha$$ the **polarizability** of one atom and $$\vec E_\text{loc}$$ the field acting on it. The macroscopic field $$\vec E$$ differs from $$\vec E_\text{loc}$$, because neighbours' dipoles add to the field.

## Mechanisms of polarization

| Mechanism | Origin | Frequency range |
|---|---|---|
| Electronic | displacement of the electron cloud relative to the nucleus | up to optical/UV ($$10^{15}$$ Hz) |
| Ionic | relative displacement of positive and negative ions | infrared ($$10^{12}$$–$$10^{13}$$ Hz) |
| Orientational | alignment of permanent dipoles (polar molecules) | microwave and below |
| Space charge | charge accumulation at interfaces | low frequency |

As the frequency of the field rises, each mechanism in turn fails to follow, and $$\varepsilon_r(\omega)$$ steps down. Above the optical resonance only the electronic response remains, giving $$\varepsilon_r = n^2$$ where $$n$$ is the refractive index.

![Frequency dependence of the dielectric constant showing the loss of each polarization mechanism](/assets/images/cmp/dielectric-frequency.svg)

## The local field

For a cubic or isotropic environment, the local (Lorentz) field at an atom is

$$\boxed{\;\vec E_\text{loc} = \vec E + \frac{\vec P}{3\varepsilon_0}\;}$$

The field is the applied one plus the field of the polarised medium outside a small imagined sphere around the atom, which contributes $$P/3\varepsilon_0$$ (the field of the surface charge on the sphere), with the contribution of the dipoles inside the sphere cancelling by symmetry.

## The Clausius–Mossotti relation

Insert $$\vec E_\text{loc}$$ into $$\vec P = N\alpha\vec E_\text{loc}$$:

$$\vec P = N\alpha\left(\vec E + \frac{\vec P}{3\varepsilon_0}\right) \;\Longrightarrow\; \vec P = \frac{N\alpha\vec E}{1 - N\alpha/3\varepsilon_0}.$$

With $$\vec P = \varepsilon_0(\varepsilon_r - 1)\vec E$$,

$$\boxed{\;\frac{\varepsilon_r - 1}{\varepsilon_r + 2} = \frac{N\alpha}{3\varepsilon_0}\;}$$

This links a macroscopic quantity ($$\varepsilon_r$$) to a microscopic one ($$\alpha$$). With $$\varepsilon_r = n^2$$ at optical frequencies, it becomes the **Lorentz–Lorenz relation** for the refractive index. The formula works for gases, many liquids and cubic crystals, but fails in polar substances.

If $$N\alpha/3\varepsilon_0 \to 1$$, the denominator of $$P$$ vanishes: $$\varepsilon_r \to \infty$$ and the material polarises spontaneously, a ferroelectric instability (the "polarization catastrophe"). Real ferroelectrics are more complicated than this model, but they have the same feature of a susceptibility that diverges at a critical temperature.

## Orientational polarization: the Debye formula

Molecules with a permanent dipole moment $$p$$ tend to align with the field, against thermal agitation. In the same way as for a paramagnet (see [diamagnetism and paramagnetism](../dia-para/)), for $$pE \ll k_BT$$:

$$\alpha_\text{or} = \frac{p^2}{3k_BT},$$

which gives a total polarizability $$\alpha = \alpha_e + \alpha_i + p^2/3k_BT$$ and a dielectric constant decreasing with temperature. In Clausius–Mossotti:

$$\frac{\varepsilon_r - 1}{\varepsilon_r + 2} = \frac{N}{3\varepsilon_0}\left(\alpha_e + \alpha_i + \frac{p^2}{3k_BT}\right).$$

Plotting the left side against $$1/T$$ gives a straight line whose slope measures the permanent dipole moment $$p$$.

**Demo:** *Clausius–Mossotti dielectric constant versus number density, and the divergence as $$N\alpha/3\varepsilon_0 \to 1$$* (in preparation)

## Going deeper

*To be written: the Lorentz oscillator model and $$\varepsilon(\omega)$$; the Lyddane–Sachs–Teller relation; ferroelectrics and piezoelectrics; the depolarisation factor; dielectric breakdown.*

## Exercises

1. A gas has $$N\alpha/3\varepsilon_0 = 0.1$$. Find $$\varepsilon_r$$.
2. A crystal of non-polar atoms has a refractive index $$n = 1.5$$ at optical frequencies. Estimate $$N\alpha/\varepsilon_0$$.
3. Why does the dielectric constant of water (80) drop at microwave frequencies?
4. At which frequencies does ionic polarization contribute to $$\varepsilon_r$$?

<details markdown="1"><summary>Answers</summary>

1. $$(\varepsilon_r - 1)/(\varepsilon_r + 2) = 0.1$$, so $$\varepsilon_r - 1 = 0.1\varepsilon_r + 0.2$$ and $$\varepsilon_r = 1.2/0.9 = 1.33$$.
2. $$\varepsilon_r = n^2 = 2.25$$, so $$N\alpha/3\varepsilon_0 = 1.25/4.25 = 0.294$$ and $$N\alpha/\varepsilon_0 = 0.88$$.
3. Water molecules are polar. At microwave frequencies the molecular dipoles can no longer rotate fast enough to follow the field, so the orientational contribution disappears.
4. Up to the infrared, $$\sim10^{13}$$ Hz: ions are heavy and respond only to slower fields.

</details>
