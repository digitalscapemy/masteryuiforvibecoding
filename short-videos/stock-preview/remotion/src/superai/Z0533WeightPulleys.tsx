import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const ball = (c: any, x: number, y: number, r: number, h: string, hi = 0.6) => circ(c, x, y, r, (() => { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, mix(h, '#ffffff', hi)); g.addColorStop(0.45, h); g.addColorStop(1, mix(h, '#08061a', 0.5)); return g; })());
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** takal dan pemberat menala keseimbangan; pemberat naik turun, takal berputar. Teknik: fotorealistik gradient. */
const BG = (c: any) => { fill(c, rad(c, 860, 400, 1300, '#8a8f98', [0.6, '#555a64'], '#2a2d34')); for (let j = 0; j < 14; j++) for (let i = -1; i < 14; i++) { const r = mulberry32(j * 31 + i); rr(c, i * 160 + (j % 2) * 80, j * 80, 156, 76, 3, al(r() > 0.5 ? '#ffffff' : '#000000', r() * 0.06), al('#1a1c22', 0.25), 2); } rr(c, 120, 90, 1680, 52, 8, lin(c, 0, 90, 0, 142, '#c98f5a', '#8a5a30', '#4a2c14')); for (let i = 0; i < 12; i++) { const r = mulberry32(i + 5); line(c, [[130, 96 + r() * 40], [1790, 96 + r() * 40]], al('#3a200c', 0.3), 2); } for (const x of [200, 1720]) { rr(c, x - 30, 60, 60, 110, 6, lin(c, x - 30, 0, x + 30, 0, '#4a4f58', '#b8bec8', '#3a3e46')); for (const y of [80, 150]) circ(c, x, y, 8, '#2a2d34'); } c.fillStyle = lin(c, 0, 1000, 0, H, '#3a3e46', '#1a1c22'); c.fillRect(0, 1010, W, 70); };
const DR = (c: any, t: number) => {
  const N = 5, xs = Array.from({length: N}, (_, i) => 330 + i * 315), se = ss(0.52, 0.74, fr(t)) * (1 - ss(0.94, 1, fr(t))), off = xs.map((_, i) => (190 * Math.sin(TAU * (t * (1 + (i % 2)) + i * 0.23)) * (1 - 0.0)) * (1 - se) + 10 * Math.sin(TAU * t * 8 + i) * se * Math.exp(-(fr(t) - 0.6) * 20)); line(c, [[150, 640], [1770, 640]], al('#ff5a4a', 0.35 + 0.5 * se), 4); c.setLineDash([]);
  xs.forEach((x, i) => { const R = 62, d = off[i], yl = 620 + d, yr = 620 - d, a = d / R; for (const [X, Y] of [[x - R, yl], [x + R, yr]]) { line(c, [[X + 9, 240], [X + 9, Y - 70]], 'rgba(0,0,0,0.3)', 7); line(c, [[X, 236], [X, Y - 70]], '#d8c8a8', 7); for (let k = 0; k < 24; k++) { const y = 240 + fr(k / 24 + (X < x ? d : -d) / 480) * (Y - 320); if (Y > 340) line(c, [[X - 3, y], [X + 3, y + 6]], '#8a7450', 2.5); } } rr(c, x - 13, 130, 26, 110, 5, lin(c, x - 13, 0, x + 13, 0, '#6a707a', '#d8dde6', '#4a4f58')); circ(c, x + 8, 244, R + 8, 'rgba(0,0,0,0.35)'); circ(c, x, 236, R + 8, lin(c, x - R, 236 - R, x + R, 236 + R, '#f0f3f8', '#7a818c', '#3f444d')); circ(c, x, 236, R - 6, lin(c, x - R, 236 - R, x + R, 236 + R, '#5a606a', '#c4cad4')); at(c, x, 236, a, 1, () => { for (let k = 0; k < 5; k++) { c.rotate(TAU / 5); circ(c, 0, 33, 13, '#3a3e46'); } rr(c, -4, -R - 2, 8, 20, 2, '#e0402f'); }); ball(c, x, 236, 15, '#d8a860', 0.9);
    // pemberat kiri: keluli; kanan: kayu merah
    const hs = [110, 150, 96, 134, 118][i]; at(c, x - R, yl, 0.02 * wave(t, 3, i / 5), 1, () => { arc(c, 0, -58, 14, 0, TAU, '#b8bec8', 6); path(c, `M-22 -44 L22 -44 L50 -20 L50 ${hs - 10} Q50 ${hs} 40 ${hs} L-40 ${hs} Q-50 ${hs} -50 ${hs - 10} L-50 -20Z`, lin(c, -50, 0, 50, 0, '#4a4f58', [0.28, '#e8ecf2'], [0.5, '#8a919c'], '#2f333a')); for (let k = 0; k < 2; k++) rr(c, -50, 10 + k * 40, 100, 8, 0, al('#2a2d34', 0.55)); }); at(c, x + R, yr, -0.02 * wave(t, 3, i / 5), 1, () => { arc(c, 0, -58, 14, 0, TAU, '#b8bec8', 6); const n = [3, 4, 2, 4, 3][i]; for (let k = n - 1; k >= 0; k--) { const y = -40 + k * 42, k2 = k % 2 ? '#e0402f' : '#c98f5a'; rr(c, -48, y, 96, 38, 10, lin(c, -48, 0, 48, 0, mix(k2, '#1a0a04', 0.45), [0.3, mix(k2, '#ffffff', 0.35)], [0.55, k2], mix(k2, '#1a0a04', 0.55))); } });
    const g = clamp(1 - Math.abs(d) / 60); circ(c, x, 962, 27, '#1a1c22', '#8a919c', 5); circ(c, x, 962, 17, mix('#4a2018', '#5aff9a', g)); if (g > 0.3) glow(c, x, 962, 90, '#5aff9a', g * 0.5); });
};
export const Z0533WeightPulleys: React.FC = () => <Scene bg={BG} draw={DR} />;
