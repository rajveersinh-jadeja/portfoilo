"use client";

import React, { useEffect, useRef } from "react";

const VERTEX_SHADER_SRC = `
attribute vec2 p;
void main() {
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SRC = `
precision highp float;
uniform vec2 r;
uniform float t;
uniform vec2 m;
uniform vec3 base;
uniform vec3 sc1;
uniform vec3 sc2;
uniform vec3 sc3;
uniform float dk;

float h(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float n(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(h(i), h(i + vec2(1.0, 0.0)), f.x),
    mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float a = 0.5;
  float s = 0.0;
  for (int i = 0; i < 5; i++) {
    s += a * n(p);
    p = p * 2.02 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return s;
}

void main() {
  vec2 uv = gl_FragCoord.xy / r;
  float asp = r.x / r.y;
  vec2 q = vec2(uv.x * asp, uv.y);

  vec2 w = vec2(
    fbm(q * 1.35 + vec2(t * 0.055, 0.0)),
    fbm(q * 1.35 + vec2(5.2, t * 0.045))
  );
  float f = fbm(q * 1.15 + 2.2 * w + vec2(0.0, t * 0.035));

  float crest = 0.30
    + 0.18 * fbm(vec2(uv.x * asp * 1.1 + t * 0.045, t * 0.035))
    + 0.11 * sin(uv.x * 3.1 + t * 0.22);

  vec2 mm = vec2(m.x * asp, m.y);
  float d = distance(q, mm);
  crest += 0.11 * exp(-d * d * 4.0);

  float mask = smoothstep(crest + 0.28, crest - 0.14, uv.y + (f - 0.5) * 0.20);

  vec3 c = mix(sc1, sc2, smoothstep(0.22, 0.78, f + uv.x * 0.24 - 0.08));
  c = mix(c, sc3, smoothstep(0.48, 0.94, w.x + uv.x * 0.30 - 0.20) * mix(0.48, 0.55, dk));
  c = mix(c, sc1 * mix(0.95, 1.05, dk), smoothstep(0.35, 0.0, uv.y) * 0.50);

  float horizon = 0.06 * (1.0 - smoothstep(0.0, 0.85, uv.y));
  vec3 baseWithWash = mix(base, c, horizon);

  float g = (h(gl_FragCoord.xy + fract(t) * 91.0) - 0.5) * 0.13;
  float strength = mask * mix(0.95, 0.92, dk);
  vec3 col = mix(baseWithWash, c, strength) + g * mask * (1.0 - mask * 0.35);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function parseCssColor(raw: string, fallback: [number, number, number]): [number, number, number] {
  const val = raw.trim();
  if (val.startsWith("#")) {
    const hex = val.slice(1);
    const full =
      hex.length === 3
        ? hex.split("").map((ch) => ch + ch).join("")
        : hex;
    if (full.length >= 6) {
      return [
        parseInt(full.slice(0, 2), 16) / 255,
        parseInt(full.slice(2, 4), 16) / 255,
        parseInt(full.slice(4, 6), 16) / 255,
      ];
    }
  }
  const m = val.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (m) {
    return [Number(m[1]) / 255, Number(m[2]) / 255, Number(m[3]) / 255];
  }
  return fallback;
}

function readShaderPalette() {
  const cs = getComputedStyle(document.documentElement);
  return {
    base: parseCssColor(cs.getPropertyValue("--shader-base"), [1, 1, 1]),
    c1: parseCssColor(cs.getPropertyValue("--shader-c1"), [0.26, 0.47, 0.96]),
    c2: parseCssColor(cs.getPropertyValue("--shader-c2"), [0.45, 0.64, 1]),
    c3: parseCssColor(cs.getPropertyValue("--shader-c3"), [0.76, 0.84, 1]),
    dk: parseFloat(cs.getPropertyValue("--shader-dk")) || 0,
  };
}

function createShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function WebGLWaves() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;

    const gl = cv.getContext("webgl", {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const vertShader = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fragShader = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vertShader || !fragShader) return;

    const pg = gl.createProgram();
    if (!pg) return;
    gl.attachShader(pg, vertShader);
    gl.attachShader(pg, fragShader);
    gl.linkProgram(pg);

    if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(pg));
      return;
    }

    gl.useProgram(pg);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const loc = gl.getAttribLocation(pg, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uR = gl.getUniformLocation(pg, "r");
    const uT = gl.getUniformLocation(pg, "t");
    const uM = gl.getUniformLocation(pg, "m");
    const uBase = gl.getUniformLocation(pg, "base");
    const uSc1 = gl.getUniformLocation(pg, "sc1");
    const uSc2 = gl.getUniformLocation(pg, "sc2");
    const uSc3 = gl.getUniformLocation(pg, "sc3");
    const uDk = gl.getUniformLocation(pg, "dk");

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile =
      window.innerWidth < 768 ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;

    let targetPalette = readShaderPalette();
    let curBase = [...targetPalette.base] as [number, number, number];
    let curC1 = [...targetPalette.c1] as [number, number, number];
    let curC2 = [...targetPalette.c2] as [number, number, number];
    let curC3 = [...targetPalette.c3] as [number, number, number];
    let curDk = targetPalette.dk;

    let mx = 0.5;
    let my = 0.25;
    let tx = 0.5;
    let ty = 0.25;
    let isVisible = !document.hidden;
    let animId = 0;

    const size = () => {
      const dpr = isMobile
        ? Math.min(window.devicePixelRatio || 1, 1.0)
        : Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(window.innerWidth * dpr));
      const h = Math.max(1, Math.round(window.innerHeight * dpr));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const lerpVec = (
      cur: [number, number, number],
      target: [number, number, number],
      k: number
    ) => {
      cur[0] += (target[0] - cur[0]) * k;
      cur[1] += (target[1] - cur[1]) * k;
      cur[2] += (target[2] - cur[2]) * k;
    };

    const draw = (t: number) => {
      mx += (tx - mx) * 0.04;
      my += (ty - my) * 0.04;

      const k = reduce ? 1 : 0.12;
      lerpVec(curBase, targetPalette.base, k);
      lerpVec(curC1, targetPalette.c1, k);
      lerpVec(curC2, targetPalette.c2, k);
      lerpVec(curC3, targetPalette.c3, k);
      curDk += (targetPalette.dk - curDk) * k;

      gl.useProgram(pg);
      if (uR) gl.uniform2f(uR, cv.width, cv.height);
      if (uT) gl.uniform1f(uT, t);
      if (uM) gl.uniform2f(uM, mx, my);
      if (uBase) gl.uniform3f(uBase, curBase[0], curBase[1], curBase[2]);
      if (uSc1) gl.uniform3f(uSc1, curC1[0], curC1[1], curC1[2]);
      if (uSc2) gl.uniform3f(uSc2, curC2[0], curC2[1], curC2[2]);
      if (uSc3) gl.uniform3f(uSc3, curC3[0], curC3[1], curC3[2]);
      if (uDk) gl.uniform1f(uDk, curDk);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    size();

    const onResize = () => {
      size();
      if (reduce) draw(4);
    };

    const onPointerMove = (e: PointerEvent) => {
      tx = e.clientX / (window.innerWidth || 1);
      ty = 1 - e.clientY / (window.innerHeight || 1);
    };

    const onThemeChange = () => {
      targetPalette = readShaderPalette();
      if (reduce) draw(4);
    };

    const observer = new MutationObserver(onThemeChange);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    window.addEventListener("resize", onResize);
    if (!isMobile) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }
    mq.addEventListener?.("change", onThemeChange);

    let lastFrameTime = performance.now();
    const targetFPS = isMobile ? 30 : 60;
    const fpsInterval = 1000 / targetFPS;
    const t0 = performance.now();

    const loop = (now: number) => {
      if (!isVisible) return;
      animId = window.requestAnimationFrame(loop);

      const delta = now - lastFrameTime;
      if (delta < fpsInterval) return;
      lastFrameTime = now - (delta % fpsInterval);

      draw((now - t0) / 1000 + 4);
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
      window.cancelAnimationFrame(animId);
      if (isVisible && !reduce) {
        lastFrameTime = performance.now();
        animId = window.requestAnimationFrame(loop);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (reduce) {
      draw(4);
    } else {
      animId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      if (!isMobile) {
        window.removeEventListener("pointermove", onPointerMove);
      }
      mq.removeEventListener?.("change", onThemeChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (buf) gl.deleteBuffer(buf);
      gl.deleteShader(vertShader);
      gl.deleteShader(fragShader);
      gl.deleteProgram(pg);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none -z-20 block"
      style={{ width: "100%", height: "100%" }}
    />
  );
}
