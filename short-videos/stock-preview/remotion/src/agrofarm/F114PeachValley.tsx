import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Lembah kebun pic berbunga, low-poly dari udara; awan bersegi dan bayangnya melintas. Ruang teks langit atas. */
type V = [number, number, number];
const height = (x: number, z: number) => {
  const v = Math.abs(x + Math.sin(z * 0.09) * 5 - 1);
  return Math.pow(Math.max(0, v - 7) * 0.13, 1.7) * 3.4 + Math.sin(x * 0.5 + z * 0.31) * 0.28 + Math.sin(z * 0.17 - x * 0.2) * 0.4;
};
const PITCH = 0.4, CY = Math.cos(PITCH), SY = Math.sin(PITCH), CAM: V = [0, 13.5, -14];
const proj = (p: V): [number, number, number] => { const x = p[0] - CAM[0], y = p[1] - CAM[1], z = p[2] - CAM[2], z2 = z * CY - y * SY, y2 = y * CY + z * SY, f = 1180 / z2; return [960 + x * f, 610 - y2 * f, z2]; };
const river = (z: number) => -1 - Math.sin(z * 0.09) * 5 + Math.sin(z * 0.23) * 1.1;
const MIX = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
const HAZE = [247, 214, 205];
const SPAN = 62; // period dunia awan
const CLOUDS = (() => { const r = mulberry32(9); return Array.from({length: 7}, (_, i) => ({x: (i / 7) * SPAN + r() * 4, z: 8 + ((i * 17) % 40), s: 2.6 + r() * 1.7, y: 10.5 + r() * 2.5, seed: i + 1})); })();
const cloudX = (c: (typeof CLOUDS)[0], t: number) => ((c.x + t * SPAN) % SPAN) - SPAN / 2;
const shade = (x: number, z: number, t: number) => { let d = 0; for (const c of CLOUDS) { const fade = Math.min(1, (SPAN / 2 - Math.abs(cloudX(c, t))) / 5), q = Math.hypot((x - cloudX(c, t) - 2) / (c.s * 1.9), (z - c.z + 2) / (c.s * 1.25)); d = Math.max(d, Math.max(0, Math.min(1, (1.15 - q) * 2.4)) * fade); } return d; };
const TRI = (() => {
  const r = mulberry32(4), nx = 46, nz = 44, P: V[][] = [];
  for (let j = 0; j <= nz; j++) { P.push([]); for (let i = 0; i <= nx; i++) { const z = -4 + Math.pow(j / nz, 1.35) * 78 + (j && j < nz ? (r() - 0.5) * 0.5 : 0), w = 17 + (z + 6) * 0.95, x = (i / nx - 0.5) * 2 * w + (r() - 0.5) * 0.6; P[j].push([x, height(x, z), z]); } }
  const T: {p: V[]; c: number[]; cx: number; cz: number}[] = [];
  const add = (a: V, b: V, c: V) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n), sg = n[1] < 0 ? -1 : 1;
    const li = Math.max(0, ((n[0] * -0.55 + n[1] * 0.72 + n[2] * -0.42) * sg) / l), cx = (a[0] + b[0] + c[0]) / 3, cz = (a[2] + b[2] + c[2]) / 3, cy = (a[1] + b[1] + c[1]) / 3;
    let col = MIX([132, 190, 120], [94, 158, 122], r()); if (cy > 3.5) col = MIX(col, [120, 142, 150], Math.min(1, (cy - 3.5) / 4)); if (cy > 11) col = MIX(col, [250, 240, 240], Math.min(1, (cy - 11) / 4));
    if (Math.abs(cx - river(cz)) < 0.95) col = [120, 200, 216];
    T.push({p: [a, b, c], c: col.map((q) => q * (0.55 + 0.62 * li)), cx, cz});
  };
  for (let j = nz - 1; j >= 0; j--) for (let i = 0; i < nx; i++) { const a = P[j][i], b = P[j][i + 1], c = P[j + 1][i], d = P[j + 1][i + 1]; if ((i + j) % 2) { add(a, b, d); add(a, d, c); } else { add(a, b, c); add(b, d, c); } }
  return T;
})();
const TREES = (() => {
  const r = mulberry32(12), o: {x: number; z: number; y: number; s: number; k: number}[] = [];
  for (let z = 50; z > -1; z -= 1.5) for (let q = -11; q <= 11; q++) { const x = river(z) + q * 1.75 + 0.2 + (r() - 0.5) * 0.2; if (Math.abs(q) < 1 || height(x, z) > 2.6 || (Math.round(z / 1.5) + 40) % 9 === 0) continue; o.push({x, z: z + (r() - 0.5) * 0.2, y: height(x, z), s: 0.62 + r() * 0.16, k: r()}); }
  return o;
})();
const css = (c: number[]) => `rgb(${c.map((v) => Math.max(0, Math.min(255, v)) | 0).join(',')})`;

export const F114PeachValley: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0);
    const poly = (pts: number[][], c: string) => { g.fillStyle = c; g.strokeStyle = c; g.lineWidth = 0.8; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill(); g.stroke(); };
    const sky = g.createLinearGradient(0, 0, 0, 460); sky.addColorStop(0, '#8fc9d8'); sky.addColorStop(0.55, '#d8e6df'); sky.addColorStop(1, '#f9d5cb'); g.fillStyle = sky; g.fillRect(0, 0, W, H);
    // gunung jauh
    const r = mulberry32(5); let px = -60, py = 330;
    while (px < W + 60) { const nx = px + 90 + r() * 110, ny = 250 + r() * 120, m = (px + nx) / 2; poly([[px, py], [nx, ny], [m, 520], [px, 520]], css(MIX([164, 180, 206], HAZE, 0.35))); poly([[nx, ny], [nx, 520], [m, 520]], css(MIX([140, 158, 192], HAZE, 0.35))); px = nx; py = ny; }
    for (const q of TRI) { const s = shade(q.cx, q.cz, t), p = q.p.map(proj), hz = Math.min(0.82, Math.max(0, (q.cz - 14) / 64)); poly(p, css(MIX(MIX(q.c, [44, 78, 110], s * 0.42), HAZE, hz))); }
    for (const b of TREES) {
      const [x, y, z] = proj([b.x, b.y, b.z]), u = (1180 / z) * b.s, s = shade(b.x, b.z, t), hz = Math.min(0.8, Math.max(0, (b.z - 14) / 60)), sw = Math.sin(TAU * (2 * t + b.x * 0.06 + b.z * 0.03)) * 0.05 * u;
      const col = (c: number[]) => css(MIX(MIX(c, [70, 70, 120], s * 0.42), HAZE, hz)), base = MIX([250, 158, 178], [255, 190, 196], b.k);
      g.fillStyle = `rgba(40,70,80,${0.3 * (1 - hz)})`; g.beginPath(); g.ellipse(x + u * 0.35, y + u * 0.04, u * 0.75, u * 0.24, 0, 0, TAU); g.fill();
      poly([[x - u * 0.07, y], [x + u * 0.08, y], [x + u * 0.05, y - u * 0.6], [x - u * 0.05, y - u * 0.6]], col([112, 78, 72]));
      const C = [[-0.72, -0.72], [-0.42, -1.22], [0.12, -1.42], [0.58, -1.14], [0.76, -0.66], [0.36, -0.36], [-0.36, -0.38]].map(([a, c]) => [x + a * u + sw * -c, y + c * u]), m = [x - 0.06 * u + sw * 0.9, y - 0.86 * u];
      const L = [1.02, 1.14, 1.1, 0.94, 0.78, 0.7, 0.84];
      C.forEach((p, i) => poly([p, C[(i + 1) % 7], m], col(base.map((v) => v * L[i]))));
    }
    for (const c of [...CLOUDS].sort((a, b) => b.z - a.z)) {
      const cx = cloudX(c, t), al = Math.max(0, Math.min(1, (SPAN / 2 - Math.abs(cx)) / 5)), q = mulberry32(c.seed), [x, y, z] = proj([cx, c.y, c.z + 9]), u = (1180 / z) * c.s; if (al <= 0) continue;
      g.globalAlpha = al * 0.95;
      const n = 13, ring = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, up = Math.sin(a) < 0; return [x + Math.cos(a) * u * (1.15 + q() * 0.18), y + Math.sin(a) * u * (up ? 0.52 + q() * 0.26 : 0.2)]; }), inn = Array.from({length: 6}, (_, i) => { const a = (i / 6) * TAU + 0.4; return [x + Math.cos(a) * u * 0.55, y - u * 0.12 + Math.sin(a) * u * 0.24]; });
      const near = (p: number[]) => inn.reduce((b, v) => (Math.hypot(v[0] - p[0], v[1] - p[1]) < Math.hypot(b[0] - p[0], b[1] - p[1]) ? v : b));
      ring.forEach((p, i) => { const p2 = ring[(i + 1) % n], a = near(p), b = near(p2), li = 1 - Math.max(0, (p[1] + p2[1]) / 2 - y + u * 0.2) / (u * 0.55), k = MIX([206, 190, 214], [255, 250, 246], Math.max(0, Math.min(1, li)) * (0.86 + (i % 3) * 0.07)); poly([p, p2, b], css(k)); poly([p, b, a], css(k.map((v) => v * 0.985))); });
      const c0 = [x, y - u * 0.12]; inn.forEach((p, i) => poly([p, inn[(i + 1) % 6], c0], css([[255, 252, 248], [250, 238, 240], [240, 226, 236], [246, 234, 238], [255, 250, 246], [255, 255, 252]][i])));
      g.globalAlpha = 1;
    }
  }, [t]);
  return <AbsoluteFill style={{background: '#d8e6df'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
