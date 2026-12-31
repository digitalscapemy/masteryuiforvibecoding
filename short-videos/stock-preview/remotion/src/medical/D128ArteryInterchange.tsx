import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Bandar organ isometrik: lebuh raya arteri merah dan vena biru bersimpang di jantung stesen, kereta sel dua hala. */
const S = 32, C = Math.cos(Math.PI / 6), OX = 960, OY = 560;
const iso = (x: number, y: number, z = 0) => [OX + (x - y) * C * S, OY + (x + y) * 0.5 * S - z * S];
type Rd = {p: number[][]; c: string; e: string; car: string[]; n: number; z: number};
const RD: Rd[] = [
  {p: [[-44, -3], [-22, -3], [-8, -3], [-3, 3], [3, 3], [8, -3], [22, -3], [44, -3]], c: '#d9485a', e: '#a02a44', car: ['#ffb3a6', '#ff7d74'], n: 20, z: 1.6},
  {p: [[-3, -44], [-3, -22], [-3, -9], [3, -4], [3, 4], [-3, 9], [-3, 22], [-3, 44]], c: '#4a7fd0', e: '#2c4f9c', car: ['#b9d6ff', '#7fabf0'], n: 20, z: 0.1},
];
const cat = (p: number[][], u: number) => { const n = p.length - 1, k = Math.min(n - 1e-6, u * n), i = Math.floor(k), f = k - i, a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(n, i + 2)]; return [0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * f + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * f * f + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * f * f * f)); };
const SM = RD.map((r) => { const P = Array.from({length: 401}, (_, i) => cat(r.p, i / 400)), L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return {P, L}; });
const at = (r: number, u: number) => { const {P, L} = SM[r], d = u * L[400]; let i = 0, j = 400; while (j - i > 1) { const m = (i + j) >> 1; if (L[m] < d) i = m; else j = m; } const f = (d - L[i]) / (L[j] - L[i] || 1), dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1], l = Math.hypot(dx, dy) || 1; return [P[i][0] + dx * f, P[i][1] + dy * f, dx / l, dy / l]; };
const zR = (r: number, x: number, y: number) => (r === 0 ? 0.1 + 2.1 * Math.exp(-((x * x + y * y) / 90)) : 0.1);
export const D128ArteryInterchange: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineJoin = 'round'; g.lineCap = 'round';
    let q: CanvasGradient = g.createLinearGradient(0, 0, W, H); q.addColorStop(0, '#fff3e3'); q.addColorStop(1, '#ffdcc6'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    const poly = (p: number[][], f: string) => { g.fillStyle = f; g.beginPath(); p.forEach(([a, b]) => g.lineTo(a, b)); g.closePath(); g.fill(); };
    const box = (x: number, y: number, z: number, a: number, b: number, h: number, c: string[]) => { poly([iso(x - a, y + b, z + h), iso(x + a, y + b, z + h), iso(x + a, y + b, z), iso(x - a, y + b, z)], c[1]); poly([iso(x + a, y - b, z + h), iso(x + a, y + b, z + h), iso(x + a, y + b, z), iso(x + a, y - b, z)], c[2]); poly([iso(x - a, y - b, z + h), iso(x + a, y - b, z + h), iso(x + a, y + b, z + h), iso(x - a, y + b, z + h)], c[0]); };
    // tompok tisu berlorek
    for (const [a, b, c, d, f] of [[-13, -13, 6.4, 6.4, '#ffe6d3'], [11, -13, 6, 6.4, '#ffd6cb'], [-13, 12, 6.4, 5.6, '#fbd9da'], [12, 12, 6, 6, '#ffe2c4']] as [number, number, number, number, string][]) { box(a, b, -0.5, c, d, 0.5, [f, '#f0b9a6', '#e3a493']); g.fillStyle = 'rgba(230,150,130,0.35)'; for (let i = -5; i <= 5; i += 2) for (let j = -5; j <= 5; j += 2) { const [x, y] = iso(a + i, b + j, 0); g.beginPath(); g.ellipse(x, y, 7, 4, 0, 0, TAU); g.fill(); } }
    const cyl = (x: number, y: number, z: number, r: number, h: number, a: string, b: string, top: string) => { const [cx, cy] = iso(x, y, z), rx = r * S * 1.2247, ry = rx * 0.577, hh = h * S, G = g.createLinearGradient(cx - rx, 0, cx + rx, 0); G.addColorStop(0, a); G.addColorStop(0.35, a); G.addColorStop(1, b); g.fillStyle = G; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI); g.lineTo(cx - rx, cy - hh); g.lineTo(cx + rx, cy - hh); g.fill(); g.fillStyle = top; g.beginPath(); g.ellipse(cx, cy - hh, rx, ry, 0, 0, TAU); g.fill(); };
    // bangunan organ di empat sudut
    const br = 0.5 + 0.5 * Math.sin(TAU * 2 * t);
    for (const [k, x] of [[0, -14.6], [1, -11]] as number[][]) { const r = 1.75 + 0.2 * br; cyl(x, -13 - k * 0, 0, r, 3.2 + 0.4 * br, '#ffa9b4', '#e06d85', '#ffc9d0'); for (let i = 0; i < 3; i++) { const [a, b] = iso(x, -13, 1 + i * 0.8); g.strokeStyle = 'rgba(190,70,100,0.5)'; g.lineWidth = 4; g.beginPath(); g.ellipse(a, b, r * S * 1.2247, r * S * 0.7, 0, 0.3, Math.PI - 0.3); g.stroke(); } } box(-12.8, -13, 2.6, 0.45, 0.45, 2.6, ['#fff', '#f3cfc8', '#e6b3b0']);
    for (let i = 0; i < 3; i++) { const u = (i / 3 + t * 3) % 1, [a, b] = iso(-12.8, -13, 5.6 + u * 2.6); g.fillStyle = `rgba(255,255,255,${0.9 * (1 - u)})`; g.beginPath(); g.arc(a, b, 10 + u * 22, 0, TAU); g.fill(); }
    box(12, -13, 0, 3.2, 2.4, 1.5, ['#c9756a', '#a3524f', '#8d4247']); box(11, -13, 1.5, 2, 1.8, 1.1, ['#db8a7c', '#b3625b', '#9b504f']); cyl(14, -12.6, 1.5, 0.7, 2.4, '#ffd98a', '#e0a34c', '#fff0c0'); for (let i = 0; i < 4; i++) { const on = Math.sin(TAU * (3 * t + i * 0.25)) > 0; const [a, b] = iso(9.4 + i * 1.5, -10.6, 0.8); poly([[a - 11, b - 24], [a + 8, b - 13], [a + 8, b + 7], [a - 11, b - 4]], on ? '#ffe08a' : '#7e3d42'); }
    for (const [x, y, s] of [[-14.6, 11, 1], [-11, 13.4, -1]]) { cyl(x, y, 0, 1.7, 1.5, '#e58a6d', '#b85c4c', '#f3a98b'); cyl(x + s * 0.9, y, 1.5, 0.8, 0.9, '#f3a98b', '#c96f59', '#ffd0b8'); } const fl = (t * 6) % 1; { const [a, b] = iso(-12.4, 12.2, 0.5); g.fillStyle = '#ffd75e'; g.beginPath(); g.arc(a, b - 26 * Math.sin(Math.PI * fl), 9, 0, TAU); g.fill(); }
    for (let i = 0; i < 4; i++) { cyl(10.4 + (i % 2) * 3.2, 10.6 + Math.floor(i / 2) * 3.2, 0, 1.2, 1.6 + 0.8 * (0.5 + 0.5 * Math.sin(TAU * (2 * t + i * 0.25))), '#f9b36b', '#d67f41', '#ffd39e'); }
    const road = (r: number) => {
      const w = 1.7, {P} = SM[r], e = (s: number, dz: number, ww: number) => P.map(([x, y], i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(400, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return iso(x - ((b[1] - a[1]) / l) * s * ww, y + ((b[0] - a[0]) / l) * s * ww, zR(r, x, y) + dz); });
      const band = (dz: number, ww: number, f: string) => poly([...e(1, dz, ww), ...e(-1, dz, ww).reverse()], f), side = (s: number, z0: number, z1: number, f: string) => poly([...e(s, z1, w), ...e(s, z0, w).reverse()], f);
      if (r === 0) { g.fillStyle = 'rgba(90,40,70,0.16)'; const sh = P.map(([x, y]) => iso(x, y, 0)); g.beginPath(); sh.forEach(([a, b], i) => (i ? g.lineTo(a, b + 10) : g.moveTo(a, b + 10))); g.strokeStyle = 'rgba(90,40,70,0.14)'; g.lineWidth = 96; g.lineCap = 'butt'; g.stroke(); g.lineCap = 'round'; for (const [x, y] of [[-4.6, 1.3], [4.6, 1.3]]) box(x, y, 0, 0.35, 0.35, zR(0, x, y) - 0.4, ['#ffd9cf', '#d98b8b', '#c27278']); }
      side(1, -0.5, 0, RD[r].e); side(-1, -0.5, 0, RD[r].e); band(0, w, RD[r].e); band(0.02, w * 0.9, RD[r].c);
      g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 4; g.setLineDash([20, 20]); g.lineDashOffset = 0; g.beginPath(); P.forEach(([x, y]) => { const [a, b] = iso(x, y, zR(r, x, y) + 0.03); g.lineTo(a, b); }); g.stroke(); g.setLineDash([]);
      const cars: {d: number; f: () => void}[] = []; const N = RD[r].n;
      for (const dir of [1, -1]) for (let i = 0; i < N; i++) { const k = (i + (dir < 0 ? 0.5 : 0) + t * 4 * 1) / N % 1, u = dir > 0 ? k : 1 - k, [x, y, dx, dy] = at(r, u), sx = x - dy * 0.86 * dir, sy = y + dx * 0.86 * dir, z = zR(r, x, y); cars.push({d: sx + sy, f: () => { const [a, b] = iso(sx, sy, z + 0.12), hb = 0.5 + 0.5 * Math.sin(TAU * (8 * t + i * 0.3)), sc = 1; g.save(); g.translate(a, b); g.scale(0.82, 0.82); const sl = Math.atan2((dx + dy) * 0.5, (dx - dy) * C); g.rotate(sl); g.fillStyle = 'rgba(50,10,40,0.28)'; g.beginPath(); g.ellipse(2, 7, 31, 14, 0, 0, TAU); g.fill(); g.fillStyle = RD[r].e; g.beginPath(); g.ellipse(0, 1, 30 * sc, 17, 0, 0, TAU); g.fill(); g.fillStyle = RD[r].car[1]; g.beginPath(); g.ellipse(0, -5 - hb, 29, 15, 0, 0, TAU); g.fill(); g.fillStyle = RD[r].car[0]; g.beginPath(); g.ellipse(-2, -8 - hb, 23, 10, 0, 0, TAU); g.fill(); g.fillStyle = RD[r].car[1]; g.beginPath(); g.ellipse(0, -7 - hb, 12, 5, 0, 0, TAU); g.fill(); if (r === 0) { g.fillStyle = '#eaffff'; g.beginPath(); g.arc(-3, -15 - hb, 6.5, 0, TAU); g.arc(6, -14 - hb, 6.5, 0, TAU); g.fill(); } g.restore(); }}); }
      cars.sort((a, b) => a.d - b.d).forEach((c) => c.f());
    };
    road(1); road(0);
  }, [t]);
  return <AbsoluteFill style={{background: '#fff3e3'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
