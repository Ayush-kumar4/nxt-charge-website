"use client";
import { useEffect, useRef } from "react";

const CELL = 14; // px between points of the wobble grid

const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

/** Slanted mirror panes that reflect a studio of soft lights. "wob" holds the slope of the wobbling surface. */
const FRAG = `#version 300 es
precision highp float;
uniform vec2 res; uniform float px; uniform sampler2D wob; out vec4 o;
float hash(float n){ return fract(sin(n * 127.1) * 43758.5453); }
float band(float t, float c, float w){ return smoothstep(w, 0., abs(t - c)); }
vec3 env(vec2 r){
  float t = r.y * .9 + r.x * .55;
  vec3 c = mix(vec3(.03,.02,.08), vec3(.30,.10,.78), smoothstep(-.9, .9, t));
  c += vec3(.95,.93,1.) * band(t, .46, .17) * .95;
  c += vec3(.62,.42,1.) * band(t, -.12, .24) * .6;
  c += vec3(.75,.98,0.) * band(t, -.52, .09) * .75;
  c += vec3(.85,.9,1.) * band(t, .98, .22) * .6;
  return c;
}
void main(){
  vec2 uv = gl_FragCoord.xy / res; uv.y = 1. - uv.y;
  vec2 q = uv * res * px;                       // CSS pixels
  vec2 g = texture(wob, uv).rg;                 // wobble
  q += g * 34.;                                 // glass bends what lies behind it
  float s = (q.x + q.y * .55) / 270.;           // slanted panes, like the side bars on the chargers
  float id = floor(s), f = fract(s);
  vec2 tilt = (vec2(hash(id), hash(id + 31.)) - .5) * .9;
  vec2 n = tilt + vec2(sin(q.y * .0031 + id) * .32, cos(q.x * .0023 + q.y * .0012) * .42) + (f - .5) * vec2(.34, .1);
  n += g * 2.6;
  vec3 c = vec3(env(n * 1.03 + .012).r, env(n).g, env(n * .97 - .012).b);  // slight colour split at the edges of reflections
  float edge = min(f, 1. - f) * 270.;
  c = mix(c * .35, c, smoothstep(0., 2.2, edge));                // dark seam
  c += vec3(.8,.78,1.) * smoothstep(5., 2.2, edge) * smoothstep(1., 2.2, edge) * .5; // bevel
  c += dot(g, vec2(-.7, .7)) * vec3(.8,.8,1.);                    // light catching the ripples
  o = vec4(clamp(c, 0., 1.), 1.);
}`;

/**
 * A sheet of mirrored glass behind the whole site. It is still until the mouse (or a scroll or tap) disturbs it,
 * then wobbles and settles, so it uses no power while nobody is moving.
 * Switch it off in lib/site.ts (effects.glassBackground); the plain colours then return.
 */
export function GlassBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!, root = document.documentElement;
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!gl) return;
    const shader = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.bindAttribLocation(prog, 0, "p");
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "res"), uPx = gl.getUniformLocation(prog, "px");
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);

    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0, h = 0, cols = 0, rows = 0, raf = 0, last = 0, owed = 0;
    let height = new Float32Array(), speed = new Float32Array(), slope = new Float32Array();

    const draw = () => {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, cols, rows, 0, gl.RG, gl.FLOAT, slope);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const size = () => {
      const nw = canvas.clientWidth, nh = canvas.clientHeight;
      if (nw === w && nh === h) return;
      w = nw; h = nh;
      const scale = Math.min(1.5, devicePixelRatio || 1, 1920 / w);
      canvas.width = Math.round(w * scale); canvas.height = Math.round(h * scale);
      cols = Math.ceil(w / CELL) + 1; rows = Math.ceil(h / CELL) + 1;
      height = new Float32Array(cols * rows); speed = new Float32Array(cols * rows); slope = new Float32Array(cols * rows * 2);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height); gl.uniform1f(uPx, w / canvas.width);
      draw();
    };

    /** One step of a springy sheet: neighbours pull on each other and everything is drawn back to flat. */
    const step = () => {
      let energy = 0;
      for (let y = 1; y < rows - 1; y++) for (let x = 1; x < cols - 1; x++) {
        const i = y * cols + x;
        speed[i] = (speed[i] + (height[i - 1] + height[i + 1] + height[i - cols] + height[i + cols] - 4 * height[i]) * 0.2 - height[i] * 0.022) * 0.962;
      }
      for (let i = 0; i < height.length; i++) { height[i] += speed[i]; energy = Math.max(energy, Math.abs(height[i]), Math.abs(speed[i])); }
      return energy;
    };
    const tick = (now: number) => {
      owed = Math.min(owed + (now - last) / 16.667, 4); last = now;
      let energy = 1;
      while (owed >= 1) { energy = step(); owed--; }
      for (let y = 1; y < rows - 1; y++) for (let x = 1; x < cols - 1; x++) {
        const i = y * cols + x;
        slope[i * 2] = Math.max(-0.5, Math.min(0.5, (height[i + 1] - height[i - 1]) * 0.5));
        slope[i * 2 + 1] = Math.max(-0.5, Math.min(0.5, (height[i + cols] - height[i - cols]) * 0.5));
      }
      if (energy < 0.006) { height.fill(0); speed.fill(0); slope.fill(0); draw(); raf = 0; return; }
      draw();
      raf = requestAnimationFrame(tick);
    };
    const push = (px: number, py: number, force: number, radius: number) => {
      if (calm.matches) return;
      const cx = px / CELL, cy = py / CELL, r = Math.ceil(radius * 2);
      for (let y = Math.max(1, Math.floor(cy) - r); y < Math.min(rows - 1, cy + r); y++)
        for (let x = Math.max(1, Math.floor(cx) - r); x < Math.min(cols - 1, cx + r); x++)
          speed[y * cols + x] -= force * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (radius * radius));
      if (!raf) { last = performance.now(); owed = 1; raf = requestAnimationFrame(tick); }
    };

    let mx = -1, my = -1, sy = scrollY;
    const move = (e: PointerEvent) => {
      const d = mx < 0 ? 0 : Math.hypot(e.clientX - mx, e.clientY - my);
      if (d < 3 && mx >= 0) return;
      mx = e.clientX; my = e.clientY;
      push(mx, my, Math.min(0.2, 0.03 + d * 0.005), 3.4);
    };
    const tap = (e: PointerEvent) => { if (e.pointerType !== "mouse") push(e.clientX, e.clientY, 0.5, 3.6); };
    const scroll = () => {
      const d = scrollY - sy; sy = scrollY;
      if (mx < 0 && Math.abs(d) > 4) push(w * (0.3 + 0.4 * Math.abs(Math.sin(sy * 0.01))), d > 0 ? h * 0.8 : h * 0.2, Math.min(0.14, Math.abs(d) * 0.004), 6);
    };
    const lost = (e: Event) => { e.preventDefault(); cancelAnimationFrame(raf); root.classList.remove("glass"); };

    size();
    root.classList.add("glass");
    addEventListener("resize", size);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", tap, { passive: true });
    addEventListener("scroll", scroll, { passive: true });
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("glass");
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", tap);
      removeEventListener("scroll", scroll);
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, []);

  return <canvas ref={ref} className="glass-bg" aria-hidden="true" />;
}
