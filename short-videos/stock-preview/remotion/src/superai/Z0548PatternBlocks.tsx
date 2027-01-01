import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** blok corak geometri membina bunga heksagon; blok bergerak ke tempatnya. Teknik: flat geometri. */
const E = 62, h3 = Math.sqrt(3) / 2; type B = {p: number[][]; k: string; c: number[]}; const V = (a: number, r: number) => [Math.cos(a) * r, Math.sin(a) * r];
const LAY: B[] = (() => { const o: B[] = [], add = (p: number[][], k: string) => { const q = p.reduce((s, m) => [s[0] + m[0] / p.length, s[1] + m[1] / p.length], [0, 0]); o.push({p: p.map((m) => [m[0] - q[0], m[1] - q[1]]), k, c: q}); }; const U = (i: number) => V((i * Math.PI) / 3, E); add(Array.from({length: 6}, (_, i) => U(i)), '#f6c62f'); for (let i = 0; i < 6; i++) { const a = U(i), b = U(i + 1), d = [a[0] + b[0], a[1] + b[1]]; const n = V((i + 0.5) * Math.PI / 3, 1); void n; add([a, b, d].map((m, j) => (j === 2 ? d : m)), i % 2 ? '#3fa85a' : '#f08a2a'); } for (let i = 0; i < 6; i++) { const a = U(i), p1 = [a[0] + U(i - 1)[0], a[1] + U(i - 1)[1]], p2 = [a[0] + U(i + 1)[0], a[1] + U(i + 1)[1]], t2 = [p1[0] + p2[0] - a[0], p1[1] + p2[1] - a[1]]; add([a, p1, t2, p2], '#2f7fd8'); } for (let i = 0; i < 6; i++) { const a = U(i), b = U(i + 1), d = [a[0] + b[0], a[1] + b[1]], A = [d[0] + a[0], d[1] + a[1]], Bb = [d[0] + b[0], d[1] + b[1]], t1 = [a[0] * 2 + b[0], a[1] * 2 + b[1]]; void t1; add([d, A, [A[0] + b[0], A[1] + b[1]], Bb], '#e0403a'); } for (let i = 0; i < 6; i++) { const a = U(i), q = [a[0] * 2, a[1] * 2], l = U(i + 1), r = U(i - 1); add([q, [q[0] + r[0], q[1] + r[1]], [q[0] + r[0] + a[0], q[1] + r[1] + a[1]], [q[0] + a[0], q[1] + a[1]]], '#f08a2a'); add([q, [q[0] + l[0], q[1] + l[1]], [q[0] + l[0] + a[0], q[1] + l[1] + a[1]], [q[0] + a[0], q[1] + a[1]]], '#8a5ac8'); } for (let i = 0; i < 6; i++) { const a = U(i), b = U(i + 1), d = [(a[0] + b[0]) * 2, (a[1] + b[1]) * 2]; for (const m of [a, b]) add([d, [d[0] + m[0], d[1] + m[1]], [d[0] + (m === a ? a[0] - 0 : b[0]) + (m === a ? U(i - 1)[0] * 0 + b[0] : a[0]), d[1] + (m === a ? b[1] + a[1] : a[1] + b[1])]], '#3fa85a'); } return o; })();
const BG = (c: any) => { fill(c, '#f8f2e4'); for (let j = 0; j < 24; j++) for (let i = 0; i < 34; i++) circ(c, i * 62 + (j % 2) * 31, j * 62 * h3, 2.6, '#e4dac2'); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .58);
  const X = 780, Y = 540, n = LAY.length, S = 1.5, go = (i: number) => { const a = 0.04 + (i / n) * 0.42, b = 0.66 + (i / n) * 0.22; return ss(a, a + 0.12, t) * (1 - ss(b, b + 0.11, t)); }, rt = 0.02 * 0 + (TAU / 6) * ss(0.56, 0.68, t); const od = LAY.map((b, i) => ({b, i, g: go(i)})).sort((m, q) => q.g - m.g); od.reverse(); od.sort((m, q) => (q.g > 0.99 ? 1 : 0) - (m.g > 0.99 ? 1 : 0)).forEach(({b, i, g}) => { const r = mulberry32(i * 7 + 1), sl = i % 3, hx = 1560 + (sl - 1) * 130 + (r() - 0.5) * 60, hy = 110 + (Math.floor(i / 3) / (n / 3)) * 880, ha = (r() - 0.5) * 2.6, c0 = V(Math.atan2(b.c[1], b.c[0]) + rt, Math.hypot(b.c[0], b.c[1])), m = Math.sin(g * Math.PI), x = lerp(hx, X + c0[0] * S, g), y = lerp(hy, Y + c0[1] * S, g) - 130 * m, a = lerp(ha + 0.05 * wave(t, 2, r()), rt, g), s = S * lerp(0.62, 1, g) * (1 + 0.16 * m), lf = 5 + 30 * m; at(c, x + lf * 0.5, y + lf, a, s * 0.99, () => poly(c, b.p, 'rgba(90,70,40,0.28)')); at(c, x, y, a, s * 0.99, () => { c.lineJoin = 'round'; poly(c, b.p, b.k, mix(b.k, '#ffffff', 0.28), 3.4); const q = b.p.map((v) => [v[0] * 0.66, v[1] * 0.66]); poly(c, q, mix(b.k, '#ffffff', 0.13)); }); });
  const dn = ss(0.55, 0.6, t) * (1 - ss(0.64, 0.7, t)); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + 0.26, r0 = 400 + 30 * dn; line(c, [[X + Math.cos(a) * r0, Y + Math.sin(a) * r0], [X + Math.cos(a) * (r0 + 56 * dn), Y + Math.sin(a) * (r0 + 56 * dn)]], al('#f6c62f', dn), 14); }
};
export const Z0548PatternBlocks: React.FC = () => <Scene bg={BG} draw={DR} />;
