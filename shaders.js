/* ==========================================================================
   THE VERTICAL WALL 3D — Custom GLSL Shaders & Post-Processing
   ========================================================================== */

export const NOISE_GLSL = /* glsl */ `
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * snoise(p);
      p = p * 2.08 + vec3(13.1, 7.7, 5.3);
      a *= 0.5;
    }
    return v;
  }
`;

/* 1. Cinematic Post-Processing Pass (Chromatic Warp + Vignette + Subtle Grain) */
export const CinematicWarpShader = {
  uniforms: {
    tDiffuse: { value: null },
    uWarp: { value: 0.0 },
    uTime: { value: 0.0 }
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uWarp;
    uniform float uTime;
    varying vec2 vUv;

    float rand(vec2 co) {
      return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec2 center = vUv - 0.5;
      float dist = length(center);
      vec2 dir = dist > 0.0001 ? center / dist : vec2(0.0);

      // Dynamic optical chromatic aberration during warp flights
      float ca = (0.0014 + uWarp * 0.014) * dist * dist;
      float r = texture2D(tDiffuse, vUv + dir * ca).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - dir * ca).b;
      vec3 col = vec3(r, g, b);

      // Subtle cinema vignette
      float vig = smoothstep(1.18, 0.34, dist);
      col *= mix(0.68, 1.0, vig);

      // Fine film grain
      float grain = (rand(vUv + fract(uTime * 0.13)) - 0.5) * 0.024;
      col += grain;

      gl_FragColor = vec4(col, 1.0);
    }
  `
};

/* 2. Singularity Accretion Disk Shader (Slide 1) */
export const AccretionDiskShader = {
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    varying vec3 vPos;
    void main() {
      vUv = uv;
      vPos = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float uTime;
    varying vec2 vUv;
    varying vec3 vPos;
    ${NOISE_GLSL}

    void main() {
      float r = length(vPos.xy);
      float angle = atan(vPos.y, vPos.x);
      float normR = clamp((r - 3.0) / 11.5, 0.0, 1.0);

      // Swirling Keplerian differential rotation
      float swirl = angle + uTime * (1.55 / (0.35 + normR)) + normR * 6.5;
      float n1 = fbm(vec3(cos(swirl) * 2.2, sin(swirl) * 2.2, normR * 4.5 - uTime * 0.45));
      float n2 = snoise(vec3(cos(swirl * 2.0) * 3.5, sin(swirl * 2.0) * 3.5, normR * 7.0));
      float bands = smoothstep(-0.35, 0.72, n1 * 0.7 + n2 * 0.35);

      // Inner blazing white-gold -> molten flare -> outer electric cyan fringe
      vec3 hotCore = vec3(1.8, 1.45, 0.95);
      vec3 flare   = vec3(1.35, 0.34, 0.08);
      vec3 cyanOut = vec3(0.18, 0.92, 1.25);

      vec3 col = mix(hotCore, flare, smoothstep(0.0, 0.42, normR));
      col = mix(col, cyanOut, smoothstep(0.55, 0.96, normR));
      col *= (0.55 + bands * 1.35);

      // Soft inner event-horizon cutoff & outer feather
      float alpha = smoothstep(0.0, 0.08, normR) * (1.0 - smoothstep(0.72, 1.0, normR));
      alpha *= (0.35 + bands * 0.65);

      gl_FragColor = vec4(col, alpha);
    }
  `
};

/* 3. Boiling Star Photosphere / Plasma Core Shader (Slide 4 Tokamak & Slide 11 Dyson Star) */
export const PlasmaStarShader = {
  vertexShader: /* glsl */ `
    uniform float uTime;
    uniform float uAmp;
    varying vec3 vNormal;
    varying vec3 vWorldPos;
    varying float vNoise;
    ${NOISE_GLSL}

    void main() {
      vNormal = normalize(normalMatrix * normal);
      float n = fbm(normal * 2.6 + vec3(uTime * 0.32, -uTime * 0.24, uTime * 0.18));
      vNoise = n;
      vec3 displaced = position + normal * (n * uAmp);
      vec4 wp = modelMatrix * vec4(displaced, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float uTime;
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    uniform vec3 uColorCore;
    varying vec3 vNormal;
    varying vec3 vWorldPos;
    varying float vNoise;
    ${NOISE_GLSL}

    void main() {
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      float fresnel = pow(1.0 - max(0.0, dot(viewDir, normalize(vNormal))), 2.2);
      float detail = fbm(vWorldPos * 0.45 + vec3(0.0, uTime * 0.4, 0.0));
      float h = clamp(0.5 + (vNoise * 0.6 + detail * 0.4), 0.0, 1.0);

      vec3 col = mix(uColorA, uColorB, smoothstep(0.18, 0.72, h));
      col = mix(col, uColorCore, smoothstep(0.65, 0.98, h));
      col += uColorCore * fresnel * 1.15;

      gl_FragColor = vec4(col, 1.0);
    }
  `
};

/* 4. Adversarial Spiking Core Shader (Slide 10 Alignment Containment) */
export const AdversarialCoreShader = {
  vertexShader: /* glsl */ `
    uniform float uTime;
    uniform float uChaos;
    varying vec3 vNormal;
    varying float vSpike;
    ${NOISE_GLSL}

    void main() {
      float n = snoise(normal * 3.4 + vec3(uTime * (0.9 + uChaos * 2.2)));
      float ridge = pow(abs(n), 1.6);
      vSpike = ridge;
      vec3 pos = position + normal * (ridge * (0.35 + uChaos * 2.6));
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float uChaos;
    varying vec3 vNormal;
    varying float vSpike;

    void main() {
      vec3 calmCol = vec3(0.14, 0.92, 0.68);
      vec3 warnCol = vec3(1.45, 0.16, 0.34);
      vec3 hotTip  = vec3(1.85, 0.85, 0.35);

      vec3 base = mix(calmCol, warnCol, uChaos);
      vec3 col = mix(base * 0.45, base * 1.35, smoothstep(0.1, 0.75, vSpike));
      col = mix(col, hotTip, smoothstep(0.7, 1.0, vSpike) * uChaos);
      gl_FragColor = vec4(col, 1.0);
    }
  `
};

/* 5. Volumetric Light-Wall Blade Shader (Slide 1 & Slide 12 Finale Monolith) */
export const LightWallShader = {
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float uTime;
    uniform vec3 uColorTop;
    uniform vec3 uColorBot;
    varying vec2 vUv;

    void main() {
      float horiz = 1.0 - abs(vUv.x - 0.5) * 2.0;
      float core = pow(max(0.0, horiz), 6.0);
      float halo = pow(max(0.0, horiz), 1.8) * 0.35;
      float vertFade = smoothstep(0.0, 0.16, vUv.y) * (1.0 - smoothstep(0.75, 1.0, vUv.y));
      float shimmer = 0.86 + 0.14 * sin(vUv.y * 28.0 - uTime * 2.4);

      vec3 col = mix(uColorBot, uColorTop, vUv.y);
      vec3 finalCol = col * (halo + core * 2.4) * shimmer;
      float alpha = clamp((core + halo) * vertFade, 0.0, 1.0);
      gl_FragColor = vec4(finalCol, alpha);
    }
  `
};
