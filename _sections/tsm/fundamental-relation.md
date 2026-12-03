---
title: The fundamental relation and the Euler relation
layout: course-section
---

From here on, thermodynamics becomes more mathematical. The fundamental equation,

$$
dU = T\,dS - P\,dV ,
$$

is a relation between exact differentials, and much of its power comes from reading it as a statement in multivariable calculus. We first collect the calculus we need.

## Some multivariable calculus

### Partial derivatives and exact differentials

Let $z$ be a function of two variables, $z = z(x, y)$. A small change in $z$ is

$$
dz = \left(\frac{\partial z}{\partial x}\right)_y dx + \left(\frac{\partial z}{\partial y}\right)_x dy ,
$$

where the subscript records the variable held constant. Conversely, if we are told that

$$
dz = A(x, y)\,dx + B(x, y)\,dy
$$

and that $dz$ is exact (the change of a genuine function $z$), then we can read off

$$
A = \left(\frac{\partial z}{\partial x}\right)_y, \qquad B = \left(\frac{\partial z}{\partial y}\right)_x .
$$

### Two identities

The relation $z(x, y)$ can be inverted to give $x$ as a function of $y$ and $z$:

$$
dx = \left(\frac{\partial x}{\partial y}\right)_z dy + \left(\frac{\partial x}{\partial z}\right)_y dz .
$$

Solving this for $dz$,

$$
dz = \frac{1}{(\partial x/\partial z)_y}\,dx - \frac{(\partial x/\partial y)_z}{(\partial x/\partial z)_y}\,dy ,
$$

and comparing with the expression for $dz$ above gives two identities that we will use again and again.

**1. The reciprocal relation.** A partial derivative can be inverted, **provided the same variable is held constant**:

$$
\left(\frac{\partial z}{\partial x}\right)_y = \frac{1}{(\partial x/\partial z)_y} .
$$

**2. The cyclic relation.**

$$
\left(\frac{\partial z}{\partial y}\right)_x = -\frac{(\partial x/\partial y)_z}{(\partial x/\partial z)_y} ,
\qquad\text{equivalently}\qquad
\left(\frac{\partial x}{\partial y}\right)_z\left(\frac{\partial y}{\partial z}\right)_x\left(\frac{\partial z}{\partial x}\right)_y = -1 .
$$

Note the minus sign. If you "cancel" the $\partial x$'s in the first form as if they were ordinary fractions, you get the wrong sign: partial derivatives are not fractions, because a different variable is held constant in each.

## Two representations

Read the fundamental equation as a statement about the function $U$:

$$
dU = T\,dS - P\,dV .
$$

It says, first, that $U$ is naturally a function of $S$ and $V$, and second, that

$$
T = \left(\frac{\partial U}{\partial S}\right)_V, \qquad P = -\left(\frac{\partial U}{\partial V}\right)_S .
$$

This is the **energy representation**. Rearranged, the same equation reads

$$
dS = \frac{1}{T}\,dU + \frac{P}{T}\,dV ,
$$

which says that $S$ is a function of $U$ and $V$, with

$$
\frac{1}{T} = \left(\frac{\partial S}{\partial U}\right)_V, \qquad \frac{P}{T} = \left(\frac{\partial S}{\partial V}\right)_U .
$$

This is the **entropy representation**. The two are consistent (you can check this with the reciprocal and cyclic relations), and either can be used. We will mostly use the energy representation, but the entropy representation will be the natural one when we come to statistical mechanics, where entropy is calculated by counting microstates.

These derivatives can be taken as *definitions* of temperature and pressure. In particular, $1/T = (\partial S/\partial U)_V$ is the most general definition of temperature.

## Changing the number of particles: the chemical potential

So far the number of particles $N$ has been fixed. If particles can enter or leave the system, adding $dN$ particles changes the energy too, and the fundamental equation gains a term:

$$
dU = T\,dS - P\,dV + \mu\,dN .
$$

The coefficient

$$
\mu = \left(\frac{\partial U}{\partial N}\right)_{S, V}
$$

is the **chemical potential**: the energy needed to add one particle to the system while keeping its entropy and volume fixed. The term $\mu\,dN$ is sometimes called *chemical work*; despite the name it has nothing in particular to do with chemistry. Just as a pressure difference drives a change of volume and a temperature difference drives a flow of heat, a difference in chemical potential drives a flow of particles.

With this term, $U$ is a function of $S$, $V$ and $N$, all of them extensive.

## The Euler relation

Because $U$, $S$, $V$ and $N$ are all extensive, scaling the system up by a factor $\lambda$ (putting $\lambda$ copies side by side) scales them all by $\lambda$:

$$
U(\lambda S, \lambda V, \lambda N) = \lambda\,U(S, V, N) .
$$

In mathematical language, $U$ is a **homogeneous function of degree 1**. Differentiate both sides with respect to $\lambda$:

$$
\frac{\partial U}{\partial(\lambda S)}\,S + \frac{\partial U}{\partial(\lambda V)}\,V + \frac{\partial U}{\partial(\lambda N)}\,N = U(S, V, N) .
$$

The derivatives are $T$, $-P$ and $\mu$ (evaluated for the scaled system, but they are intensive, so they do not change). Setting $\lambda = 1$:

> **Euler relation.**
>
> $$
> U = TS - PV + \mu N .
> $$

This is a remarkably simple relation, true for any system. Its simplicity is deceptive, though: $T$, $P$ and $\mu$ are themselves complicated functions of $S$, $V$ and $N$, which the relation does not tell us.

## Exercises

1. Check the cyclic relation for an ideal gas, with $x$, $y$, $z$ = $P$, $V$, $T$.
2. Using the reciprocal and cyclic relations, show that the energy and entropy representations give the same expressions for $T$ and $P$.
3. Show that $\omega = y\,dx - x\,dy$ is not exact. Show that $\omega/(x^2 + y^2)$ is exact, and find the function it is the differential of. (Hint: a combination $A\,dx + B\,dy$ is exact when $\partial A/\partial y = \partial B/\partial x$; and $x\,dy - y\,dx = x^2\,d(y/x)$.)
4. The entropy of an ideal monatomic gas has the form $S = Nk_B\ln\left[\dfrac{V}{N}\left(\dfrac{U}{N}\right)^{3/2}\right] + \text{constant}\times N$. Use the entropy representation to find $U(T)$ and the equation of state.

<details markdown="1">
<summary>Answers</summary>

1. $(\partial P/\partial V)_T = -nRT/V^2$, $(\partial V/\partial T)_P = nR/P$, $(\partial T/\partial P)_V = V/nR$. The product is $-nRT/(PV) = -1$.
2. From $U(S, V)$: $T = (\partial U/\partial S)_V$, so by the reciprocal relation $(\partial S/\partial U)_V = 1/T$. By the cyclic relation, $(\partial S/\partial V)_U = -(\partial U/\partial V)_S/(\partial U/\partial S)_V = P/T$.
3. $\partial(y)/\partial y = 1$ but $\partial(-x)/\partial x = -1$, so $\omega$ is not exact. For $\omega/(x^2+y^2)$: both mixed derivatives equal $(x^2 - y^2)/(x^2+y^2)^2$, so it is exact. Since $y\,dx - x\,dy = -x^2\,d(y/x)$, $\dfrac{\omega}{x^2+y^2} = -\dfrac{d(y/x)}{1 + (y/x)^2} = -d\left[\tan^{-1}(y/x)\right]$.
4. $1/T = (\partial S/\partial U)_V = \tfrac{3}{2}Nk_B/U$, so $U = \tfrac{3}{2}Nk_BT$. $P/T = (\partial S/\partial V)_U = Nk_B/V$, so $PV = Nk_BT$.

</details>
