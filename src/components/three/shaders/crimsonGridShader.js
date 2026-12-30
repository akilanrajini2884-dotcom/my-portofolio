import * as THREE from 'three'

/**
 * Creates a custom GLSL ShaderMaterial for an infinite perspective square grid
 * with analytical anti-aliased lines (fwidth), vertex ripple reacting to time,
 * pointer position, and scroll velocity, and seamless radial distance fog.
 */
export function createCrimsonGridMaterial(isDark = true) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uScrollVelocity: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uGridScale: { value: 1.35 },
      uBaseColor: { value: new THREE.Color(isDark ? '#0A0A0C' : '#E8E9EE') },
      uLineColor: { value: new THREE.Color(isDark ? '#DC2626' : '#64748B') },
      uGlowColor: { value: new THREE.Color(isDark ? '#FF2E4C' : '#BE123C') },
      uBaseOpacity: { value: isDark ? 0.55 : 0.25 },
      uLineOpacity: { value: isDark ? 0.58 : 0.34 },
      uIsDark: { value: isDark ? 1.0 : 0.0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uScroll;
      uniform float uScrollVelocity;
      uniform vec2 uPointer;

      varying vec2 vWorldXZ;
      varying float vDist;
      varying float vWave;

      void main() {
        vec3 pos = position;
        vec4 worldPos = modelMatrix * vec4(pos, 1.0);

        // Pointer-centered subtle ripple in world XZ plane
        vec2 pointerWorld = vec2(uPointer.x * 7.5, -uPointer.y * 5.0 - 2.0);
        float pDist = length(worldPos.xz - pointerWorld);
        float pointerRipple = sin(pDist * 1.15 - uTime * 2.4) * exp(-pDist * 0.22) * 0.18;

        // Ambient horizon wave + subtle scroll velocity swell
        float speedBoost = min(abs(uScrollVelocity) * 0.35, 0.35);
        float ambientWave =
          sin(worldPos.x * 0.26 + uTime * 0.55) * 0.11 +
          cos(worldPos.z * 0.22 - uTime * 0.42 - uScroll * 4.0) * 0.12;

        float wave = ambientWave * (1.0 + speedBoost) + pointerRipple;
        // Plane lies in local XY before -90deg X rotation, so +Z is world vertical (+Y)
        pos.z += wave;

        vec4 finalWorld = modelMatrix * vec4(pos, 1.0);
        vWorldXZ = finalWorld.xz;
        vDist = length(finalWorld.xz - vec2(0.0, -4.0));
        vWave = wave;

        gl_Position = projectionMatrix * viewMatrix * finalWorld;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uScroll;
      uniform float uGridScale;
      uniform vec3 uBaseColor;
      uniform vec3 uLineColor;
      uniform vec3 uGlowColor;
      uniform float uBaseOpacity;
      uniform float uLineOpacity;
      uniform float uIsDark;

      varying vec2 vWorldXZ;
      varying float vDist;
      varying float vWave;

      void main() {
        // Scroll-shifted infinite plane coordinates
        vec2 coord = (vWorldXZ + vec2(0.0, uScroll * 10.0)) * uGridScale;
        vec2 grid = abs(fract(coord - 0.5) - 0.5) / max(fwidth(coord), vec2(0.001));
        float lineDist = min(grid.x, grid.y);
        float line = 1.0 - min(lineDist, 1.0);
        float fineLine = smoothstep(0.0, 1.0, line);

        // Secondary macro grid (every 4 cells) for architectural depth
        vec2 macroCoord = coord * 0.25;
        vec2 macroGrid = abs(fract(macroCoord - 0.5) - 0.5) / max(fwidth(macroCoord), vec2(0.001));
        float macroLine = 1.0 - min(min(macroGrid.x, macroGrid.y), 1.0);

        // Smooth radial distance fade to zero so edges vanish cleanly
        float radialFade = 1.0 - smoothstep(4.5, 22.0, vDist);
        // Subtle near-camera horizon fade
        float nearFade = smoothstep(-2.0, 4.0, vDist);
        float fade = radialFade * mix(0.65, 1.0, nearFade);

        // Hot crimson pulse traveling slowly away from center
        float pulseRing = smoothstep(0.88, 1.0, sin(vDist * 0.55 - uTime * 0.9)) * 0.45;
        float centerGlow = exp(-vDist * 0.16) * (0.55 + 0.15 * sin(uTime * 0.7));

        vec3 activeLine = mix(uLineColor, uGlowColor, clamp(centerGlow + pulseRing + abs(vWave) * 1.4, 0.0, 1.0));
        float combinedLine = clamp(fineLine * 0.72 + macroLine * 0.58, 0.0, 1.0);

        vec3 color = mix(uBaseColor, activeLine, combinedLine);
        // Add subtle volumetric horizon tint in Light Mode as well
        color += uGlowColor * centerGlow * (uIsDark > 0.5 ? 0.18 : 0.09);

        float alpha = (uBaseOpacity * (1.0 - combinedLine) * 0.35 + combinedLine * uLineOpacity) * fade;
        gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.92));
      }
    `,
  })
}
