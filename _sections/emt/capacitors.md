---
title: "Capacitors"
layout: course-section
---

## Systems of parallel conducting plates

Large parallel plates, each of area $$A$$, carry total charges $$q_1,q_2,\dots$$. Each plate has two surfaces. The field inside each plate must vanish, and that fixes how the charge splits.

**Two plates.** Let the faces carry $$a,b$$ (plate 1) and $$c,d$$ (plate 2), from left to right. Each face is a sheet producing $$\pm(\text{charge})/2A\epsilon_0$$. Requiring $$E=0$$ inside both plates gives

$$
a=d=\frac{q_1+q_2}{2},\qquad b=-c=\frac{q_1-q_2}{2}.
$$

**Rule:** *facing surfaces carry equal and opposite charges, and the two outermost surfaces carry equal charges, each half the total.* For plates with $$q$$ and $$-q$$, all the charge sits on the inner faces and $$E=q/A\epsilon_0$$ between them.

**Example.** Plates $$A$$, $$B$$ and $$C$$ carry $$q$$, $$2q$$ and $$-4q$$, with gaps $$d$$ ($$A$$–$$B$$) and $$2d$$ ($$B$$–$$C$$). Find $$V_A-V_C$$.

The outer faces carry $$\tfrac{q+2q-4q}{2}=-\tfrac q2$$ each. Working inward, the faces are

$$
A:\ -\tfrac q2\,\big\vert \,\tfrac{3q}{2},\qquad B:\ -\tfrac{3q}{2}\,\big\vert \,\tfrac{7q}{2},\qquad C:\ -\tfrac{7q}{2}\,\big\vert \,-\tfrac q2,
$$

$$
V_A-V_C=E_1d+E_2(2d)=\frac{(3q/2)}{A\epsilon_0}d+\frac{(7q/2)}{A\epsilon_0}2d=\frac{17}{2}\frac{qd}{A\epsilon_0}.
$$

**Example: connecting plates.** Plates $$A$$, $$B$$, $$C$$ and $$D$$ carry $$q$$, $$-2q$$, $$4q$$ and $$q$$, with gaps $$d$$, $$2d$$ and $$d$$. A switch joins $$A$$ to $$C$$. How much charge flows?

Let $$q_f$$ flow from $$C$$ to $$A$$. Joined plates are at the same potential:

$$
V_A-V_C=E_1d+E_2(2d)=0 .
$$

With the new charges $$(q+q_f,-2q,4q-q_f,q)$$, the fields in the two gaps are

$$
E_1=\frac{2(q_f-q)}{2A\epsilon_0},\qquad E_2=\frac{2(q_f-3q)}{2A\epsilon_0}.
$$

Then $$(q_f-q)+2(q_f-3q)=0$$, so $$q_f=\dfrac{7q}{3}$$.

**Example.** Plates $$A(q)$$, $$B(2q)$$ and $$C(3q)$$ have gaps $$d$$ and $$2d$$, and a switch joins $$A$$ and $$B$$. Before closing, the faces are $$A:\ 3q\,\vert \,-2q$$, $$B:\ 2q\,\vert \,0$$, $$C:\ 0\,\vert \,3q$$. Once $$A$$ and $$B$$ are at the same potential, the field between them must vanish, so their facing surfaces become neutral. $$B$$'s left face goes from $$+2q$$ to 0. So $$2q$$ flows from $$B$$ to $$A$$.

## Capacitance

Two conductors carry $$+q$$ and $$-q$$. Each potential is proportional to $$q$$, so $$\Delta V\propto q$$ and

$$
C=\frac{q}{\Delta V}.
$$

$$C$$ does not depend on $$q$$ or $$V$$. It depends only on the size, shape and arrangement of the conductors and on the medium between them.

**Parallel plates:** $$E=q/A\epsilon_0$$ and $$\Delta V=Ed$$, so

$$
C=\frac{A\epsilon_0}{d}.
$$

**Spherical capacitor** (radii $$R_1<R_2$$): $$\Delta V=kq\left(\dfrac1{R_1}-\dfrac1{R_2}\right)$$, so

$$
C=4\pi\epsilon_0\frac{R_1R_2}{R_2-R_1}.
$$

Letting $$R_2\to\infty$$ gives an isolated sphere, $$C=4\pi\epsilon_0R$$.

**Cylindrical capacitor** (radii $$a<b$$, length $$L$$): $$\Delta V=\dfrac{\lambda}{2\pi\epsilon_0}\ln\dfrac ba$$, so

$$
C=\frac{2\pi\epsilon_0L}{\ln(b/a)},\qquad C_l=\frac{2\pi\epsilon_0}{\ln(b/a)}\ \text{per unit length}.
$$

**Example: grounded inner shell.** The inner shell ($$a$$) is grounded and the outer ($$b$$) is the second terminal. Find $$C$$.

*Method I (first principles).* Put $$Q$$ on the outer shell, and let the inner shell acquire $$q$$. Grounding gives $$kq/a+kQ/b=0$$, so $$q=-Qa/b$$. Then

$$
V_B=\frac{kq}{b}+\frac{kQ}{b}=\frac{kQ}{b}\left(1-\frac ab\right),\qquad C=\frac{Q}{V_B}=\frac{4\pi\epsilon_0b^2}{b-a}.
$$

*Method II (combination).* The outer shell sees two capacitors to ground, in parallel: the spherical capacitor $$C_1=4\pi\epsilon_0\dfrac{ab}{b-a}$$ and its own capacitance to infinity $$C_2=4\pi\epsilon_0b$$. So $$C=4\pi\epsilon_0\left(b+\dfrac{ab}{b-a}\right)$$, the same answer.

## Combinations

**Series.** Capacitors in series carry the same charge, *provided* the node between them was initially neutral and is isolated. Check this before using the rule.

$$
\frac{1}{C_\text{eq}}=\frac1{C_1}+\frac1{C_2},\qquad V_1=\frac{C_2}{C_1+C_2}V,\qquad \frac{V_1}{V_2}=\frac{C_2}{C_1}.
$$

**Parallel.** Same voltage, $$q=q_1+q_2$$:

$$
C_\text{eq}=C_1+C_2,\qquad q_i=C_iV .
$$

**Example.** $$2\,\mu$$F and $$3\,\mu$$F in series across 10 V: $$C_\text{eq}=\tfrac65\,\mu$$F, $$q=12\,\mu$$C, $$V_1=6$$ V and $$V_2=4$$ V.

**Example: re-switching with batteries.** A $$2\,\mu$$F capacitor charged by a 10 V battery holds $$20\,\mu$$C, and a $$4\,\mu$$F capacitor is uncharged. The key is switched so that both capacitors are in series with *two* 10 V batteries. Let $$q$$ flow round the loop. By KVL,

$$
\frac{20+q}{2}+\frac q4-10-10=0\;\Rightarrow\;q=\frac{40}{3}\,\mu\text{C}.
$$

## Energy lost in charging

Charge an initially uncharged capacitor $$C$$ through a resistor to voltage $$V$$. The battery moves $$q=CV$$ through emf $$V$$, so $$W_\text{bat}=qV=CV^2$$. By energy conservation, $$W_\text{bat}=\Delta U_\text{stored}+\text{Heat}$$:

$$
\text{Heat}=CV^2-\tfrac12CV^2=\tfrac12CV^2 .
$$

Half the battery's work is always lost as heat, whatever the resistance.

**Example.** A $$4\,\mu$$F capacitor charged to 10 V (40 μC) is in series with an uncharged $$8\,\mu$$F capacitor, a 20 V battery and a switch. Find the heat produced when the switch is closed.

KVL: $$\dfrac{40+q}{4}+\dfrac q8-20=0\Rightarrow q=\dfrac{80}{3}\,\mu$$C. Then

$$
W_\text{bat}=qV=\frac{1600}{3}\,\mu\text{J},\qquad U_i=\frac{40^2}{2\cdot4}=200\,\mu\text{J},\qquad U_f=\frac{(200/3)^2}{2\cdot4}+\frac{(80/3)^2}{2\cdot8}=600\,\mu\text{J},
$$

$$
\text{Heat}=\frac{1600}{3}-400=\frac{400}{3}\approx133\,\mu\text{J}.
$$

## RC circuits

The electrostatic field is conservative, $$\oint\vec E\cdot d\vec l=0$$. In circuit language this is **Kirchhoff's voltage law**: the voltage drops around any closed loop add to zero. Going in the direction of the current, the drop is $$+q/C$$ across a capacitor and $$+IR$$ across a resistor; across a battery from − to + it is $$-V_0$$.

**Charging.** $$\dfrac qC+IR-V_0=0$$ with $$I=+dq/dt$$:

$$
\frac{dq}{dt}=\frac{Q-q}{RC}\;\Rightarrow\;q(t)=Q\left(1-e^{-t/\tau}\right),\qquad Q=CV_0,\quad\tau=RC .
$$

After one time constant the capacitor holds $$0.632\,Q$$.

**Discharging.** $$\dfrac qC-IR=0$$ with $$I=-dq/dt$$:

$$
q(t)=Q\,e^{-t/\tau}.
$$

<div class="eq-demo" data-demo="rc-energy"></div>

{% include find-page.html slug="demo-rc-energy" %}
*What you are seeing:* RC charging and discharging, with energy bookkeeping showing the battery's work, the stored energy and the heat.

*How it works:* the model and the equations behind it are explained on the page [Demo: energy bookkeeping in an RC circuit]({{ found_page.url | relative_url }}).

## Going deeper

- For $$N$$ conductors, $$Q_i=\sum_jC_{ij}V_j$$. The capacitance matrix is symmetric, which follows from Green's reciprocity theorem (Jackson §1.13).
- The "lost half" of the energy is radiated as well as dissipated. As $$R\to0$$ the current pulse sharpens and radiation takes over, but the total loss stays $$\tfrac12CV^2$$.

## Exercises

1. Capacitors of $$3$$ and $$6\ \mu$$F in series are connected in parallel with $$4\ \mu$$F; this group is in series with $$2\ \mu$$F, across $$10$$ V. Find the voltage across the $$6\ \mu$$F capacitor.
2. Find the capacitance of concentric spheres of radii $$a<b$$ when the inner sphere is grounded and charge is placed on the outer one.

<details markdown="1">
<summary>Answers</summary>

1. The $$3$$–$$6$$ pair is $$2\ \mu$$F; with the $$4\ \mu$$F the group is $$6\ \mu$$F. In series with $$2\ \mu$$F, the group takes $$\tfrac{2}{8}\times10=\tfrac52$$ V. The $$6\ \mu$$F capacitor takes $$\tfrac{3}{9}\times\tfrac52=\tfrac56$$ V.
2. $$C=\dfrac{4\pi\epsilon_0b^2}{b-a}$$: the spherical capacitor $$4\pi\epsilon_0ab/(b-a)$$ in parallel with the outer sphere's own capacitance to infinity, $$4\pi\epsilon_0b$$.

</details>

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
