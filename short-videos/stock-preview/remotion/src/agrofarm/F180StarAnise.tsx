import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bunga lawang 3D: lapan perahu kayu dengan biji berkilat, berguling di ruang krim. Mesh + shading sendiri. */
type V = [number, number, number];
type F = {p: V[]; k: number; j: number}; // k: 0 luar 1 dalam 2 bibir 3 biji
const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const MESH: F[] = (() => {
  const o: F[] = [], r = mulberry32(4), NU = 13, NV = 8;
  for (let a = 0; a < 8; a++) {
    const rr = mulberry32(a * 5 + 1), th = (a / 8) * TAU + (rr() - 0.5) * 0.12, L = 218 * (0.9 + rr() * 0.2), B = 0.86 + rr() * 0.3, op = 0.5 + rr() * 0.4, c = Math.cos(th), s = Math.sin(th);
    const prof = (u: number) => { const e = Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.96 + 0.035)), 0.62); return {x: 14 + u * L, w: 40 * B * e * (1 - u * 0.25), d: 66 * B * e * (1 - 0.35 * u), up: 26 * u * u * u}; };
    const P = (u: number, v: number, inn: number): V => { const q = prof(u), g = -op * 0.55 + v * (Math.PI + op * 1.1), x = q.x, y = Math.cos(g) * q.w * inn, z = -Math.sin(g) * q.d * inn + q.up + 14; return [x * c - y * s, x * s + y * c, z]; };
    for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const u = i / NU, u2 = (i + 1) / NU, v = j / NV, v2 = (j + 1) / NV, q = r(); o.push({p: [P(u, v, 1), P(u2, v, 1), P(u2, v2, 1), P(u, v2, 1)], k: 0, j: q}, {p: [P(u, v, 0.8), P(u, v2, 0.8), P(u2, v2, 0.8), P(u2, v, 0.8)], k: 1, j: q}); }
    for (let i = 0; i < NU; i++) for (const v of [0, 1]) o.push({p: [P(i / NU, v, 1), P((i + 1) / NU, v, 1), P((i + 1) / NU, v, 0.8), P(i / NU, v, 0.8)], k: 2, j: r()});
    const sx = 14 + 0.5 * L, S = 7; for (let i = 0; i < S; i++) for (let j = 0; j < S * 2; j++) { const Q = (m: number, n: number): V => { const A = (m / S) * Math.PI, C = (n / (S * 2)) * TAU, x = sx + Math.cos(A) * 34, y = Math.sin(A) * Math.cos(C) * 19 * B, z = Math.sin(A) * Math.sin(C) * 24 - 2; return [x * c - y * s, x * s + y * c, z]; }; o.push({p: [Q(i, j), Q(i, j + 1), Q(i + 1, j + 1), Q(i + 1, j)], k: 3, j: 0.5}); }
  }
  for (let a = 0; a < 14; a++) { const Q = (n: number, z: number, R: number): V => [Math.cos((n / 14) * TAU) * R, Math.sin((n / 14) * TAU) * R, z]; o.push({p: [Q(a, 16, 26), Q(a + 1, 16, 26), Q(a + 1, 30, 9), Q(a, 30, 9)], k: 0, j: r()}, {p: [Q(a, -22, 26), Q(a, 16, 26), Q(a + 1, 16, 26), Q(a + 1, -22, 26)], k: 0, j: r()}); }
  return o;
})();
const RAMP = [[[52, 22, 12], [146, 72, 34], [226, 142, 80], [255, 214, 160]], [[44, 18, 12], [112, 50, 26], [184, 98, 52], [240, 176, 116]], [[90, 42, 22], [186, 106, 56], [244, 182, 120], [255, 232, 196]], [[36, 12, 8], [120, 44, 18], [206, 104, 44], [255, 226, 180]]];
const tone = (k: number, v: number, fog: number) => { const R = RAMP[k], x = Math.max(0, Math.min(2.999, v * 3)), i = Math.floor(x); return `rgb(${R[i].map((c, n) => { const q = c + (R[i + 1][n] - c) * (x - i); return Math.round(q + ([236, 214, 184][n] - q) * fog); }).join(',')})`; };
const fl = (() => { const r = mulberry32(18); return Array.from({length: 46}, () => ({x: r() * W, y: r(), s: 2 + r() * 6, p: r(), a: r() * TAU})); })();

export const F180StarAnise: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineJoin = 'round';
    const bg = g.createRadialGradient(640, 420, 80, 900, 540, 1350); bg.addColorStop(0, '#fbf0de'); bg.addColorStop(0.5, '#efd9b9'); bg.addColorStop(1, '#c99d70'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const star = (cx: number, cy: number, s: number, rx: number, ry: number, rz: number, fog: number, shd = 0) => {
      const [a, b, c, d, e, f] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)];
      const M = (p: V): V => { const x = p[0] * e - p[1] * f, y = p[0] * f + p[1] * e, z = p[2], y2 = y * a - z * b, z2 = y * b + z * a; return [x * c + z2 * d, y2, -x * d + z2 * c]; };
      const Q: {P: V[]; z: number; v: number; k: number}[] = [];
      for (const q of MESH) { const P = q.p.map(M), u = sub(P[1], P[0]), v = sub(P[2], P[0]), n: V = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1, sg = n[2] < 0 ? -1 : 1, nx = (n[0] / l) * sg, ny = (n[1] / l) * sg, nz = (n[2] / l) * sg; const li = Math.max(0, -0.5 * nx - 0.62 * ny + 0.6 * nz), sp = Math.pow(Math.max(0, -0.28 * nx - 0.36 * ny + 0.89 * nz), q.k === 3 ? 26 : 12); Q.push({P, z: (P[0][2] + P[1][2] + P[2][2] + P[3][2]) / 4 + (q.k === 3 ? 6 : 0), v: 0.08 + li * 0.62 + sp * (q.k === 3 ? 0.6 : 0.2) + (q.k === 3 ? 0 : (q.j - 0.5) * 0.17), k: q.k}); }
      Q.sort((m, n) => m.z - n.z); g.save(); g.translate(cx, cy); g.scale(s, s);
      if (shd) { g.save(); g.translate(70, 120); g.scale(1, 0.98); const sg = g.createRadialGradient(0, 0, 40, 0, 0, 300); sg.addColorStop(0, `rgba(92,46,18,${shd})`); sg.addColorStop(1, 'rgba(92,46,18,0)'); g.fillStyle = sg; g.fillRect(-320, -320, 640, 640); g.restore(); }
      for (const q of Q) { const k = 900 / 900; g.fillStyle = g.strokeStyle = tone(q.k, q.v, fog); g.lineWidth = 1.2; g.beginPath(); q.P.forEach((p, i) => { const w = k * 1100 / (1100 - p[2]); i ? g.lineTo(p[0] * w, p[1] * w) : g.moveTo(p[0] * w, p[1] * w); }); g.closePath(); g.fill(); g.stroke(); }
      g.restore();
    };
    const A = TAU * t;
    star(1500, 250 + wave(t, 1, 0.4) * 22, 0.42, 0.7 + 0.35 * Math.sin(A), 0.5, -A + 1, 0.5, 0.25); star(180, 900 + wave(t, 1, 0.2) * 22, 0.5, -0.6 + 0.3 * Math.cos(A), 0.4, A + 2, 0.42, 0.25); star(1720, 900 + wave(t, 1, 0.7) * 26, 0.6, 0.5 + 0.35 * Math.cos(A), -0.6, A, 0.3, 0.28); star(1130, 130 + wave(t, 1, 0.9) * 18, 0.26, 0.9, 0.3 + 0.4 * Math.sin(A), -A, 0.62, 0.2);
    for (const q of fl) { const y = (q.y + t) % 1; g.save(); g.globalAlpha = Math.sin(Math.PI * y) * 0.7; g.translate(q.x + wave(t, 1, q.p) * 34, y * H); g.rotate(q.a + A); g.fillStyle = '#a3622f'; g.fillRect(-q.s, -q.s * 0.35, q.s * 2, q.s * 0.7); g.restore(); }
    star(690, 540 + wave(t, 1) * 20, 1.72, 0.42 + 0.34 * Math.sin(A), 0.34 * Math.cos(A), A, 0, 0.5);
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
