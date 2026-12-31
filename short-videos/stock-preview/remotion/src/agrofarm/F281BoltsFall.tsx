import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Nat, bolt dan sesendal 3D (jejaring sendiri, teduhan rata + spekular) jatuh perlahan sambil berpusing pada latar oren studio. */
type V = [number, number, number];
type M = {v: V[]; f: number[][]; c?: number[]};
const ring = (n: number, r: number, z: number, a0 = 0): V[] => Array.from({length: n}, (_, i) => [Math.cos((i / n) * TAU + a0) * r, Math.sin((i / n) * TAU + a0) * r, z]);
/** gabung gelang berturutan jadi permukaan putaran */
const loft = (rs: V[][], capA: boolean, capB: boolean): M => { const v = rs.flat(), n = rs[0].length, f: number[][] = []; for (let k = 0; k < rs.length - 1; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n; f.push([k * n + i, k * n + j, (k + 1) * n + j, (k + 1) * n + i]); } if (capA) f.push(Array.from({length: n}, (_, i) => n - 1 - i)); if (capB) f.push(Array.from({length: n}, (_, i) => (rs.length - 1) * n + i)); return {v, f}; };
const join = (...ms: M[]): M => { const v: V[] = [], f: number[][] = []; ms.forEach((m) => { const o = v.length; v.push(...m.v); f.push(...m.f.map((q) => q.map((i) => i + o))); }); return {v, f}; };
const NUT: M = (() => { // heksagon dengan lubang: 24 segmen supaya lubang bulat
  const n = 24, hx = (r: number) => (i: number) => { const a = ((i / n) * TAU) % (TAU / 6) - TAU / 12; return (r * Math.cos(TAU / 12)) / Math.cos(a); };
  const o = (r: number, z: number): V[] => Array.from({length: n}, (_, i) => { const q = hx(r)(i), a = (i / n) * TAU; return [Math.cos(a) * q, Math.sin(a) * q, z]; });
  return loft([ring(n, 0.55, -0.42), o(0.93, -0.42), o(1, -0.34), o(1, 0.34), o(0.93, 0.42), ring(n, 0.55, 0.42), ring(n, 0.5, 0.36), ring(n, 0.55, 0.2), ring(n, 0.5, 0.05), ring(n, 0.55, -0.1), ring(n, 0.5, -0.25), ring(n, 0.55, -0.42)], false, false); })();
const BOLT: M = (() => { const sh: V[][] = []; sh.push(ring(14, 0.42, 0.4)); sh.push(ring(14, 0.42, -0.3)); for (let i = 0; i < 9; i++) { sh.push(ring(14, 0.35, -0.38 - i * 0.2)); sh.push(ring(14, 0.44, -0.48 - i * 0.2)); } sh.push(ring(14, 0.3, -2.3)); const hd = [ring(6, 0.93, 0.4), ring(6, 0.98, 0.48), ring(6, 0.98, 0.98), ring(6, 0.88, 1.06)]; return join(loft(sh.reverse(), true, false), loft(hd, true, true)); })();
const WASH: M = loft([ring(24, 0.55, -0.07), ring(24, 1.05, -0.07), ring(24, 1.05, 0.07), ring(24, 0.55, 0.07), ring(24, 0.55, -0.07)], false, false);
const rnd = mulberry32(281);
const OBJ = Array.from({length: 34}, (_, i) => { const z = i / 33, k = i % 3; return {z, m: [BOLT, NUT, WASH][k], k, x: ((i * 0.618) % 1) * 1.16 - 0.08, p: rnd(), s: 34 + z * z * 92, ax: rnd() * TAU, ay: rnd() * TAU, rx: (rnd() > 0.5 ? 1 : -1) * (1 + Math.floor(rnd() * 1.6)), ry: (rnd() > 0.5 ? 1 : -1), sp: 1 + (z > 0.6 ? 1 : 0), c: [[196, 206, 218], [232, 184, 92], [170, 182, 198], [214, 222, 230]][Math.floor(rnd() * 4)]}; });
const L: V = (() => { const v: V = [-0.5, -0.72, 0.62], l = Math.hypot(...v); return v.map((q) => q / l) as V; })();

const draw = (c: CanvasRenderingContext2D, t: number) => {
  OBJ.forEach((o) => {
    const q = (t * o.sp + o.p) % 1, X = o.x * W, Y = -330 + q * (H + 660), a = o.ax + TAU * t * o.rx, b = o.ay + TAU * t * o.ry, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), dz = 0.35;
    const P = o.m.v.map(([x, y, z]): V => { const zz = z + (o.k === 0 ? 0.6 : 0), y1 = y * ca - zz * sa, z1 = y * sa + zz * ca; return [x * cb + z1 * sb, y1, -x * sb + z1 * cb]; });
    // bayang lembut pada latar
    const sx = X + 90 + o.z * 120, sy = Y + 110 + o.z * 130, sr = o.s * 1.9, gd = c.createRadialGradient(sx, sy, 0, sx, sy, sr); gd.addColorStop(0, 'rgba(120,38,0,.42)'); gd.addColorStop(0.5, 'rgba(120,38,0,.2)'); gd.addColorStop(1, 'rgba(120,38,0,0)'); c.fillStyle = gd; c.fillRect(sx - sr, sy - sr, sr * 2, sr * 2);
    const fs = o.m.f.map((f) => { const [p0, p1, p2] = [P[f[0]], P[f[1]], P[f[2]]], u = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]], w = [p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2]]; let n: V = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l) as V; return {f, n, d: f.reduce((s, i) => s + P[i][2], 0) / f.length}; }).sort((x, y) => x.d - y.d);
    fs.forEach(({f, n: n0}) => {
      const n: V = n0[2] < 0 ? [-n0[0], -n0[1], -n0[2]] : n0, back = n0[2] < 0 && o.k !== 0;
      if (n0[2] < 0 && o.k === 0) return;
      const df = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]), hz = 2 * df * n[2] - L[2], spc = Math.max(0, hz) ** 14, rim = (1 - n[2]) ** 2 * Math.max(0, n[1]) * 0.55;
      const k = (0.4 + 0.78 * df) * (back ? 0.42 : 1), col = o.c.map((v, i) => Math.min(255, v * k + 255 * spc * 0.85 + [255, 120, 40][i] * rim));
      c.fillStyle = c.strokeStyle = `rgb(${col.map((v) => v | 0).join(',')})`; c.lineWidth = 0.8; c.beginPath();
      f.forEach((i, j) => { const pz = 1 + P[i][2] * dz * 0.12, x = X + P[i][0] * o.s * pz, y = Y + P[i][1] * o.s * pz; j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fill(); c.stroke();
    });
  });
};

export const F281BoltsFall: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), S = 2;
  useVideoConfig();
  useLayoutEffect(() => { const c = ref.current?.getContext('2d'); if (c) { c.setTransform(S, 0, 0, S, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); } }, [t]);
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 38% 34%, #ffb45e 0%, #ff8a2b 38%, #e8600f 72%, #b93f05 100%)'}}><canvas ref={ref} width={W * S} height={H * S} style={{width: W, height: H}} /></AbsoluteFill>;
};
