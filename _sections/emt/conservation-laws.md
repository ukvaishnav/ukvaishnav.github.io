---
title: "Energy and momentum of the field"
layout: course-section
---

## Poynting's theorem

The work done per unit time by the fields on the charges in a volume $$\mathcal V$$ is $$\int\vec E\cdot\vec J\,d^3r$$. Eliminating $$\vec J$$ with the Ampère–Maxwell law and using Faraday's law,

$$
\frac{dW}{dt}=-\frac{d}{dt}\int_{\mathcal V}u\,d^3r-\oint_{\partial\mathcal V}\vec S\cdot d\vec a ,
$$

with

$$
u=\frac{\epsilon_0E^2}{2}+\frac{B^2}{2\mu_0},\qquad
\vec S=\frac{1}{\mu_0}\vec E\times\vec B=\vec E\times\vec H .
$$

The work done on the charges equals the decrease in field energy minus the energy leaving through the surface. The **Poynting vector** $$\vec S$$ is the energy flux, in $$\mathrm{J\,m^{-2}\,s^{-1}}$$ (W/m²).

**Where does a circuit's energy travel?** In a battery connected to a resistor, $$\vec E$$ runs along the wires and between them, and $$\vec B$$ circles the current. $$\vec S$$ points out of the battery, through the space around the wires, and into the resistor from the side. An ideal wire has $$\vec E=0$$ inside it, so no energy flows into the wire: the wires guide the energy, they do not carry it.

<div class="eq-demo" data-demo="poynting-circuit"></div>

{% include find-page.html slug="demo-poynting-circuit" %}
*What you are seeing:* Poynting vector around a battery–resistor circuit.

*How it works:* the model and the equations behind it are explained on the page [Demo: where the energy flows in a circuit]({{ found_page.url | relative_url }}).

## Plane waves: intensity

For a plane wave in vacuum (the section on [waves in vacuum and dielectrics]({{ '/teaching/emt/em-waves/' | relative_url }})), $$\vec E$$, $$\vec B$$ and the direction of travel form a right-handed set, $$B=E/c$$, and $$\vec S$$ points along the direction of travel. With $$\vec E=E_0\cos(kz-\omega t)\hat x$$:

$$
\vec S=c\epsilon_0E_0^2\cos^2(kz-\omega t)\,\hat z,\qquad
I=\langle S\rangle=\tfrac12c\epsilon_0E_0^2=c\langle u\rangle .
$$

The **intensity** is the average energy density times $$c$$. The electric and magnetic energies are equal.

In complex notation, $$\langle\vec S\rangle=\dfrac{1}{2\mu_0}\mathrm{Re}(\tilde{\vec E}\times\tilde{\vec B}^*)$$.

## Momentum and angular momentum

The field carries momentum and angular momentum with densities

$$
\vec g=\epsilon_0\vec E\times\vec B=\frac{\vec S}{c^2},\qquad
\vec\ell=\vec r\times\vec g .
$$

For a plane wave, momentum per unit energy is $$1/c$$, as for a photon ($$p=E/c$$).

## Radiation pressure

Light falling on a surface transfers momentum.

- **Perfect absorber**, normal incidence: $$P_{\text{rad}}=I/c$$.
- **Perfect reflector**, normal incidence: the momentum reverses, $$P_{\text{rad}}=2I/c$$.
- At oblique incidence $$\theta$$, only the normal component counts and the beam is spread over a larger area: a factor $$\cos^2\theta$$.

Circularly polarized light also carries angular momentum: a beam of power $$P$$ delivers torque $$P/\omega$$ to an absorber, $$2P/\omega$$ to a reflector that reverses the handedness.

## The Maxwell stress tensor

The force on all charges inside a volume can be written as a surface integral plus a change in field momentum:

$$
\vec F=\oint_{\partial\mathcal V}\overleftrightarrow T\cdot d\vec a-\epsilon_0\mu_0\frac{d}{dt}\int_{\mathcal V}\vec S\,d^3r ,
$$

$$
T_{ij}=\epsilon_0\left(E_iE_j-\tfrac12\delta_{ij}E^2\right)+\frac1{\mu_0}\left(B_iB_j-\tfrac12\delta_{ij}B^2\right).
$$

$$T_{ij}$$ is the force per unit area in direction $$i$$ acting on a surface with normal along $$j$$. Along a field line it is a tension ($$+\tfrac{\epsilon_0}{2}E^2$$); across field lines it is a pressure ($$-\tfrac{\epsilon_0}{2}E^2$$). In statics the second term of $$\vec F$$ drops out.

## Going deeper

- In a static configuration, such as a charge next to a magnet, $$\vec g\ne0$$: the field holds "hidden" momentum and angular momentum. Feynman's disc paradox resolves this way (Feynman Vol. II, §17-4).
- The stress tensor, energy density, Poynting vector and momentum density are the components of one relativistic object, the energy–momentum tensor $$T^{\mu\nu}$$ (Jackson §12.10).
- Poynting's theorem in dispersive media needs care: $$u$$ includes energy stored in the material's response (Jackson §6.8).

## Exercises

1. Sunlight at the Earth has intensity $$1.36$$ kW/m². Find the radiation pressure on an absorber, and the force on a perfectly reflecting sail of $$1$$ m² facing the Sun.
2. Find the force of a $$1$$ mW laser beam reflecting from a mirror at normal incidence.
3. A $$1$$ W circularly polarized beam of wavelength $$500$$ nm is absorbed by a small disc. Find the torque on the disc.
4. A shell of radius $$R$$ carries charge $$Q$$ uniformly. Use the stress tensor to find the force of the northern half on the southern half.
5. Use the stress tensor to show that the plates of a capacitor with $$\pm\sigma$$ attract with force $$\sigma^2/2\epsilon_0$$ per unit area.
6. *(NET)* $$\vec E=E_0\sin(\omega t-kz)\hat y$$ in vacuum, and $$\vec B=0$$ at $$t=kz/\omega$$. Find $$\vec B$$ and $$\vec S$$.
7. *(NET)* An oscillating source has, at distance $$r$$, $$\vec E=\dfrac{A\cos\omega t}{2\pi\epsilon_0r}\hat\theta$$ and $$\vec H=\dfrac{B\cos\omega t}{\mu_0r}\hat\phi$$. Find the average power radiated.

<details markdown="1">
<summary>Answers</summary>

1. $$P=I/c\approx4.5\ \mu$$Pa on an absorber. On the reflecting sail, $$F=2IA/c\approx9\ \mu$$N.
2. $$F=2P/c\approx6.7\times10^{-12}$$ N.
3. Torque $$=P/\omega=P\lambda/2\pi c\approx2.7\times10^{-16}$$ N m.
4. Integrate $$T_{rr}=\tfrac{\epsilon_0}{2}E^2$$, with $$E=Q/4\pi\epsilon_0R^2$$ just outside, over the northern hemisphere, keeping the $$z$$-component:
   $$
   F=\frac{\epsilon_0}{2}E^2\cdot\pi R^2=\frac{Q^2}{32\pi\epsilon_0R^2}.
   $$
5. Enclose one plate in a box. Only the face between the plates has a field, $$E=\sigma/\epsilon_0$$ normal to it, where $$T_{zz}=\tfrac{\epsilon_0}{2}E^2=\sigma^2/2\epsilon_0$$, pulling the plate toward the other.
6. $$\vec B=-\dfrac{kE_0}{\omega}\sin(\omega t-kz)\hat x$$ and $$\vec S=\dfrac{k}{\mu_0\omega}E_0^2\sin^2(\omega t-kz)\hat z$$.
7. $$\vec S=\dfrac{AB\cos^2\omega t}{2\pi\epsilon_0\mu_0r^2}\hat r$$; through a sphere, $$P=2ABc^2\cos^2\omega t$$, with average $$ABc^2$$.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
