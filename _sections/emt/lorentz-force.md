---
title: "Currents and the Lorentz force"
layout: course-section
---

## Current, current density and surface current

A current is charge crossing a surface per unit time. If carriers of charge $$q$$ and number density $$n$$ drift with speed $$v_d$$ through a wire of cross-section $$A$$,

$$
I=nqv_dA .
$$

In a semiconductor, electrons and holes both carry current: $$I=(n_hv_h+n_ev_e)eA$$, since electrons move opposite to the field and carry negative charge.

A single charge $$q$$ going round a circle of radius $$r$$ at speed $$v$$ is a current $$I=q/T=qv/2\pi r=q\omega/2\pi$$.

The **current density** $$\vec J$$ is the current per unit area perpendicular to the flow, $$dI=\vec J\cdot d\vec a$$. For one kind of carrier, $$\vec J=nq\vec v=\rho\vec v$$. In an ohmic material $$\vec J=\sigma\vec E$$.

A current confined to a surface is described by the **surface current density** $$\vec K=\sigma\vec v$$, the current per unit length perpendicular to the flow. For example, a spherical shell with surface charge $$\sigma$$ spinning at $$\omega$$ carries $$K=\sigma\omega R\sin\theta$$. The strip between $$\theta$$ and $$\theta+d\theta$$ carries $$dI=\sigma\omega R^2\sin\theta\,d\theta$$.

## The Lorentz force

A charge moving with velocity $$\vec v$$ through electric and magnetic fields feels

$$
\vec F=q\left(\vec E+\vec v\times\vec B\right).
$$

The magnetic part is always perpendicular to $$\vec v$$, so its power is $$\vec F\cdot\vec v=0$$. **Magnetic forces do no work.** They change the direction of motion, never the speed. A charge moving parallel to $$\vec B$$ feels no magnetic force at all.

**Velocity selector.** If $$\vec E$$ and $$\vec B$$ are perpendicular, the force vanishes for $$\vec E=-\vec v\times\vec B$$. Particles with speed $$v=E/B$$ (perpendicular to both fields) pass straight through; all others are deflected.

## Motion in a uniform magnetic field

Split $$\vec v$$ into components along and across $$\vec B$$.

- The parallel component is unaffected.
- The perpendicular component turns in a circle: $$qv_\perp B=mv_\perp^2/R$$, so

$$
R=\frac{mv_\perp}{qB}=\frac{p_\perp}{qB},\qquad
\omega_c=\frac{qB}{m},\qquad T=\frac{2\pi m}{qB}.
$$

The **cyclotron frequency** $$\omega_c$$ does not depend on the speed or the radius. A particle accelerated from rest through a potential $$V$$ has $$K=qV$$ and $$R=\sqrt{2mV/qB^2}$$.

With both components the path is a **helix** of radius $$R=mv_\perp/qB$$ and pitch

$$
p=v_\parallel T=\frac{2\pi m v_\parallel}{qB}.
$$

**Example.** With $$\vec B=B\hat x$$ and a charge starting at the origin with $$\vec v=v_0\hat x+v_1\hat y$$: $$x=v_0t$$, $$y=R\sin\omega_ct$$, $$z=-R(1-\cos\omega_ct)$$, with $$R=mv_1/qB$$.

<div class="eq-demo" data-demo="helix-orbit"></div>

{% include find-page.html slug="demo-helix-orbit" %}
*What you are seeing:* Helical orbits: vary the pitch angle and the charge sign.

*How it works:* the model and the equations behind it are explained on the page [Demo: helical motion in a magnetic field]({{ found_page.url | relative_url }}).

### Crossing a strip of field

A charge enters, perpendicular to the edge, a strip of field of width $$d$$ (field into the page, perpendicular to the motion).

- If $$d<R$$, it leaves after turning through $$\theta=\sin^{-1}(qBd/mv)$$, having spent time $$(m/qB)\,\theta$$ in the field.
- If $$d>R$$, it turns through a half-circle and comes back out after time $$\pi m/qB$$.

If it enters at angle $$\theta_1$$ to the normal, the geometry gives $$R\sin\theta_2-R\sin\theta_1=d$$, so it exits at

$$
\theta_2=\sin^{-1}\!\left(\sin\theta_1+\frac{qBd}{mv}\right).
$$

## Crossed electric and magnetic fields: the cycloid

Take $$\vec E=E\hat x$$ and $$\vec B=-B\hat z$$, with the charge starting from rest at the origin. The equations of motion are

$$
m\dot v_x=qE-qBv_y,\qquad m\dot v_y=qBv_x .
$$

With $$\omega=qB/m$$ and $$v_0=E/B$$, the solution is

$$
v_x=v_0\sin\omega t,\quad v_y=v_0(1-\cos\omega t);\qquad
x=R(1-\cos\omega t),\quad y=v_0t-R\sin\omega t ,
$$

where $$R=v_0/\omega=mE/qB^2$$. This is a **cycloid**: the point on the rim of a wheel of radius $$R$$ rolling along $$y$$. The charge never gets further than $$2R$$ from the starting line, and on average it drifts with velocity $$\vec E\times\vec B/B^2$$, whatever its charge.

<div class="eq-demo" data-demo="crossed-fields"></div>

{% include find-page.html slug="demo-crossed-fields" %}
*What you are seeing:* Cycloid and drift in crossed fields; add an initial velocity to get trochoids.

*How it works:* the model and the equations behind it are explained on the page [Demo: motion in crossed electric and magnetic fields]({{ found_page.url | relative_url }}).

## Force on a current

A current element $$I\,d\vec l$$ is a moving charge $$dq\,\vec v$$, so

$$
d\vec F=I\,d\vec l\times\vec B,\qquad \vec F=\int I\,d\vec l\times\vec B .
$$

In a uniform field, $$\vec F=I\,\vec L\times\vec B$$, where $$\vec L$$ is the straight vector from the start of the wire to its end, whatever its shape. A closed loop in a uniform field feels no net force (it can still feel a torque, the section on [magnetic dipoles and magnetic materials]({{ '/teaching/emt/magnetic-materials/' | relative_url }})).

## Going deeper

- Magnetic forces do no work on charges, yet a magnet lifts a nail. The work is done by electric forces inside the material, steered by the magnetic force (Griffiths §5.1.3).
- Relativistically, $$\omega_c=qB/\gamma m$$. This is why fixed-frequency cyclotrons fail at high energy and synchrotrons sweep the field.
- In a slowly varying field, $$v_\perp^2/B$$ (the magnetic moment of the orbit) is an adiabatic invariant. It is the basis of magnetic mirrors and the Van Allen belts (Jackson §12.5).

## Exercises

1. *(JAM)* $$\vec E$$ and $$\vec B$$ both point along $$+y$$. A charge $$q$$ of mass $$m$$ leaves the origin with velocity $$v_0\hat x$$. Where is it after one cyclotron period?
2. A cylinder of radius $$R$$ carries current density $$J=J_0\,s/R$$ along its axis. Find the total current.
3. A proton and an alpha particle are accelerated from rest through the same potential difference and enter the same uniform field perpendicular to it. Find the ratio of their orbit radii.
4. In crossed fields $$\vec E=E\hat x$$, $$\vec B=-B\hat z$$, a charge starts from rest. What is its maximum speed?
5. A semicircular wire of radius $$R$$ carrying current $$I$$ lies in a uniform field $$B$$ perpendicular to its plane. Find the force on it.

<details markdown="1">
<summary>Answers</summary>

1. The motion projected on the $$xz$$-plane is a circle with period $$T=2\pi m/qB$$, so after one period $$x=z=0$$. Along $$y$$ the charge accelerates uniformly: $$y(T)=\tfrac12(qE/m)T^2=\dfrac{2\pi^2mE}{qB^2}$$.
2. $$I=\displaystyle\int_0^RJ_0\frac sR\,2\pi s\,ds=\tfrac23\pi J_0R^2$$.
3. $$R=\sqrt{2mV/qB^2}\propto\sqrt{m/q}$$, so $$R_\alpha/R_p=\sqrt{4/2}=\sqrt2$$.
4. $$2E/B$$, reached at the top of each arch of the cycloid, where $$v_y=v_0(1-\cos\omega t)$$ peaks.
5. $$2IRB$$, the same as on the straight diameter joining its ends.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
