---
title: Maxwell relations and their applications
layout: course-section
---

Each thermodynamic potential is a function of two (or, with $N$, three) variables, and its first derivatives are thermodynamic quantities. The **Maxwell relations** come from looking at its *second* derivatives.

## Where they come from

For any well-behaved function $z(x, y)$, the order of differentiation does not matter:

$$
\frac{\partial}{\partial y}\left(\frac{\partial z}{\partial x}\right)_y \Bigg|_x
=
\frac{\partial}{\partial x}\left(\frac{\partial z}{\partial y}\right)_x \Bigg|_y .
$$

This **symmetry of mixed second derivatives** is the same condition as the one for $dz$ to be exact. Apply it to each potential (with $N$ fixed).

**From $U(S, V)$**, with $dU = T\,dS - P\,dV$: $\;T = (\partial U/\partial S)_V$ and $-P = (\partial U/\partial V)_S$, so

$$
\left(\frac{\partial T}{\partial V}\right)_S = -\left(\frac{\partial P}{\partial S}\right)_V .
$$

**From $F(T, V)$**, with $dF = -S\,dT - P\,dV$:

$$
\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial P}{\partial T}\right)_V .
$$

**From $H(S, P)$**, with $dH = T\,dS + V\,dP$:

$$
\left(\frac{\partial T}{\partial P}\right)_S = \left(\frac{\partial V}{\partial S}\right)_P .
$$

**From $G(T, P)$**, with $dG = -S\,dT + V\,dP$:

$$
\left(\frac{\partial S}{\partial P}\right)_T = -\left(\frac{\partial V}{\partial T}\right)_P .
$$

## Why they are useful

Each Maxwell relation equates a derivative that is hard to measure with one that is easy to measure.

Take the relation from $G$. The left side, $(\partial S/\partial P)_T$, asks how the entropy changes when the pressure is changed at constant temperature. Measuring a change of entropy means measuring heat, $\text{đ}Q_{\text{rev}} = T\,dS$, and heat is notoriously hard to measure accurately: some always leaks away through the heater, the container and the surroundings. The right side, $(\partial V/\partial T)_P$, asks how much the substance expands when heated at constant pressure: just a ruler and a thermometer. In fact it is $V\alpha$, where $\alpha$ is the volume expansion coefficient.

Similarly, the relation from $F$ replaces $(\partial S/\partial V)_T$, a heat measurement, by $(\partial P/\partial T)_V$: fix the walls, warm the substance, and read the pressure gauge. And the relation from $U$ replaces $(\partial P/\partial S)_V$ by $(\partial T/\partial V)_S$: expand the system without letting heat in or out, and read the thermometer.

The Maxwell relations let us replace derivatives involving entropy, which cannot be measured directly, by derivatives of $P$, $V$ and $T$, which can.

## The thermodynamic square

There is a convenient mnemonic for all of this. Arrange the four potentials and their variables in a square, reading around it (starting from the bottom middle and going clockwise) as **"G**ood **P**hysicists **H**ave **S**tudied **U**nder **V**ery **F**ine **T**eachers", and put a minus sign on $S$ and $P$:

<table style="border-collapse:collapse;margin:1.5rem auto;text-align:center;font-size:1.15rem">
<tr><td style="border:1px solid #9ca3af;width:3rem;height:3rem">−<i>S</i></td><td style="border:1px solid #9ca3af;width:3rem;font-weight:bold"><i>U</i></td><td style="border:1px solid #9ca3af;width:3rem"><i>V</i></td></tr>
<tr><td style="border:1px solid #9ca3af;height:3rem;font-weight:bold"><i>H</i></td><td style="border:1px solid #9ca3af"></td><td style="border:1px solid #9ca3af;font-weight:bold"><i>F</i></td></tr>
<tr><td style="border:1px solid #9ca3af;height:3rem">−<i>P</i></td><td style="border:1px solid #9ca3af;font-weight:bold"><i>G</i></td><td style="border:1px solid #9ca3af"><i>T</i></td></tr>
</table>

The potentials sit in the middles of the sides; the variables sit at the corners.

**Natural variables.** Each potential's natural variables are the two corners on its side: $U(S, V)$, $F(V, T)$, $G(T, P)$, $H(P, S)$.

**Differentials.** In the differential of a potential, the coefficient of each natural variable is the corner **diagonally opposite** it, with that corner's sign. For example, for $F$: opposite $V$ is $-P$, and opposite $T$ is $-S$, so $dF = -S\,dT - P\,dV$. For $G$: opposite $T$ is $-S$, opposite $P$ is $V$, so $dG = -S\,dT + V\,dP$.

**Maxwell relations.** Pick a side, with corners $X$ and $Y$ (the natural variables of the potential on it). Let $A$ be the corner next to $X$ that is not on the side, and $B$ the corner next to $Y$ that is not on the side. Then

$$
\left(\frac{\partial A}{\partial X}\right)_Y = \pm\left(\frac{\partial B}{\partial Y}\right)_X ,
$$

with a minus sign if exactly one of $A$ and $B$ carries a minus sign in the square, and a plus sign otherwise. On the square, each derivative traces an "L": from $A$ to $X$ (the denominator) and on to $Y$ (held constant).

For example, take the right-hand side ($F$), with $X = V$, $Y = T$. Then $A = S$ and $B = P$, both with minus signs, so $(\partial S/\partial V)_T = +(\partial P/\partial T)_V$. For the bottom side ($G$), with $X = P$, $Y = T$: $A = S$ (minus) and $B = V$ (plus), so $(\partial S/\partial P)_T = -(\partial V/\partial T)_P$. Check the other two sides yourself against the list above.

## Applications

In the problems below, $\alpha = \dfrac{1}{V}\left(\dfrac{\partial V}{\partial T}\right)_P$ is the volume expansion coefficient and $\kappa_T = -\dfrac{1}{V}\left(\dfrac{\partial V}{\partial P}\right)_T$ is the isothermal compressibility. By convention, when no subscript is given, $\alpha$ is taken at constant pressure and $\kappa$ at constant temperature.

### Heat released on compression

> Find $\left(\dfrac{\partial Q}{\partial P}\right)_T$, the heat absorbed per unit increase in pressure at constant temperature, in terms of $\alpha$.

For a reversible change, $\text{đ}Q = T\,dS$. Using the Maxwell relation from $G$,

$$
\left(\frac{\partial Q}{\partial P}\right)_T = T\left(\frac{\partial S}{\partial P}\right)_T = -T\left(\frac{\partial V}{\partial T}\right)_P = -\alpha TV .
$$

For most substances $\alpha > 0$, so compressing them isothermally releases heat.

### Heat capacity from the Gibbs free energy

> For one mole of a substance, $G(T, P) = RT\ln\left[\dfrac{aP}{(RT)^{5/2}}\right]$, where $a$ is a constant. Find $C_P$. Options: (a) $\tfrac{3}{2}R$ (b) $\tfrac{5}{2}R$ (c) $\tfrac{7}{2}R$ (d) $\tfrac{9}{2}R$.

The heat capacity at constant pressure is $C_P = \left(\dfrac{\text{đ}Q}{dT}\right)_P = T\left(\dfrac{\partial S}{\partial T}\right)_P$, so we first need $S$. From $dG = -S\,dT + V\,dP$,

$$
S = -\left(\frac{\partial G}{\partial T}\right)_P = -R\ln(aP) + \tfrac{5}{2}R\ln(RT) + \tfrac{5}{2}R .
$$

Only the middle term depends on $T$, so

$$
C_P = T\left(\frac{\partial S}{\partial T}\right)_P = T\cdot\frac{5R}{2T} = \frac{5}{2}R ,
$$

answer **(b)**. (This is the Gibbs free energy of a monatomic ideal gas, for which $C_P = C_V + R = \tfrac{5}{2}R$.)

### $C_P - C_V$ for any substance

> Find $C_P - C_V$ in terms of $T$, $V$, $\alpha$ and $\kappa_T$. Options: (a) $T\alpha\kappa_T$ (b) $TV\alpha/\kappa_T$ (c) $TV\alpha^2/\kappa_T$ (d) $TV\alpha^2\kappa_T$.

For an ideal gas we know $C_P - C_V = nR$; here we want the general result. We have

$$
C_P - C_V = T\left[\left(\frac{\partial S}{\partial T}\right)_P - \left(\frac{\partial S}{\partial T}\right)_V\right] .
$$

Treat $S$ as a function of $T$ and $V$:

$$
dS = \left(\frac{\partial S}{\partial T}\right)_V dT + \left(\frac{\partial S}{\partial V}\right)_T dV .
$$

Divide by $dT$ at constant $P$:

$$
\left(\frac{\partial S}{\partial T}\right)_P = \left(\frac{\partial S}{\partial T}\right)_V + \left(\frac{\partial S}{\partial V}\right)_T\left(\frac{\partial V}{\partial T}\right)_P .
$$

So

$$
C_P - C_V = T\left(\frac{\partial S}{\partial V}\right)_T\left(\frac{\partial V}{\partial T}\right)_P .
$$

The second factor is $V\alpha$. For the first, use the Maxwell relation from $F$ and then the cyclic relation:

$$
\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial P}{\partial T}\right)_V = -\left(\frac{\partial P}{\partial V}\right)_T\left(\frac{\partial V}{\partial T}\right)_P = \frac{1}{V\kappa_T}\cdot V\alpha = \frac{\alpha}{\kappa_T} .
$$

Therefore

$$
C_P - C_V = \frac{TV\alpha^2}{\kappa_T} ,
$$

answer **(c)**. For an ideal gas, $\alpha = 1/T$ and $\kappa_T = 1/P$, giving $C_P - C_V = PV/T = nR$, Mayer's relation. Since $\kappa_T > 0$ for any stable substance, the result also shows that $C_P \geq C_V$ always.

## Exercises

1. Derive the four Maxwell relations from the thermodynamic square, and check them against the list above.
2. Show that $\left(\dfrac{\partial U}{\partial V}\right)_T = T\left(\dfrac{\partial P}{\partial T}\right)_V - P$. Hence show that the internal energy of an ideal gas does not depend on its volume.
3. For a van der Waals gas, $\left(P + \dfrac{an^2}{V^2}\right)(V - nb) = nRT$. Use exercise 2 to find $(\partial U/\partial V)_T$.
4. For water at 4 °C, $\alpha = 0$. What is $C_P - C_V$ there?

<details markdown="1">
<summary>Answers</summary>

1. See the worked examples for $F$ and $G$. For $U$ (top side, $X = S$, $Y = V$): $A = P$ (minus) and $B = T$, so $(\partial P/\partial S)_V = -(\partial T/\partial V)_S$. For $H$ (left side, $X = S$, $Y = P$): $A = V$ and $B = T$, so $(\partial V/\partial S)_P = (\partial T/\partial P)_S$.
2. From $dU = T\,dS - P\,dV$, $(\partial U/\partial V)_T = T(\partial S/\partial V)_T - P$; then use $(\partial S/\partial V)_T = (\partial P/\partial T)_V$. For an ideal gas $T(\partial P/\partial T)_V = T\cdot nR/V = P$, so $(\partial U/\partial V)_T = 0$.
3. $P = \dfrac{nRT}{V - nb} - \dfrac{an^2}{V^2}$, so $T(\partial P/\partial T)_V - P = an^2/V^2$. The attraction between molecules makes $U$ increase with volume.
4. Zero: $C_P = C_V$ at the density maximum of water.

</details>
