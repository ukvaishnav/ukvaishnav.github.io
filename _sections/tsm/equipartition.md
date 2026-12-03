---
title: Equipartition theorem
layout: course-section
---
{% assign section_pages = site.pages | concat: site.documents | where: "layout", "course-section" %}

Classical mechanics lets us calculate the internal energy $U = \langle H \rangle$ of any system in equilibrium and relate it to the temperature. The tool is the equipartition theorem.

## The equipartition theorem

A degree of freedom is called **quadratic** if it appears in the Hamiltonian only as a square: $p_x^2/2m$, $\tfrac{1}{2}I\omega^2$, $\tfrac{1}{2}kx^2$, and so on.

> **Equipartition theorem.** In a classical system in equilibrium at temperature $T$, every quadratic degree of freedom has the same average energy,
>
> $$
> \tfrac{1}{2} k_B T .
> $$

Here $k_B = 1.38 \times 10^{-23}\ \text{J K}^{-1}$ is **Boltzmann's constant**. It is essentially a conversion factor between temperature and energy.

The energy is shared *equally* among the quadratic degrees of freedom, which is where the name comes from. All the degrees of freedom in the molecular table of the degrees-of-freedom section are quadratic: translational ($p^2$), rotational ($\omega^2$) and vibrational ($p^2$ and $x^2$). So for molecules we can apply the theorem directly.

### Internal energy of an ideal gas

A molecule with $f$ quadratic degrees of freedom has average energy $\tfrac{f}{2}k_B T$. In an ideal gas the molecules do not interact, so the energies of the $N$ molecules simply add:

$$
U = N \,\frac{f}{2}\, k_B T .
$$

For example, a monatomic gas has $U = \tfrac{3}{2}Nk_BT$, and a gas of rigid diatomic molecules has $U = \tfrac{5}{2}Nk_BT$.

## The generalised equipartition theorem

The equipartition theorem is a special case of a more general result, which also covers degrees of freedom that are not quadratic. Label all the phase-space variables (positions and momenta alike) as $x_1, x_2, \dots$.

> **Generalised equipartition theorem.** For a classical system in equilibrium at temperature $T$,
>
> $$
> \left\langle x_m \frac{\partial H}{\partial x_n} \right\rangle = k_B T\, \delta_{mn} .
> $$

Here $\delta_{mn}$ is the **Kronecker delta**: it equals 1 when $m = n$ and 0 otherwise. We will prove this theorem when we study the canonical ensemble. (The proof assumes that $H$ grows without bound at the edges of phase space, so that boundary terms vanish.)

### Example: a non-quadratic potential

Consider a particle with Hamiltonian

$$
H = \frac{p^2}{2m} + \frac{1}{2}k\,\lvert q\rvert^{\alpha}, \qquad \alpha > 0 ,
$$

and call the two terms $H_p$ and $H_q$. It has two degrees of freedom, $q$ and $p$.

**Taking $x_m = x_n = q$:** we have $\partial H/\partial q = \tfrac{\alpha}{2}k\,\lvert q\rvert^{\alpha-1}\operatorname{sgn} q$, so

$$
q\,\frac{\partial H}{\partial q} = \frac{\alpha}{2}\,k\,\lvert q\rvert^{\alpha} = \alpha\, H_q .
$$

The theorem gives $\alpha \langle H_q \rangle = k_B T$, that is,

$$
\langle H_q \rangle = \frac{k_B T}{\alpha} .
$$

**Taking $x_m = x_n = p$:** we have $\partial H/\partial p = p/m$, so $p\,\partial H/\partial p = p^2/m = 2H_p$, and

$$
\langle H_p \rangle = \tfrac{1}{2} k_B T ,
$$

as the ordinary equipartition theorem says for a quadratic term. Adding,

$$
U = \langle H \rangle = \tfrac{1}{2} k_B T + \frac{1}{\alpha} k_B T = \frac{\alpha + 2}{2\alpha}\, k_B T .
$$

For $\alpha = 2$ (a harmonic oscillator) this gives $k_B T$: $\tfrac{1}{2}k_BT$ from each quadratic term, as expected. The general lesson is that a term proportional to $\lvert q\rvert^\alpha$ contributes $k_BT/\alpha$.

**Taking $x_m = q$, $x_n = p$:** since $m \neq n$, the theorem gives

$$
\left\langle q \frac{\partial H}{\partial p} \right\rangle = \frac{\langle q\,p \rangle}{m} = 0 .
$$

This also makes sense from the ergodic picture: as the system wanders through phase space, $qp$ is positive as often as it is negative, so it averages to zero.

## Seeing equipartition in simulations

The two simulations below let you watch equipartition happen. Each opens in a state where equipartition clearly does **not** hold; press **Start** and watch the energy redistribute itself until it is divided exactly as the theorem predicts. **Restart** runs it again from the beginning.

### A gas of hard disks

A two-dimensional box contains hard disks of two kinds, light (mass 1) and heavy. Disks move in straight lines and collide elastically with each other and with the walls. The total energy is fixed, so in two dimensions (two quadratic degrees of freedom per disk) the temperature is set by $E = Nk_BT$; the simulation uses $k_BT = 1$.

The upper chart shows the average kinetic energy of the light and the heavy disks; the lower one shows the average energy in the $x$-motion and in the $y$-motion. The curves are smoothed over a short time window.

<div class="eq-demo" data-demo="hard-disks"></div>

{% include find-page.html slug="demo-hard-disks" %}
*Curious how this simulation is built? See [{{ found_page.title }}]({{ found_page.url | relative_url }}): the model, the collision rule, and what the charts show.*

*How it works:* the model, the collision rule and the algorithm are explained on the page [Demo: a gas of hard disks]({% include section-url.html slug="demo-hard-disks" %}).

In the starting state only the light disks move, and they all move horizontally. So the heavy disks have no energy at all, and all the energy is in the $x$ degrees of freedom. As the disks collide, energy flows from light to heavy and from $x$ to $y$, until

$$
\langle \text{KE}_{\text{light}} \rangle = \langle \text{KE}_{\text{heavy}} \rangle = k_BT,
\qquad
\langle \tfrac{1}{2}mv_x^2 \rangle = \langle \tfrac{1}{2}mv_y^2 \rangle = \tfrac{1}{2}k_BT .
$$

Notice that the heavy disks end up with the *same* average kinetic energy as the light ones, even though they move more slowly. Equipartition is about energy, not speed: a disk of mass $m$ has $\langle v^2 \rangle = 2k_BT/m$.

Things to try:

- **Other starting states.** "All disks moving along x" starts with the two species already sharing energy equally, but all of it in $x$; "Only light disks moving" starts with random directions but no energy in the heavy disks. Each kind of imbalance disappears in turn.
- **Increase the mass ratio.** The final state is unchanged, but it takes longer to reach, because a light disk transfers little energy to a much heavier one in each collision.
- **Change the number or size of the disks.** Fewer or smaller disks collide less often and equilibrate more slowly, but they reach the same values. The finite size of the disks does not change the kinetic energy per degree of freedom.

### Particles in a well, in contact with a heat bath

Here 500 independent particles each move in the potential $V(q) = \tfrac{1}{2}\lvert q\rvert^{\alpha}$ from the example above. Each particle is coupled to a heat bath at temperature $T$, modelled by a small friction force and random kicks (Langevin dynamics). The bath pulls the system to equilibrium at temperature $T$, whatever the starting state.

The left panel shows a histogram of the particle positions together with the Boltzmann distribution $e^{-V/k_BT}$; the faint grey curve is the potential. The right panel shows the average kinetic and potential energies per particle.

<div class="eq-demo" data-demo="potential-well"></div>

{% include find-page.html slug="demo-langevin-well" %}
*Curious how the heat bath is simulated? See [{{ found_page.title }}]({{ found_page.url | relative_url }}): the Langevin equation, the algorithm, and why the averages oscillate at first.*

*How it works:* the Langevin equations and the algorithm used to solve them are explained on the page [Demo: particles in a well with a heat bath]({% include section-url.html slug="demo-langevin-well" %}).

In the starting state every particle is at rest, displaced to the point where $V = 3k_BT$: all the energy is potential and there is far too much of it. At first all the particles swing together, so the average kinetic and potential energies oscillate wildly. Gradually the particles fall out of step (in a non-harmonic well, the period depends on the amplitude) and the bath removes the excess energy. The averages settle at

$$
\langle p^2/2m \rangle = \tfrac{1}{2}k_BT, \qquad \langle V \rangle = \frac{k_BT}{\alpha},
$$

as the generalised equipartition theorem predicts, and the histogram fills out the Boltzmann distribution.

Things to try:

- **Start at the bottom, at rest.** Now the particles start with no energy at all; the bath heats them up to the same final state.
- **Set $\alpha = 2$.** This is a harmonic oscillator. The two curves now meet at the same value, $\tfrac{1}{2}k_BT$: ordinary equipartition, with the energy divided equally between kinetic and potential.
- **Vary $\alpha$.** The kinetic energy stays at $\tfrac{1}{2}k_BT$ for every $\alpha$, because the kinetic term is always quadratic. Only the potential energy changes, as $k_BT/\alpha$: a steep well ($\alpha$ large) stores less energy than a soft one.
- **Vary the friction.** Weak coupling to the bath makes the approach to equilibrium slow; strong coupling makes it fast. The final averages do not depend on the friction at all. Equilibrium properties depend only on the temperature.

## Worked problem

> A particle moves in the three-dimensional potential $V(r) = b r^3$, with $b > 0$. Find $\langle V \rangle$ at temperature $T$.

Write the Hamiltonian as $H = \text{(kinetic energy)} + b r^3$, with $r = \sqrt{x^2 + y^2 + z^2}$. Apply the generalised theorem to $x$, $y$ and $z$. Since $\partial r/\partial x = x/r$,

$$
\frac{\partial H}{\partial x} = 3b r^2 \cdot \frac{x}{r} = 3b\,r\,x ,
\qquad
x \frac{\partial H}{\partial x} = 3b\,r\,x^2 ,
$$

and similarly for $y$ and $z$. Each average equals $k_BT$, so adding the three,

$$
3k_BT = 3b\,\langle r\,(x^2 + y^2 + z^2) \rangle = 3b\,\langle r^3 \rangle = 3\langle V \rangle ,
$$

and therefore

$$
\langle V \rangle = k_B T .
$$

This agrees with the rule above: in three dimensions, $V \propto r^\alpha$ gives $\langle V \rangle = 3k_BT/\alpha$.

**What about spherical coordinates?** It is tempting to apply the theorem directly to $r$, getting $\langle r\,\partial V/\partial r \rangle = 3\langle V \rangle = k_BT$, so $\langle V \rangle = k_BT/3$. That is wrong, and the reason is instructive. The theorem must be applied to the full Hamiltonian. In spherical coordinates the kinetic energy is

$$
\frac{p_r^2}{2m} + \frac{p_\theta^2}{2mr^2} + \frac{p_\phi^2}{2mr^2\sin^2\theta} ,
$$

which itself depends on $r$. Including it,

$$
r\frac{\partial H}{\partial r} = 3V - 2\left(\frac{p_\theta^2}{2mr^2} + \frac{p_\phi^2}{2mr^2\sin^2\theta}\right) .
$$

The bracket is the angular kinetic energy, which contains two quadratic momenta and so averages to $k_BT$. The theorem then gives $3\langle V \rangle - 2k_BT = k_BT$, that is, $\langle V \rangle = k_BT$ again. Both coordinate systems agree, provided the derivative is taken of the whole Hamiltonian.

We will get the same answer once more from the canonical ensemble, by calculating the probability distribution of $r$ directly.

## Exercises

1. Find the internal energy of one mole of (a) helium, (b) nitrogen at room temperature (rigid molecules), (c) nitrogen at very high temperature, (d) water vapour at very high temperature (all vibrations active), assuming ideal-gas behaviour.
2. A particle in one dimension has $H = \dfrac{p^2}{2m} + a q^4$. Find $\langle H \rangle$ at temperature $T$.
3. An ultra-relativistic particle in three dimensions has $H = c\,\lvert\mathbf{p}\rvert$. Use the generalised equipartition theorem to find $\langle H \rangle$.
4. A particle moves in the three-dimensional potential $V = \lambda r^n$ with $\lambda, n > 0$. Find $\langle V \rangle$ and $\langle H \rangle$.
5. For the Hamiltonian in the example with $\alpha = 2$, show that $\langle q\,p \rangle = 0$ and $\langle q^2 \rangle = k_BT/k$.

<details markdown="1">
<summary>Answers</summary>

1. $U = \tfrac{f}{2}RT$ per mole, with $R = N_Ak_B$: (a) $f = 3$, $U = \tfrac{3}{2}RT$; (b) $f = 5$, $U = \tfrac{5}{2}RT$; (c) $f = 7$, $U = \tfrac{7}{2}RT$; (d) $f = 12$, $U = 6RT$.
2. The quartic term contributes $k_BT/4$, the kinetic term $k_BT/2$, so $\langle H \rangle = \tfrac{3}{4}k_BT$.
3. $p_x\,\partial H/\partial p_x = c\,p_x^2/\lvert\mathbf{p}\rvert$. Adding the three components gives $c\,\lvert\mathbf{p}\rvert = H$, and the theorem gives $3k_BT$ for the sum, so $\langle H \rangle = 3k_BT$.
4. $\sum_i x_i\,\partial V/\partial x_i = nV$, so $\langle V \rangle = 3k_BT/n$. With the kinetic energy $\tfrac{3}{2}k_BT$, $\langle H \rangle = \left(\tfrac{3}{2} + \tfrac{3}{n}\right)k_BT$.
5. $\langle q\,\partial H/\partial p \rangle = \langle qp \rangle/m = 0$. And $\langle q\,\partial H/\partial q \rangle = k\langle q^2 \rangle = k_BT$.

</details>

<script src="{{ '/assets/js/demos.js' | relative_url }}" defer></script>
