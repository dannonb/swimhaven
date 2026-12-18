"use client";

import { useEffect, useRef } from "react";

// Live, animated pool-water caustics rendered with WebGL.
// Two caustic layers at different scales/angles are blended so the pattern
// never visibly repeats. Renders only while on screen, at reduced resolution,
// and stays still for visitors who prefer reduced motion. If WebGL isn't
// available, the CSS fallback (caustics.png) underneath shows instead.

const VERT = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uScale;
uniform vec3 uDeep;
uniform vec3 uShallow;
#define TAU 6.28318530718

float caustic(vec2 uv, float time) {
  vec2 p = mod(uv * TAU, TAU) - 250.0;
  vec2 i = p;
  float c = 1.0;
  float inten = 0.005;
  for (int n = 0; n < 5; n++) {
    float t = time * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x));
    c += 1.0 / length(vec2(-250.0 / (sin(i.x + t) / inten), -250.0 / (cos(i.y + t) / inten)));
  }
  c /= 5.0;
  c = 1.17 - pow(c, 1.4);
  return pow(abs(c), 8.0);
}

void main() {
  vec2 q = gl_FragCoord.xy / uRes;
  vec2 uv = gl_FragCoord.xy / 900.0 * uScale;
  float t = uTime * 0.35 + 23.0;

  float a = caustic(uv, t);
  mat2 r = mat2(0.809, -0.588, 0.588, 0.809);
  float b = caustic(r * uv * 0.73 + vec2(0.37, 0.11), t * 0.8 + 7.0);
  float c = clamp(a * 0.75 + b * 0.55, 0.0, 1.4);

  vec3 col = mix(uDeep, uShallow, smoothstep(0.0, 1.0, q.y));
  col += c * vec3(0.72, 0.93, 1.0);
  // soft vignette for depth
  col *= 1.0 - 0.18 * length(q - vec2(0.5, 0.6));
  gl_FragColor = vec4(col, 1.0);
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export default function WaterCanvas({
  deep = "#0a4f8c",
  shallow = "#2fb0e8",
  scale = 1,
  className = "",
}: {
  deep?: string;
  shallow?: string;
  scale?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    gl.uniform1f(gl.getUniformLocation(prog, "uScale"), scale);
    gl.uniform3fv(gl.getUniformLocation(prog, "uDeep"), hexToRgb(deep));
    gl.uniform3fv(gl.getUniformLocation(prog, "uShallow"), hexToRgb(shallow));

    // Render below native resolution: water is soft, and it saves battery.
    const RENDER_SCALE = 0.6;
    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * RENDER_SCALE));
      const h = Math.max(1, Math.round(canvas.clientHeight * RENDER_SCALE));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = false;
    const start = performance.now();

    const draw = () => {
      resize();
      gl.uniform1f(uTime, reduced ? 0 : (performance.now() - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset.ready = "true";
    };
    const loop = () => {
      draw();
      if (visible && !reduced) raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) loop();
    });
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      if (reduced || !visible) draw();
    });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [deep, shallow, scale]);

  return <canvas ref={ref} className={`water-canvas ${className}`} aria-hidden="true" />;
}
