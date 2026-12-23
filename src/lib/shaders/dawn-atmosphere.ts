'use client';

/**
 * Hero Dawn Atmosphere WebGL2 Shader (Scrolltide House Style)
 * -----------------------------------------------------------
 * - Five-stop KGF Midnight Indigo -> Dawn Gold palette (PAL_0 = #18244B)
 * - Integer lattice hashing + periodic 3D noise (exact seamless 12s u_progress loop)
 * - st_finish vignette + looping film grain + triangular dither (zero banding)
 * - Driven externally via tick(dt) from scrolltide-loop.ts (zero duplicate rAF)
 * - Calm text-zone variance (bg_std <= 0.20) so editorial headlines read effortlessly.
 */

const VERTEX_SHADER = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID & 1) << 2), float((gl_VertexID & 2) << 1)) - 1.0;
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
precision highp int;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_progress;
uniform float u_period;
uniform int u_seed;

out vec4 fragColor;

#define TAU 6.28318530718
#define PAL_0 vec3(0.063, 0.098, 0.212) // #101936 Deepest Indigo Anchor
#define PAL_1 vec3(0.094, 0.141, 0.294) // #18244B Midnight Indigo Ground
#define PAL_2 vec3(0.133, 0.204, 0.369) // #22345E Elevated Indigo Silk
#define PAL_3 vec3(0.122, 0.431, 0.400) // #1F6E66 Deep Savanna Teal Subtle Lift
#define PAL_4 vec3(0.847, 0.651, 0.231) // #D8A63B Sovereign Warm Dawn Gold
#define GRAIN 0.028
#define VIGNETTE 0.32

uint st_mix(uint x) {
  x ^= x >> 16; x *= 0x7feb352du;
  x ^= x >> 15; x *= 0x846ca68bu;
  x ^= x >> 16;
  return x;
}

uint st_hash(ivec3 c) {
  uvec3 u = uvec3(c);
  return st_mix(u.x * 0x8da6b343u ^ st_mix(u.y * 0xd8163841u ^ st_mix(u.z * 0xcb1ab31fu ^ uint(u_seed))));
}

float st_rand(ivec3 c) {
  return float(st_hash(c) >> 8) * (1.0 / 16777216.0);
}

vec3 st_grad(ivec3 c) {
  uint h = st_hash(c);
  return vec3(float(h & 1023u), float((h >> 10) & 1023u), float((h >> 20) & 1023u)) / 511.5 - 1.0;
}

float st_noise(vec3 p, int period) {
  ivec3 i = ivec3(floor(p));
  vec3 f = fract(p);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  int z0 = i.z % period;
  int z1 = (z0 + 1) % period;
  float a = dot(st_grad(ivec3(i.x,     i.y,     z0)), f - vec3(0.0, 0.0, 0.0));
  float b = dot(st_grad(ivec3(i.x + 1, i.y,     z0)), f - vec3(1.0, 0.0, 0.0));
  float c = dot(st_grad(ivec3(i.x,     i.y + 1, z0)), f - vec3(0.0, 1.0, 0.0));
  float d = dot(st_grad(ivec3(i.x + 1, i.y + 1, z0)), f - vec3(1.0, 1.0, 0.0));
  float e = dot(st_grad(ivec3(i.x,     i.y,     z1)), f - vec3(0.0, 0.0, 1.0));
  float g = dot(st_grad(ivec3(i.x + 1, i.y,     z1)), f - vec3(1.0, 0.0, 1.0));
  float h = dot(st_grad(ivec3(i.x,     i.y + 1, z1)), f - vec3(0.0, 1.0, 1.0));
  float k = dot(st_grad(ivec3(i.x + 1, i.y + 1, z1)), f - vec3(1.0, 1.0, 1.0));
  return 1.6 * mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y), mix(mix(e, g, u.x), mix(h, k, u.x), u.y), u.z);
}

float st_fbm(vec2 p, float progress, int period, int octaves) {
  float sum = 0.0;
  float amp = 0.5;
  int per = period;
  mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
  for (int k = 0; k < 4; k++) {
    if (k >= octaves) break;
    sum += amp * st_noise(vec3(p, progress * float(per)), per);
    p = turn * p * 2.02 + vec2(11.3, 6.7);
    amp *= 0.5;
    per *= 2;
  }
  return sum;
}

vec3 st_toLinear(vec3 c) { return pow(c, vec3(2.2)); }
vec3 st_toSrgb(vec3 c) { return pow(max(c, 0.0), vec3(1.0 / 2.2)); }

vec3 st_finish(vec3 linear, vec2 frag, float progress) {
  vec2 uv = frag / u_resolution;
  float edge = 1.0 - smoothstep(0.25, 1.25, length((uv - 0.5) * vec2(u_resolution.x / u_resolution.y, 1.0)) * 1.05);
  linear *= mix(1.0 - VIGNETTE, 1.0, edge);
  int frame = int(progress * u_period * 24.0);
  ivec3 cell = ivec3(ivec2(frag), frame);
  vec3 c = st_toSrgb(linear);
  c += (st_rand(cell) - 0.5) * GRAIN;
  c += (st_rand(cell + ivec3(0, 0, 7919)) + st_rand(cell + ivec3(0, 0, 104729)) - 1.0) / 255.0;
  return clamp(c, 0.0, 1.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float aspect = u_resolution.x / max(1.0, u_resolution.y);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  // Closed periodic silk warp
  float ang = TAU * u_progress;
  vec2 drift = vec2(cos(ang), sin(ang)) * 0.14;
  float n1 = st_fbm(p * 1.35 + drift, u_progress, 2, 3);
  float n2 = st_fbm(p * 1.9 - drift * 0.7 + vec2(n1 * 0.35), u_progress, 2, 3);

  // Base Midnight Indigo silk (quiet on left headline zone)
  vec3 col = mix(st_toLinear(PAL_0), st_toLinear(PAL_1), smoothstep(-0.6, 0.65, n1));
  col = mix(col, st_toLinear(PAL_2), smoothstep(0.05, 0.85, n2) * 0.55);

  // Subtle Savanna Teal atmospheric wash on lower right
  float tealMask = smoothstep(0.95, 0.15, length(uv - vec2(0.82, 0.18))) * (0.5 + 0.5 * n2);
  col = mix(col, st_toLinear(PAL_3), tealMask * 0.22);

  // Subtle Sovereign Dawn Gold horizon arc in upper right (keeps left copy ultra-calm)
  vec2 dawnCenter = vec2(0.78 + 0.03 * cos(ang), 0.76 + 0.025 * sin(ang));
  float dawnGlow = exp(-length((uv - dawnCenter) * vec2(aspect * 0.65, 1.0)) * 2.35);
  col += st_toLinear(PAL_4) * dawnGlow * (0.14 + 0.04 * n1);

  fragColor = vec4(st_finish(col, gl_FragCoord.xy, u_progress), 1.0);
}
`;

export interface DawnAtmosphereController {
  tick: (dt: number) => void;
  setProgress: (progress: number | null) => void;
  destroy: () => void;
}

export function createDawnAtmosphere(
  canvas: HTMLCanvasElement,
  options?: { period?: number; maxDpr?: number; still?: number }
): DawnAtmosphereController | null {
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  });
  if (!gl) return null;

  const period = options?.period ?? 12;
  const maxDpr = options?.maxDpr ?? 1.75;
  const still = options?.still ?? 0.22;

  let elapsed = 0;
  let pinned: number | null = null;
  let onScreen = true;
  let destroyed = false;
  let program: WebGLProgram | null = null;
  let uniforms: {
    resolution: WebGLUniformLocation | null;
    time: WebGLUniformLocation | null;
    progress: WebGLUniformLocation | null;
    period: WebGLUniformLocation | null;
    seed: WebGLUniformLocation | null;
  } | null = null;

  const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

  const compile = () => {
    if (gl.isContextLost()) return;
    const vs = gl.createShader(gl.VERTEX_SHADER);
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    if (!vs || !fs) return;
    gl.shaderSource(vs, VERTEX_SHADER);
    gl.compileShader(vs);
    gl.shaderSource(fs, FRAGMENT_SHADER);
    gl.compileShader(fs);

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);

    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return;
    }
    program = prog;
    uniforms = {
      resolution: gl.getUniformLocation(prog, 'u_resolution'),
      time: gl.getUniformLocation(prog, 'u_time'),
      progress: gl.getUniformLocation(prog, 'u_progress'),
      period: gl.getUniformLocation(prog, 'u_period'),
      seed: gl.getUniformLocation(prog, 'u_seed'),
    };
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  const draw = (progress: number) => {
    if (destroyed || gl.isContextLost()) return;
    if (!program) compile();
    if (!program || !uniforms) return;
    resize();
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(program);
    gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
    gl.uniform1f(uniforms.time, progress * period);
    gl.uniform1f(uniforms.progress, progress);
    gl.uniform1f(uniforms.period, period);
    gl.uniform1i(uniforms.seed, 19);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const io = new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1]?.isIntersecting ?? false;
    if (onScreen) draw(pinned ?? (reducedMq.matches ? still : elapsed / period));
  });
  io.observe(canvas);

  const ro = new ResizeObserver(() => {
    if (onScreen) draw(pinned ?? (reducedMq.matches ? still : elapsed / period));
  });
  ro.observe(canvas);

  const onContextLost = (e: Event) => {
    e.preventDefault();
    program = null;
    uniforms = null;
  };
  const onContextRestored = () => {
    program = null;
    draw(pinned ?? still);
  };
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);

  // Initial paint
  draw(reducedMq.matches ? still : 0);

  return {
    tick(dt: number) {
      if (destroyed || !onScreen || gl.isContextLost()) return;
      if (pinned !== null) {
        draw(pinned);
        return;
      }
      if (reducedMq.matches) return;
      elapsed = (elapsed + dt) % period;
      draw(elapsed / period);
    },
    setProgress(progress: number | null) {
      pinned = progress === null ? null : ((progress % 1) + 1) % 1;
      draw(pinned ?? (reducedMq.matches ? still : elapsed / period));
    },
    destroy() {
      destroyed = true;
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      if (program && !gl.isContextLost()) {
        gl.deleteProgram(program);
      }
      program = null;
    },
  };
}
