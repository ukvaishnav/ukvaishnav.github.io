---
title: "Thermodynamic potentials: U, F, H and G"
layout: course-section
---

The internal energy $U(S, V, N)$ contains everything there is to know about a system's equilibrium thermodynamics. But its natural variables are awkward to control in an experiment.

- **Entropy** can be held fixed only by isolating the system thermally and changing it reversibly. There is no wall that fixes the entropy directly.
- **Volume** is easy to fix with rigid walls, but many experiments, for example anything done in an open container, happen at fixed **pressure** instead (that of the atmosphere).
- What we can fix easily, instead of the entropy, is the **temperature**, by putting the system in contact with a heat bath.

The temperature is $\partial U/\partial S$ and the pressure is $-\partial U/\partial V$. So we want energy-like functions that carry the same information as $U$ but in which a derivative of $U$, such as $T$ or $P$, replaces the corresponding variable. These functions are the **thermodynamic potentials**, and the tool for constructing them is the **Legendre transform**.

## The Legendre transform

Consider a curve $y = f(x)$. The usual way to describe it is to give the height $y$ at each $x$. Suppose instead we want to describe the same curve in terms of its **slope**, $m = f'(x)$.

The slope alone is not enough. Shift the curve up or down and the slope at each $x$ is unchanged, so the slope as a function of $x$ describes a whole family of curves, not one. What does single out the curve is the **intercept**: draw the tangent at each point and extend it back to the $y$-axis. A straight line has equation $y = mx + c$, so the tangent at $x$ meets the axis at

$$
c = f(x) - m\,x , \qquad m = f'(x) .
$$

Finally, solve $m = f'(x)$ for $x$ as a function of $m$ (this needs each slope to occur only once, that is, the slope must change monotonically, so the curve is convex or concave) and substitute. The result, $c(m)$, is the **Legendre transform** of $f$. Knowing the intercept for every slope, we can draw all the tangent lines, and they trace out the original curve as their envelope. No information is lost.

The rule to remember: **to replace a variable $x$ by its conjugate slope $m = \partial f/\partial x$, subtract the product $m\,x$.**

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/legendre-transform.svg' | relative_url }}" alt="A convex curve with several tangent lines; one tangent is highlighted with its slope and its intercept on the vertical axis">
  <figcaption>The Legendre transform describes a curve by the intercepts of its tangents. Knowing the intercept $c$ for every slope $m$, we can draw all the tangents, and they trace out the curve.</figcaption>
</figure>

You have met this before in mechanics. The Lagrangian $L(q, \dot{q})$ is a function of position and velocity. To describe the motion in terms of the conjugate momentum $p = \partial L/\partial\dot{q}$ instead of $\dot{q}$, we form

$$
H(q, p) = p\,\dot{q} - L ,
$$

the Hamiltonian. (The overall sign is the opposite of $c$ above, so that $H$ is the energy.) Simply substituting $\dot{q}(q, p)$ into $L$ would not do: like the slope alone, the result would not be a function of $q$ and $p$ whose derivatives give the equations of motion.

## The four potentials

Applying the Legendre transform to $U(S, V, N)$, with $T = \partial U/\partial S$ and $-P = \partial U/\partial V$, gives three new potentials. We list them with their differentials, which follow from $dU = T\,dS - P\,dV + \mu\,dN$.

### Internal energy, $U(S, V, N)$

$$
dU = T\,dS - P\,dV + \mu\,dN
$$

$$
T = \left(\frac{\partial U}{\partial S}\right)_{V,N}, \quad
P = -\left(\frac{\partial U}{\partial V}\right)_{S,N}, \quad
\mu = \left(\frac{\partial U}{\partial N}\right)_{S,V} .
$$

### Helmholtz free energy, $F(T, V, N)$

Replace $S$ by $T$: subtract $TS$.

$$
F = U - TS ,
\qquad
dF = -S\,dT - P\,dV + \mu\,dN
$$

$$
S = -\left(\frac{\partial F}{\partial T}\right)_{V,N}, \quad
P = -\left(\frac{\partial F}{\partial V}\right)_{T,N}, \quad
\mu = \left(\frac{\partial F}{\partial N}\right)_{T,V} .
$$

The free energy is the natural potential for a system at fixed temperature and volume, in contact with a heat bath.

### Enthalpy, $H(S, P, N)$

Replace $V$ by $P$: subtract $(-P)V$, that is, add $PV$.

$$
H = U + PV ,
\qquad
dH = T\,dS + V\,dP + \mu\,dN
$$

$$
T = \left(\frac{\partial H}{\partial S}\right)_{P,N}, \quad
V = \left(\frac{\partial H}{\partial P}\right)_{S,N}, \quad
\mu = \left(\frac{\partial H}{\partial N}\right)_{S,P} .
$$

At constant pressure, $dH = T\,dS = \text{đ}Q_{\text{rev}}$: the change in enthalpy is the heat absorbed. This is why chemists, who work at atmospheric pressure, quote "heats of reaction" as enthalpy changes.

### Gibbs free energy, $G(T, P, N)$

Replace both $S$ and $V$:

$$
G = U - TS + PV ,
\qquad
dG = -S\,dT + V\,dP + \mu\,dN
$$

$$
S = -\left(\frac{\partial G}{\partial T}\right)_{P,N}, \quad
V = \left(\frac{\partial G}{\partial P}\right)_{T,N}, \quad
\mu = \left(\frac{\partial G}{\partial N}\right)_{T,P} .
$$

The Gibbs free energy is the natural potential at fixed temperature and pressure, the conditions of most laboratory experiments and of phase transitions.

### Natural variables

| Potential | Definition | Natural variables | Differential |
|---|---|---|---|
| $U$ | — | $S, V, N$ | $T\,dS - P\,dV + \mu\,dN$ |
| $F$ | $U - TS$ | $T, V, N$ | $-S\,dT - P\,dV + \mu\,dN$ |
| $H$ | $U + PV$ | $S, P, N$ | $T\,dS + V\,dP + \mu\,dN$ |
| $G$ | $U - TS + PV$ | $T, P, N$ | $-S\,dT + V\,dP + \mu\,dN$ |

Each potential *can* be written as a function of other variables. We could write $U$ as a function of $T$, $P$ and $N$, for example. Nothing forbids it, but the partial derivatives are then no longer simple quantities like $T$, $-P$ and $\mu$. For instance, $(\partial U/\partial N)_{T,P}$ is not $\mu$, because a different pair of variables is held constant. Only in its natural variables does each potential's differential have the simple form in the table. That is what makes them natural.

## The chemical potential and the Gibbs–Duhem relation

Substitute the Euler relation, $U = TS - PV + \mu N$, into the definition of $G$:

$$
G = U - TS + PV = \mu N .
$$

> The chemical potential is the Gibbs free energy per particle: $\mu = G/N$.

Now compare $dG = d(\mu N) = \mu\,dN + N\,d\mu$ with $dG = -S\,dT + V\,dP + \mu\,dN$. The $\mu\,dN$ terms cancel, leaving the **Gibbs–Duhem relation**,

$$
N\,d\mu = -S\,dT + V\,dP .
$$

It shows that the three intensive variables $T$, $P$ and $\mu$ are not independent: if two of them change, the change in the third is fixed. It lets us find $\mu$ as a function of $T$ and $P$.

## Exercises

1. Starting from $dU = T\,dS - P\,dV + \mu\,dN$, derive $dF$, $dH$ and $dG$.
2. Find the Legendre transform of $f(x) = x^2$. Check that transforming again returns $f$ (up to sign conventions).
3. Show that the heat absorbed by a system at constant volume is $\Delta U$, and at constant pressure is $\Delta H$. Hence show that $C_V = (\partial U/\partial T)_V$ and $C_P = (\partial H/\partial T)_P$.
4. For one mole of ideal gas, $G(T, P) = G_0(T) + RT\ln(P/P_0)$. Find $V$ and $\mu$.

<details markdown="1">
<summary>Answers</summary>

1. $dF = dU - T\,dS - S\,dT = -S\,dT - P\,dV + \mu\,dN$; $dH = dU + P\,dV + V\,dP = T\,dS + V\,dP + \mu\,dN$; $dG = dF + P\,dV + V\,dP = -S\,dT + V\,dP + \mu\,dN$.
2. $m = 2x$, so $x = m/2$ and $c = x^2 - mx = -m^2/4$. Transforming $c(m)$ back: $dc/dm = -m/2 = -x$, and $c - m\,(dc/dm) = -m^2/4 + m^2/2 = m^2/4 = x^2$.
3. With no other work, $\text{đ}Q = dU + P\,dV$. At constant $V$ this is $dU$; at constant $P$ it is $d(U + PV) = dH$. Dividing by $dT$ gives the heat capacities.
4. $V = (\partial G/\partial P)_T = RT/P$ (the ideal gas law). For one mole, $\mu = G/N_A$, or per mole $\mu = G_0(T) + RT\ln(P/P_0)$.

</details>
