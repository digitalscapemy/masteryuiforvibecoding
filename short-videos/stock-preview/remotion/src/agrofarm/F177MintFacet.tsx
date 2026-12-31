import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pucuk pudina low-poly 3D berpusing separuh pusingan setiap loop (simetri dua lipat). */
type V = [number, number, number];
const NODES = [{y: 330, l: 285, w: 190, d: 0.12}, {y: 190, l: 268, w: 180, d: 0}, {y: 60, l: 236, w: 160, d: -0.14}, {y: -60, l: 196, w: 134, d: -0.3}, {y: -160, l: 146, w: 102, d: -0.58}, {y: -232, l: 96, w: 70, d: -0.85}, {y: -278, l: 56, w: 42, d: -1.2}];
const TR = (() => { const r = mulberry32(14), o: {p: V[]; j: number; h: number}[] = [];
  NODES.forEach((n, k) => { for (const side of [0, 1]) { const yaw = k * (Math.PI / 2) + side * Math.PI, U = 7; const rr = mulberry32(k * 9 + 2), jit = Array.from({length: 60}, () => (rr() - 0.5)), r = rr;
    const pt = (i: number, j: number): V => { const u = i / U, e = Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.93 + 0.055)), 0.72), ser = j === 2 || j === -2 ? (i % 2 ? 1.1 : 0.94) : 1, x = 20 + u * n.l, z = (j / 2) * n.w * 0.5 * e * ser, a = Math.abs(j) / 2; const q = i * 5 + j + 2; let y = n.d * n.l * u * 0.55 + u * u * n.l * 0.24 - a * n.w * 0.17 * e + (i > 0 && i < U ? jit[q] * n.w * 0.12 : 0); if (i === U) y += 4; const X = x, Z = i === U ? 0 : z; return [X * Math.cos(yaw) - Z * Math.sin(yaw), n.y + y, X * Math.sin(yaw) + Z * Math.cos(yaw)]; };
    for (let i = 0; i < U; i++) for (let j = -2; j < 2; j++) { const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1); if ((i + j) % 2) o.push({p: [a, b, c], j: r(), h: k}, {p: [a, c, d], j: r(), h: k}); else o.push({p: [a, b, d], j: r(), h: k}, {p: [b, c, d], j: r(), h: k}); } } });
  const S = 4; for (let y = 0; y < 13; y++) for (let i = 0; i < S; i++) { const q = (a: number, b: number): V => { const R = 17 - b * 0.9, th = (a / S) * TAU + Math.PI / 4; return [Math.cos(th) * R, 480 - b * 56, Math.sin(th) * R]; }; o.push({p: [q(i, y), q(i, y + 1), q(i + 1, y + 1)], j: 0.3 + (i % 2) * 0.3, h: -1}, {p: [q(i, y), q(i + 1, y + 1), q(i + 1, y)], j: 0.4 + (i % 2) * 0.3, h: -1}); }
  return o; })();
const BG = (() => { const r = mulberry32(50), o: {p: number[][]; a: number}[] = [], s = 170, m: Record<string, number[]> = {}, g = (x: number, y: number) => (m[`${x}_${y}`] ??= [x * s - 60 + (r() - 0.5) * 100, y * s - 60 + (r() - 0.5) * 100]); for (let y = 0; y < 8; y++) for (let x = 0; x < 13; x++) { const a = g(x, y), b = g(x + 1, y), c = g(x + 1, y + 1), d = g(x, y + 1); if (r() > 0.5) o.push({p: [a, b, c], a: r()}, {p: [a, c, d], a: r()}); else o.push({p: [a, b, d], a: r()}, {p: [b, c, d], a: r()}); } return o; })();
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, k))));
const ramp = (k: number) => k < 0.35 ? mix([4, 70, 66], [18, 138, 102], k / 0.35) : k < 0.7 ? mix([18, 138, 102], [86, 206, 138], (k - 0.35) / 0.35) : mix([86, 206, 138], [222, 255, 214], (k - 0.7) / 0.3);

export const F177MintFacet: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineJoin = 'round';
    for (const b of BG) { const x = (b.p[0][0] + b.p[1][0] + b.p[2][0]) / 3, y = (b.p[0][1] + b.p[1][1] + b.p[2][1]) / 3, d = Math.hypot(x - 1270, y - 460) / 1250; const c = `rgb(${mix([214, 250, 232], [78, 186, 174], d * 1.05 + (b.a - 0.5) * 0.16 + 0.05 * Math.sin(TAU * (t + b.a))).join(',')})`; g.fillStyle = g.strokeStyle = c; g.lineWidth = 1; g.beginPath(); g.moveTo(b.p[0][0], b.p[0][1]); g.lineTo(b.p[1][0], b.p[1][1]); g.lineTo(b.p[2][0], b.p[2][1]); g.closePath(); g.fill(); g.stroke(); }
    const draw = (cx: number, cy: number, s: number, rot: number, tilt: number, lean: number, alpha: number, fog: number) => {
      const cr = Math.cos(rot), sr = Math.sin(rot), ct = Math.cos(tilt), st = Math.sin(tilt), cl = Math.cos(lean), sl = Math.sin(lean);
      const T = TR.map((q) => { const P = q.p.map(([x, y, z]): V => { const X = x * cr - z * sr, Z = x * sr + z * cr, Y = y * ct - Z * st, Z2 = y * st + Z * ct, k = 1500 / (1500 + Z2); return [(X * cl - Y * sl) * k, (X * sl + Y * cl) * k, Z2]; }); const [a, b, c] = P, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(n[0], n[1], n[2]) || 1, back = n[2] > 0 ? -1 : 1; n = n.map((e) => (e / l) * back); const li = Math.max(0, n[0] * -0.45 + n[1] * -0.68 + n[2] * -0.58); return {P, z: a[2] + b[2] + c[2], li, q}; }).sort((a, b) => b.z - a.z);
      g.save(); g.translate(cx, cy); g.scale(s, s); g.globalAlpha = alpha;
      for (const f of T) { const k = 0.1 + f.li * 0.78 + (f.q.j - 0.5) * 0.13 + (f.q.h > 3 ? 0.08 : 0), c = f.q.h < 0 ? mix([44, 96, 74], [150, 214, 150], k) : ramp(k); g.fillStyle = g.strokeStyle = `rgb(${mix(c, [150, 222, 204], fog).join(',')})`; g.lineWidth = 1.1; g.beginPath(); g.moveTo(f.P[0][0], f.P[0][1]); g.lineTo(f.P[1][0], f.P[1][1]); g.lineTo(f.P[2][0], f.P[2][1]); g.closePath(); g.fill(); g.stroke(); }
      g.restore();
    };
    const R = Math.PI * t;
    draw(1700, 300 + wave(t, 1, 0.3) * 16, 0.5, -R + 0.6, 0.35, 0.35, 1, 0.55); draw(800, 850 + wave(t, 1, 0.7) * 16, 0.56, -R + 1.9, 0.35, -0.5, 1, 0.5); draw(300, 1010 + wave(t, 1, 0.1) * 12, 0.36, R + 2.6, 0.3, 0.6, 1, 0.66);
    const sh = g.createRadialGradient(1310, 1030, 10, 1310, 1030, 420); sh.addColorStop(0, 'rgba(6,84,80,.45)'); sh.addColorStop(1, 'rgba(6,84,80,0)'); g.fillStyle = sh; g.save(); g.translate(0, 1030 * 0.82); g.scale(1, 0.18); g.fillRect(700, 400, 1300, 1300); g.restore();
    draw(1290, 520 + wave(t, 1) * 14, 1.22, R + 0.35, 0.5, 0.1 + wave(t, 1, 0.2) * 0.03, 1, 0);
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
