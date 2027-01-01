import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const gear = (x: number, y: number, n: number, R: number, d: number, a = 0) => Array.from({length: n * 4}, (_, i) => { const u = a + ((Math.floor(i / 4) + [0, 0.2, 0.5, 0.7][i % 4]) * TAU) / n, r = i % 4 === 1 || i % 4 === 2 ? R : R - d; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** mesin tatabahasa dengan dram, tali sawat dan bentuk; gear berputar, bentuk diproses. Teknik: blueprint. */
const B0 = '#0f4a86', L = '#dcefff';
const dim = (c: any, x0: number, x1: number, y: number) => { line(c, [[x0, y], [x1, y]], al(L, 0.6), 1.5); for (const [x, s] of [[x0, 1], [x1, -1]]) { line(c, [[x, y - 14], [x, y + 14]], al(L, 0.6), 1.5); poly(c, [[x, y], [x + s * 14, y - 5], [x + s * 14, y + 5]], al(L, 0.7)); } };
const sym = (c: any, k: number, s: number, f?: any) => { if (k === 0) circ(c, 0, 0, s, f, L, 3); else if (k === 1) poly(c, ngon(0, 4, 3, s * 1.2, -Math.PI / 2), f, L, 3); else if (k === 2) poly(c, ngon(0, 0, 4, s * 1.25, Math.PI / 4), f, L, 3); else poly(c, ngon(0, 0, 6, s * 1.1), f, L, 3); };
const BG = (c: any) => { fill(c, B0); for (let i = 0; i <= 96; i++) line(c, [[i * 20, 0], [i * 20, H]], al(L, i % 5 ? 0.06 : 0.15), 1); for (let i = 0; i <= 54; i++) line(c, [[0, i * 20], [W, i * 20]], al(L, i % 5 ? 0.06 : 0.15), 1); rr(c, 30, 30, W - 60, H - 60, 0, null, al(L, 0.7), 3); dim(c, 180, 760, 980); dim(c, 760, 1210, 980); dim(c, 1210, 1740, 980); for (let i = 0; i < 4; i++) rr(c, 1480, 70 + i * 30, 380, 30, 0, null, al(L, 0.5), 1.5); for (let i = 0; i < 4; i++) rr(c, 1494, 81 + i * 30, 90 + ((i * 83) % 200), 8, 4, al(L, 0.45)); c.setLineDash([22, 8, 4, 8]); line(c, [[120, 640], [1800, 640]], al(L, 0.35), 1.5); c.setLineDash([]); };
const DR = (c: any, t: number) => {
  const th = TAU * t;
  const gr = (x: number, y: number, n: number, k: number, ph = 0) => { const R = n * 8.5; poly(c, gear(x, y, n, R + 9, 18, k * th + ph), al(B0, 0.9), L, 3); circ(c, x, y, R * 0.55, null, L, 2); for (let i = 0; i < 5; i++) { const a = k * th + ph + (i * TAU) / 5; line(c, [[x + Math.cos(a) * 14, y + Math.sin(a) * 14], [x + Math.cos(a) * R * 0.55, y + Math.sin(a) * R * 0.55]], L, 3); } circ(c, x, y, 13, B0, L, 3); };
  // tali sawat kiri: simbol rawak masuk
  const belt = (x0: number, x1: number, y: number, dir: number) => { line(c, [[x0, y - 34], [x1, y - 34]], L, 4); line(c, [[x0, y + 34], [x1, y + 34]], L, 4); arc(c, x0, y, 34, Math.PI / 2, Math.PI * 1.5, L, 4); arc(c, x1, y, 34, -Math.PI / 2, Math.PI / 2, L, 4); for (let i = 0; i <= 4; i++) { const x = lerp(x0, x1, i / 4); circ(c, x, y, 24, B0, L, 2.5); line(c, [[x - Math.cos(th * 6) * 20, y - Math.sin(th * 6) * 20], [x + Math.cos(th * 6) * 20, y + Math.sin(th * 6) * 20]], L, 2); } };
  belt(190, 690, 760, 1); belt(1290, 1730, 760, 1);
  for (let i = 0; i < 6; i++) { const u = fr(t * 2 + i / 6), x = 170 + u * 560, k = (i * 3 + 1) % 4; at(c, x, 690 + (u > 0.92 ? (u - 0.92) * 300 : 0), u * 8 + i, Math.min(1, u * 9, (1 - u) * 14), () => sym(c, k, 26, al(L, 0.12))); }
  for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3), x = 1220 + u * 560, q = Math.min(1, u * 9, (1 - u) * 9); at(c, x, 678, 0, q, () => { rr(c, -76, -38, 152, 76, 38, al(L, 0.16), L, 3); for (let k = 0; k < 4; k++) at(c, -50 + k * 33, 0, 0, 1, () => sym(c, k, 11, k % 2 ? L : null)); }); }
  // badan mesin
  path(c, 'M740 560 L740 860 L1230 860 L1230 620 L1180 620 L1180 300 L800 300 L800 560Z', al(B0, 0.85), L, 5); path(c, 'M690 640 L740 600 L740 800 L690 800Z', al(B0, 0.9), L, 4); gr(900, 420, 12, 2); gr(900 + 20 * 8.5 + 2, 420, 8, -3, 0.2); gr(900, 420 + 22 * 8.5, 10, -2.4 * 0 - 12 / 10 * 2 * 0 - 2, 0.16); gr(1100, 590, 13, 2, 0.1);
  const pis = 46 * Math.sin(th * 4); rr(c, 840, 752, 290, 84, 6, null, L, 3); rr(c, 940 + pis, 758, 40, 72, 3, al(L, 0.35), L, 3); line(c, [[980 + pis, 794], [1120, 794]], L, 7); for (let i = 0; i < 4; i++) at(c, 870 + i * 78 + 6 * Math.sin(th * 4 + i), 220 - 14 * Math.abs(Math.sin(th * 3 + i * 0.8)), th * (i % 2 ? 2 : -2), 1, () => sym(c, i, 22, al(L, 0.1))); path(c, 'M820 300 L790 244 L1190 244 L1160 300', null, L, 4);
  // penunjuk tekanan
  arc(c, 1120, 380, 42, Math.PI, 0, L, 4); const g = -Math.PI / 2 + 1.1 * Math.sin(th * 2); line(c, [[1120, 380], [1120 + Math.cos(g) * 36, 380 + Math.sin(g) * 36]], '#ffd27a', 4); for (let i = 0; i < 3; i++) { const u = fr(t * 3 + i / 3); circ(c, 1210 + u * 50, 290 - u * 150, 8 + u * 26, null, al(L, 0.7 * (1 - u)), 2.5); } line(c, [[1200, 620], [1200, 300]], L, 3); line(c, [[1220, 620], [1220, 300]], L, 3);
};
export const Z0427SentenceMachine: React.FC = () => <Scene bg={BG} draw={DR} />;
