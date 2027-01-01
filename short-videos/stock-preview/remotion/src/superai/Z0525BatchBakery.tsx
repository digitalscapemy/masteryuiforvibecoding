import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const iso = (s: number, ox: number, oy: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const box = (c: any, I: any, x: number, y: number, z: number, w: number, d: number, h: number, k: string, e?: string) => { const a = x + w, b = y + d, t = z + h; poly(c, [I(x, b, z), I(a, b, z), I(a, b, t), I(x, b, t)], mix(k, '#0a0820', 0.2), e, 1); poly(c, [I(a, y, z), I(a, b, z), I(a, b, t), I(a, y, t)], mix(k, '#0a0820', 0.42), e, 1); poly(c, [I(x, y, t), I(a, y, t), I(a, b, t), I(x, b, t)], mix(k, '#ffffff', 0.12), e, 1); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** dulang biskut bentuk melalui ketuhar; dulang bergerak, biskut menguning. Teknik: isometrik. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#fdf3e0', '#eed9b4')); };
const DR = (c: any, t: number) => {
  const I = iso(62, 760, 120), T1 = '#2f8f8f', fl = (p: any[], k: string) => poly(c, p.map(([x, y]) => I(x, y, 0)), k); for (let i = -2; i < 20; i++) for (let j = -2; j < 16; j++) if ((i + j) % 2 === 0) fl([[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], al('#e0c48c', 0.3)); const LN = 19, ck = (x: number, y: number, z: number, s: number, k: number, br: number) => { const p = I(x, y, z), h = mix('#fbe9c0', '#b8702f', br), q = (r: number) => Array.from({length: 28}, (_, i) => { const a = (i / 28) * TAU, f = k === 0 ? 1 : k === 1 ? 0.78 + 0.26 * Math.cos(5 * a) : k === 2 ? 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))) * 0.84 : 0.8 + 0.22 * Math.cos(3 * a); return [p[0] + (Math.cos(a) - Math.sin(a)) * r * f * 62 * 0.866, p[1] + (Math.cos(a) + Math.sin(a)) * r * f * 31]; }); const u = 7 + 7 * br; poly(c, q(s).map((m) => [m[0], m[1]]), mix(h, '#5a2a10', 0.45)); poly(c, q(s).map((m) => [m[0], m[1] - u]), h); for (let i = 0; i < 4; i++) circ(c, p[0] + Math.cos(i * 1.7) * 11 * s * 2.4, p[1] - u + Math.sin(i * 1.7) * 6 * s * 2.4, 4.4, mix('#e0c080', '#4a2410', br)); };
  for (let ln = 0; ln < 2; ln++) { const y0 = ln * 6.2 + 1, oven = 7.2; box(c, I, -2, y0, 0, LN + 2, 3.4, 0.7, '#d8dde0'); for (let i = 0; i < LN + 2; i++) { const x = -2 + ((i + t * 21) % (LN + 2)); line(c, [I(x, y0, 0.7), I(x, y0 + 3.4, 0.7)], al('#8a969c', 0.6), 3); } const D: any[] = []; for (let n = 0; n < 5; n++) { const u = fr(t + n / 5 + ln * 0.1), x = -4.2 + u * (LN + 2); D.push([x, () => { if (x < -2.2 || x > LN - 4.2) { c.globalAlpha = clamp(x < 0 ? (x + 4.2) / 2 : (LN - 2.2 - x) / 2); } const br = ss(oven - 0.5, oven + 4.2, x + 1.4); box(c, I, x, y0 + 0.3, 0.7, 2.8, 2.8, 0.12, '#8a969c'); for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) ck(x + 0.4 + a * 0.67, y0 + 0.7 + b * 0.67, 0.84, 0.21, (a + b * 2 + n + ln) % 4, clamp(br + 0.08 * Math.sin(a * 3 + b * 5) * br)); c.globalAlpha = 1; }]); } D.sort((a, b) => a[0] - b[0]); D.filter((d) => d[0] < oven + 2).forEach((d) => d[1]());
    // ketuhar
    box(c, I, oven, y0 - 0.3, 2.1, 4.4, 4, 1.5, T1); box(c, I, oven, y0 - 0.3, 0.7, 4.4, 0.3, 1.4, T1); const g = 0.6 + 0.2 * wave(t, 6, ln * 0.4); poly(c, [I(oven + 4.4, y0, 0.7), I(oven + 4.4, y0 + 3.4, 0.7), I(oven + 4.4, y0 + 3.4, 2.1), I(oven + 4.4, y0, 2.1)], lin(c, I(oven + 4.4, y0, 2.1)[0], I(oven + 4.4, y0, 2.1)[1], I(oven + 4.4, y0 + 3.4, 0.7)[0], I(oven + 4.4, y0 + 3.4, 0.7)[1], mix('#5a1a0a', '#ff9a3a', g), '#ffd070')); box(c, I, oven, y0 + 3.4, 0.7, 4.4, 0.3, 1.4, T1); for (let i = 0; i < 3; i++) poly(c, [I(oven + 0.5 + i * 1.3, y0 + 3.7, 1.2), I(oven + 1.5 + i * 1.3, y0 + 3.7, 1.2), I(oven + 1.5 + i * 1.3, y0 + 3.7, 2.9), I(oven + 0.5 + i * 1.3, y0 + 3.7, 2.9)], mix('#a8401a', '#ffb84a', g), '#1f6a6a', 5); box(c, I, oven + 1.6, y0 + 1.2, 3.6, 0.9, 0.9, 1.4, '#26787a'); for (let i = 0; i < 4; i++) { const u = fr(t * 2 + i / 4 + ln * 0.2), p = I(oven + 2, y0 + 1.6, 5 + u * 2.6); circ(c, p[0] + 26 * Math.sin(u * 6 + i), p[1], 16 + u * 44, al('#ffffff', 0.6 * (1 - u) * ss(0, 0.1, u))); } D.filter((d) => d[0] >= oven + 2).forEach((d) => d[1]()); }
};
export const Z0525BatchBakery: React.FC = () => <Scene bg={BG} draw={DR} />;
