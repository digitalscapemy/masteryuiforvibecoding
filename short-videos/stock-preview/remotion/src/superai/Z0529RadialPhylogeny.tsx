import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** pokok evolusi radial bercabang; cabang tumbuh, cahaya mengalir. Teknik: ilustrasi saintifik. */
const ND: any[] = []; (() => { const go = (a0: number, a1: number, d: number, pr: number, h: number) => { const a = (a0 + a1) / 2, id = ND.length; ND.push({a, d, pr, h}); if (d >= 7) return; const r = mulberry32(id * 7 + 3), m = lerp(a0, a1, 0.38 + r() * 0.24); if (d > 2 && a1 - a0 < 0.05) { go(a0, a1, d + 1, id, h); return; } go(a0, m, d + 1, id, h + (d < 3 ? 0 : 0)); go(m, a1, d + 1, id, h); }; for (let k = 0; k < 5; k++) go((k / 5) * TAU + 0.03, ((k + 1) / 5) * TAU - 0.03, 1, -1, k); })();
const HU = ['#5ad0c0', '#8a9aff', '#f08ac0', '#f8c06a', '#9ae07a'], RR = [0, 84, 150, 214, 276, 334, 388, 438];
const BG = (c: any) => { fill(c, rad(c, 960, 540, 1100, '#14181e', '#050608')); for (let i = 1; i < 8; i++) circ(c, 960, 540, RR[i], null, al('#ffffff', 0.05), 1.5); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .5);
  const rot = (t * TAU) / 5 * 0 + 0.12 * wave(t, 1), P = (a: number, r: number) => [960 + Math.cos(a + rot) * r, 540 + Math.sin(a + rot) * r]; const gr = 0.5 - 0.5 * Math.cos(TAU * t), G = 1.4 + gr * 6.9; ND.forEach((n) => { const p = n.pr < 0 ? null : ND[n.pr], on = clamp(G - n.d + 1); if (on <= 0) return; const r0 = RR[n.d - 1], r1 = lerp(r0, RR[n.d], on), h = HU[n.h], fl = pulse(t * 3, fr(n.d / 8 - 0.0), 0.08), a0 = p ? p.a : n.a, w = 9 - n.d * 0.95; if (p) { c.beginPath(); c.arc(960, 540, r0, Math.min(a0, n.a) + rot, Math.max(a0, n.a) + rot); paint(c, null, al(mix(h, '#ffffff', fl * 0.6), 0.75), w); } line(c, [P(n.a, r0), P(n.a, r1)], al(mix(h, '#ffffff', fl * 0.6), 0.95), w); if (n.d < 7) circ(c, ...(P(n.a, r1) as [number, number]), w * 0.7, '#ffffff'); else if (on > 0.5) { const k = (on - 0.5) * 2, e = P(n.a, r1 + 24 * k); const id = Math.round(n.a * 100) % 4; at(c, e[0], e[1], n.a + rot + Math.PI / 2, k, () => { if (id === 0) circ(c, 0, 0, 7.5, h); else if (id === 1) ell(c, 0, 0, 5, 11, 0, h); else if (id === 2) poly(c, [[0, -10], [8, 7], [-8, 7]], h); else { ell(c, -5, 0, 5, 9, 0.5, h); ell(c, 5, 0, 5, 9, -0.5, h); } }); const b = RR[7] + 46, L = 20 + 50 * Math.abs(Math.sin(n.a * 9 + 1)) * (0.75 + 0.25 * wave(t, 2, n.a)); line(c, [P(n.a, b), P(n.a, b + L * k)], al(h, 0.55), 6); } });
  glow(c, 960, 540, 190, '#ffffff', 0.5); circ(c, 960, 540, 25 + 3 * wave(t, 4), '#ffffff'); for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3); circ(c, 960, 540, 26 + u * 430, null, al('#ffffff', 0.16 * (1 - u)), 4); } for (let i = 0; i < 90; i++) { const r = mulberry32(i + 5), a = r() * TAU, d = 560 + r() * 560; circ(c, 960 + Math.cos(a + rot * 0.5) * d, 540 + Math.sin(a + rot * 0.5) * d * 0.8, 1 + r() * 2.4, al(HU[i % 5], 0.35 + 0.35 * wave(t, 2, r()))); }
};
export const Z0529RadialPhylogeny: React.FC = () => <Scene bg={BG} draw={DR} />;
