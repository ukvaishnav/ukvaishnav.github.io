---
title: The Kronig–Penney model
layout: course-section
---

Bloch's theorem tells us what the eigenstates look like but not how to find the energies. The Kronig–Penney model is a one-dimensional potential simple enough to solve exactly and rich enough to show bands and gaps.

## The model

Take a row of square barriers of height $$V_0$$ and width $$b$$, separated by wells of width $$a$$ (where $$V = 0$$), repeating with period $$a + b$$.

![The Kronig–Penney potential, a periodic array of square barriers](/assets/images/cmp/kronig-penney-potential.svg)

For energies $$E < V_0$$ the solutions are:

- **In a well** (region where $$V = 0$$): $$\psi = Ae^{iKx} + Be^{-iKx}$$, with $$K = \sqrt{2mE}/\hbar$$.
- **In a barrier** ($$V = V_0$$): $$\psi = Ce^{Qx} + De^{-Qx}$$, with $$Q = \sqrt{2m(V_0 - E)}/\hbar$$.

The wavefunction and its derivative must be continuous at each boundary, and Bloch's theorem requires $$\psi(x + a + b) = e^{ik(a+b)}\psi(x)$$. Imposing these four conditions gives a homogeneous linear system for $$A, B, C, D$$. A non-trivial solution exists only if the determinant of the coefficient matrix vanishes. After some algebra this condition reads

$$\cos k(a+b) = \cos Ka\,\cosh Qb + \frac{Q^2 - K^2}{2KQ}\sin Ka\,\sinh Qb.$$

## The delta-function limit

The usual textbook (and exam) form takes the limit $$b \to 0$$ and $$V_0 \to \infty$$ while keeping the **barrier strength** $$P = V_0 b$$ (in suitable units: $$P = mV_0ba/\hbar^2$$) fixed. The barriers become delta functions, $$V(x) = \sum_n V_0b\,\delta(x - na)$$, and the condition simplifies to the **Kronig–Penney equation**

$$\boxed{\;P\,\frac{\sin Ka}{Ka} + \cos Ka = \cos ka\;}$$

with $$K = \sqrt{2mE}/\hbar$$. Here $$k$$ is the Bloch wavevector, and $$a$$ is the lattice period.

## Bands and gaps

The right-hand side, $$\cos ka$$, can only take values between $$-1$$ and $$+1$$. The left-hand side is a function of $$E$$ (through $$K$$); where it lies outside $$[-1, 1]$$, no real $$k$$ exists: those energies are **forbidden**.

![Left-hand side of the Kronig–Penney equation as a function of Ka, with allowed energy bands shaded where the curve lies between −1 and +1](/assets/images/cmp/kronig-penney-bands.svg)

- The allowed bands are the intervals where $$\lvert P\sin Ka/Ka + \cos Ka\rvert \le 1$$.
- Gaps open at $$Ka = n\pi$$, i.e. at $$k = n\pi/a$$, the Brillouin zone boundaries.
- As $$P$$ grows, the bands narrow and the gaps widen.

**Limiting cases.**

- $$P \to 0$$ (no barriers): $$\cos Ka = \cos ka$$, so $$K = k$$ and $$E = \hbar^2k^2/2m$$: the **free-electron** parabola, with no gaps.
- $$P \to \infty$$ (impenetrable barriers): the equation can only be satisfied when $$\sin Ka = 0$$, so $$Ka = n\pi$$. The bands shrink to discrete levels, $$E_n = n^2\pi^2\hbar^2/2ma^2$$, those of an isolated well of width $$a$$. This is the **tight-binding** limit (see the section on [tight binding](../tight-binding/)).

**Demo:** *Kronig–Penney bands: a slider for the barrier strength $$P$$ shows the allowed bands on the $$\cos ka$$ graph and the resulting $$E(k)$$* (in preparation)

## Going deeper

*To be written: the full finite-barrier derivation with the transfer matrix; the effective mass of the band edges; the Kronig–Penney model as the starting point for photonic crystals and superlattices; connection to the Mathieu equation.*

## Exercises

1. For the delta-barrier Kronig–Penney model, show that for $$P \to 0$$ the dispersion becomes $$E = \hbar^2k^2/2m$$.
2. In the limit $$P \to \infty$$, find the allowed energies.
3. Where, in $$k$$, do the gaps open, and why does that match the Bragg condition?
4. Sketch $$E(k)$$ in the extended and reduced zone schemes for a moderate $$P$$.

<details markdown="1"><summary>Answers</summary>

1. With $$P = 0$$, $$\cos Ka = \cos ka$$, so $$K = k$$ (mod reciprocal lattice vectors), giving $$E = \hbar^2K^2/2m = \hbar^2k^2/2m$$.
2. For large $$P$$ the left side is dominated by $$P\sin Ka/Ka$$, so we need $$\sin Ka \approx 0$$: $$Ka = n\pi$$ and $$E_n = \dfrac{\hbar^2n^2\pi^2}{2ma^2}$$, the levels of a particle in a box of width $$a$$.
3. Gaps open at $$Ka = n\pi$$, where $$k = n\pi/a$$, i.e. $$2k = nG$$ with $$G = 2\pi/a$$. This is the 1D Bragg condition for the reflection of the electron wave by the lattice.
4. The extended-zone curve is the parabola $$\hbar^2k^2/2m$$ with jumps at $$k = n\pi/a$$; the reduced-zone curve folds all the branches into $$-\pi/a < k \le \pi/a$$.

</details>
