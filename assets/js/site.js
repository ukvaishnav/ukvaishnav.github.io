document.documentElement.classList.add("js");

(() => {
  const button = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#primary-navigation");

  if (!button || !navigation) return;

  button.addEventListener("click", () => {
    const open = navigation.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(open));
  });

  navigation.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
  });
})();


(() => {
  const emitter = document.querySelector("#emitter-particle");
  const absorber = document.querySelector("#absorber-particle");
  const photon = document.querySelector("#photon-path");

  if (!emitter || !absorber || !photon) {
    return;
  }


  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const centreX = 250;
  const centreY = 250;

  const outerRadius = 200;
  const innerRadius = 90;

  const cycleDuration = 14000;

  const outerAngularSpeed = 3 * (2 * Math.PI) / 10000;
  const innerAngularSpeed = (2 * Math.PI) / 10000;

  let previousTimestamp = null;
  let emitterAngle = -Math.PI / 2;
  let absorberAngle = Math.PI / 3;

  /*
   * Animation timeline:
   *
   * 0.00–0.30 : ordinary orbital motion
   * 0.30–0.40 : emitter falls from outer to inner orbit
   * 0.40–0.62 : photon travels toward absorber
   * 0.62–0.72 : absorber rises from inner to outer orbit
   * 0.72–0.90 : ordinary orbital motion
   * 0.90–1.00 : fade and reset
   */

  const clamp = (value, minimum, maximum) =>
    Math.min(Math.max(value, minimum), maximum);

  const interpolate = (start, end, amount) =>
    start + (end - start) * amount;

  const smoothstep = (amount) => {
    const x = clamp(amount, 0, 1);
    return x * x * (3 - 2 * x);
  };

  function intervalProgress(time, start, end) {
    return smoothstep((time - start) / (end - start));
  }

  function pointOnOrbit(radius, angle) {
    return {
      x: centreX + radius * Math.cos(angle),
      y: centreY + radius * Math.sin(angle)
    };
  }

  function setParticlePosition(particle, position) {
    particle.setAttribute("cx", position.x.toFixed(2));
    particle.setAttribute("cy", position.y.toFixed(2));
  }

  /*
   * Construct a sinusoidal photon path between two moving points.
   */

  function makePhotonPath(start, end) {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const distance = Math.hypot(dx, dy);

    if (distance === 0) {
      return "";
    }

    const perpendicularX = -dy / distance;
    const perpendicularY = dx / distance;

    const amplitude = 6;
    const numberOfWaves = 7;
    const segments = 80;

    let path = `M ${start.x.toFixed(2)} ${start.y.toFixed(2)}`;

    for (let index = 1; index <= segments; index += 1) {
      const fraction = index / segments;
      const wave = Math.sin(
        fraction * numberOfWaves * Math.PI * 2
      );

      /*
       * Reduce the wave amplitude at both endpoints.
       */
      const envelope = Math.sin(fraction * Math.PI);
      const displacement = amplitude * wave * envelope;

      const x = start.x + dx * fraction + perpendicularX * displacement;

      const y = start.y + dy * fraction + perpendicularY * displacement;

      path += ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
    }

    return path;
  }

  function drawStaticState() {
    setParticlePosition( emitter, pointOnOrbit(outerRadius, -Math.PI / 2) );
    setParticlePosition( absorber, pointOnOrbit(innerRadius, Math.PI / 5) );
    photon.style.opacity = "0";
  }

  if (reducedMotion) {
    drawStaticState();
    return;
  }

  function angularSpeedForRadius(radius) {
    const radialFraction = clamp( (radius - innerRadius) / (outerRadius - innerRadius), 0, 1 );
    return interpolate( innerAngularSpeed, outerAngularSpeed, radialFraction );
  }

  function animate(timestamp) {
    const cycleTime = (timestamp % cycleDuration) / cycleDuration;

    /*
    * Calculate elapsed real time so that angular motion remains
    * continuous when the transition cycle restarts.
    */

    if (previousTimestamp === null) {
      previousTimestamp = timestamp;
    }

    const elapsed = Math.min(timestamp - previousTimestamp, 50);
    previousTimestamp = timestamp;

    /*
    * Particle A:
    *
    * 0.000–0.200 : outer orbit
    * 0.200–0.215 : nearly instantaneous inward transition
    * 0.215–0.750 : inner orbit
    * 0.750–0.765 : nearly instantaneous outward transition
    * 0.765–1.000 : outer orbit
    */

    let emitterRadius;

    if (cycleTime < 0.20) {
      emitterRadius = outerRadius;
    } else if (cycleTime < 0.215) {
      emitterRadius = interpolate( outerRadius, innerRadius, intervalProgress(cycleTime, 0.20, 0.215) );
    } else if (cycleTime < 0.75) {
      emitterRadius = innerRadius;
    } else if (cycleTime < 0.765) {
      emitterRadius = interpolate( innerRadius, outerRadius, intervalProgress(cycleTime, 0.75, 0.765) );
    } else {
      emitterRadius = outerRadius;
    }

    /*
    * Particle B:
    *
    * 0.000–0.350 : inner orbit
    * 0.350–0.365 : nearly instantaneous outward transition
    * 0.365–0.600 : outer orbit
    * 0.600–0.615 : nearly instantaneous inward transition
    * 0.615–1.000 : inner orbit
    */

    let absorberRadius;

    if (cycleTime < 0.35) {
      absorberRadius = innerRadius;
    } else if (cycleTime < 0.365) {
      absorberRadius = interpolate( innerRadius, outerRadius, intervalProgress(cycleTime, 0.35, 0.365) );
    } else if (cycleTime < 0.60) {
      absorberRadius = outerRadius;
    } else if (cycleTime < 0.615) {
      absorberRadius = interpolate( outerRadius, innerRadius, intervalProgress(cycleTime, 0.60, 0.615) );
    } else {
      absorberRadius = innerRadius;
    }

    /*
    * Angular speed depends on the current orbit.
    * The outer particle moves more slowly.
    */

    emitterAngle += angularSpeedForRadius(emitterRadius) * elapsed;
    absorberAngle += angularSpeedForRadius(absorberRadius) * elapsed;
    const emitterPosition = pointOnOrbit( emitterRadius, emitterAngle );
    const absorberPosition = pointOnOrbit( absorberRadius, absorberAngle );

    setParticlePosition(emitter, emitterPosition);
    setParticlePosition(absorber, absorberPosition);

    /*
    * First photon: A -> B
    */

    if (cycleTime >= 0.215 && cycleTime < 0.35) {
      const photonProgress = clamp( (cycleTime - 0.215) / (0.35 - 0.215), 0, 1 );
      photon.setAttribute( "d", makePhotonPath(emitterPosition, absorberPosition) );
      photon.style.opacity = String( Math.sin(photonProgress * Math.PI) );
      photon.style.strokeDashoffset = String( 0.25 - photonProgress * 1.25 );
    /*
    * Return photon: B -> A
    */

    } else if (cycleTime >= 0.615 && cycleTime < 0.75) {
      const photonProgress = clamp( (cycleTime - 0.615) / (0.75 - 0.615), 0, 1 );
      photon.setAttribute( "d", makePhotonPath(absorberPosition, emitterPosition) );
      photon.style.opacity = String( Math.sin(photonProgress * Math.PI) );
      photon.style.strokeDashoffset = String( 0.25 - photonProgress * 1.25 );

    } else {
       photon.style.opacity = "0";
    }
    emitter.style.opacity = "1";
    absorber.style.opacity = "1";

    window.requestAnimationFrame(animate);
  }

  window.requestAnimationFrame(animate);

})();
