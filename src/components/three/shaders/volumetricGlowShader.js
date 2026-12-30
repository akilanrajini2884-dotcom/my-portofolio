import * as THREE from 'three'

/**
 * Custom additive GLSL volumetric backlight shader producing studio crimson halo
 * behind the hero portrait / neural core without heavy post-processing passes.
 */
export function createVolumetricGlowMaterial(isDark = true) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: {
      uTime: { value: 0 },
      uPrimaryColor: { value: new THREE.Color(isDark ? '#E11D48' : '#E11D48') },
      uCoreColor: { value: new THREE.Color(isDark ? '#FF2E4C' : '#FB7185') },
      uDeepColor: { value: new THREE.Color(isDark ? '#7F1D1D' : '#FECDD3') },
      uOpacity: { value: isDark ? 0.52 : 0.24 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uPrimaryColor;
      uniform vec3 uCoreColor;
      uniform vec3 uDeepColor;
      uniform float uOpacity;

      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        vec2 centered = (vUv - 0.5) * 2.0;
        float r = length(centered);

        // Layered smooth volumetric falloff
        float core = exp(-r * r * 5.2);
        float halo = exp(-r * r * 1.9);
        float outer = 1.0 - smoothstep(0.08, 1.0, r);

        // Subtle organic shimmer
        float n = noise(centered * 2.6 + vec2(uTime * 0.14, -uTime * 0.11));
        float shimmer = 0.88 + 0.24 * n;

        vec3 color = mix(uDeepColor, uPrimaryColor, smoothstep(0.05, 0.65, halo));
        color = mix(color, uCoreColor, core * 0.78);

        float alpha = (core * 0.55 + halo * 0.42) * outer * shimmer * uOpacity;
        gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.85));
      }
    `,
  })
}
