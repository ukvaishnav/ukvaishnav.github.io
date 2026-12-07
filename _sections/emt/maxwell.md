---
title: "Maxwell's equations"
layout: course-section
---

## The trouble with Ampère's law

Charge a parallel-plate capacitor with current $$I$$. Take a loop around the wire and apply $$\oint\vec B\cdot d\vec l=\mu_0I_{\text{enc}}$$.

- For a flat surface pierced by the wire, $$I_{\text{enc}}=I$$.
- For a surface bulging through the gap between the plates, $$I_{\text{enc}}=0$$.

The left side is the same in both cases, so the law contradicts itself. Mathematically: the divergence of $$\nabla\times\vec B=\mu_0\vec J$$ demands $$\nabla\cdot\vec J=0$$, but charge conservation says $$\nabla\cdot\vec J=-\partial\rho/\partial t$$, which is non-zero on the plates.

## Displacement current

Using Gauss's law, $$\partial\rho/\partial t=\epsilon_0\nabla\cdot\partial\vec E/\partial t$$, so $$\vec J+\epsilon_0\partial\vec E/\partial t$$ is divergence-free. Maxwell replaced $$\vec J$$ by this sum:

$$
\nabla\times\vec B=\mu_0\vec J+\mu_0\epsilon_0\frac{\partial\vec E}{\partial t},
\qquad
\oint\vec B\cdot d\vec l=\mu_0I_{\text{enc}}+\mu_0\epsilon_0\frac{d\Phi_E}{dt}.
$$

The **displacement current** is $$I_d=\epsilon_0\,d\Phi_E/dt$$, with density $$\vec J_d=\epsilon_0\,\partial\vec E/\partial t$$. In the capacitor, $$\Phi_E=q/\epsilon_0$$, so $$I_d=dq/dt=I$$: the two surfaces now agree.

Conduction current and displacement current compared:

- $$\vec J$$ comes from moving charge; $$\vec J_d$$ from a changing electric field.
- In vacuum $$\vec J=0$$, but $$\vec J_d$$ need not be.
- Both produce magnetic fields in exactly the same way.

## Maxwell's equations

$$
\begin{aligned}
\nabla\cdot\vec E&=\frac{\rho}{\epsilon_0} &&\text{(Gauss)}\\
\nabla\cdot\vec B&=0 &&\text{(no monopoles)}\\
\nabla\times\vec E&=-\frac{\partial\vec B}{\partial t} &&\text{(Faraday)}\\
\nabla\times\vec B&=\mu_0\vec J+\mu_0\epsilon_0\frac{\partial\vec E}{\partial t} &&\text{(Ampère–Maxwell)}
\end{aligned}
$$

Together with the Lorentz force $$\vec F=q(\vec E+\vec v\times\vec B)$$, they contain all of classical electrodynamics. Charge conservation, $$\partial_t\rho+\nabla\cdot\vec J=0$$, follows from them.

In matter, with $$\vec D=\epsilon_0\vec E+\vec P$$ and $$\vec H=\vec B/\mu_0-\vec M$$:

$$
\nabla\cdot\vec D=\rho_f,\qquad \nabla\times\vec H=\vec J_f+\frac{\partial\vec D}{\partial t},
$$

and the other two are unchanged.

## Going deeper

- The displacement current was first confirmed indirectly, through Hertz's detection of electromagnetic waves (1888); a direct measurement of the magnetic field between capacitor plates is much harder because the field is tiny (Carver and Rajhel, 1974).
- Maxwell's equations are not independent: the two divergence equations follow from the curl equations plus charge conservation, given initial data.

## Exercises

1. A capacitor with circular plates of radius $$a$$ charges through a resistor $$R$$ from a battery $$V_0$$. Find $$B$$ between the plates at distance $$r<a$$ from the axis.
2. *(PYQ)* $$\vec E=\dfrac{q}{4\pi\epsilon_0}\dfrac{\theta(vt-r)}{r^2}\hat r$$ and $$\vec B=0$$, where $$\theta$$ is the step function. Find $$\rho$$ and $$\vec J$$.
3. Which of Maxwell's equations have no source term in any medium?

<details markdown="1">
<summary>Answers</summary>

1. The current is $$I=(V_0/R)e^{-t/RC}$$, and the displacement current enclosed is $$Ir^2/a^2$$. So
   $$
   B=\frac{\mu_0Ir}{2\pi a^2}=\frac{\mu_0V_0r}{2\pi Ra^2}e^{-t/RC}.
   $$
2. Using $$\nabla\cdot(\hat r/r^2)=4\pi\delta^3(\vec r)$$ and $$\partial_r\theta(vt-r)=-\delta(vt-r)$$:
   $$
   \rho=q\,\delta^3(\vec r)\,\theta(vt)-\frac{q}{4\pi r^2}\delta(vt-r).
   $$
   Since $$\vec B=0$$, $$\vec J=-\epsilon_0\partial_t\vec E=-\dfrac{qv}{4\pi r^2}\delta(vt-r)\hat r$$. A shell of negative charge flies outward at speed $$v$$, leaving the point charge behind.
3. $$\nabla\cdot\vec B=0$$ and Faraday's law.

</details>
