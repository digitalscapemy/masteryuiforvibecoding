import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** cengkerang nautilus, setiap bilik menyimpan buku dan skrol; cahaya bergerak dari bilik ke bilik. Teknik: keratan rentas. */
const B = 0.176, R = (a: number) => 19.5 * Math.exp(B * a), TH = TAU * 2.92, CH = 24, OFF = -1.25;
const PT = (a: number, k = 1) => { const r = R(a) * k; return [1180 + Math.cos(-a + OFF) * r, 560 + Math.sin(-a + OFF) * r]; };
const spi = (k: number) => { const p: any[] = []; for (let a = 0; a <= TH; a += 0.06) p.push(PT(a, k)); return p; };
const wall = (i: number) => TH - TAU * 1.72 + (i / CH) * TAU * 1.5;
const BG = (c: any) => { fill(c, rad(c, 1150, 520, 1300, '#fbf5ea', '#e9dcc6')); grain(c, 6000, '#8a7350', 0.16, 2); for (let i = 1; i < 6; i++) circ(c, 1180, 560, i * 150, null, al('#b59a70', 0.16), 1.5); sh(c, 1190, 1010, 520, 46, 0.25, '#6a4a2a'); };
const DR = (c: any, t: number) => {
  const inr = Math.exp(-B * TAU), S = spi(1); poly(c, S.map((p) => [p[0] + 10, p[1] + 14]), al('#8a5a3a', 0.2)); poly(c, S, '#f6e6cf');
  for (let i = 0; i < CH; i++) { const a0 = wall(i), a1 = wall(i + 1), g = pulse(t * 2, i / CH, 0.16), poly2: any[] = []; for (let k = 0; k <= 8; k++) poly2.push(PT(lerp(a0, a1, k / 8), 0.965)); for (let k = 8; k >= 0; k--) poly2.push(PT(lerp(a0, a1, k / 8), inr * 1.04)); poly(c, poly2, mix(i % 2 ? '#1f8a86' : '#2a9c95', '#ffe7a6', g * 0.85));
    const am = (a0 + a1) / 2, o = PT(am, 0.945), s = R(am) / 430, rot = -am + OFF - Math.PI / 2, kd = i % 4; if (g > 0.1) glow(c, PT(am, 0.78)[0], PT(am, 0.78)[1], 190 * s, '#fff0b4', g * 0.9);
    at(c, o[0], o[1], rot + Math.PI, s, () => { const cs = ['#f07a5f', '#fbf5ea', '#f2b84a', '#14545a', '#c94f4f'], r = mulberry32(i + 2); c.rotate(Math.PI); if (kd < 2) { let x = -62; for (let q = 0; q < 7; q++) { const w = 14 + r() * 9, h = 58 + r() * 44; rr(c, x, -h, w - 2, h, 2, cs[(r() * 5) | 0]); x += w; } } else if (kd === 2) { for (let q = 0; q < 6; q++) { const rw = q < 3 ? 0 : q < 5 ? 1 : 2, x = (q < 3 ? -36 + q * 36 : q < 5 ? -18 + (q - 3) * 36 : 0); circ(c, x, -18 - rw * 31, 18, '#fbf5ea', '#f07a5f', 4); circ(c, x, -18 - rw * 31, 6, '#f07a5f'); } } else { for (let q = 0; q < 4; q++) rr(c, -46 + (q % 2) * 8, -22 - q * 23, 88 - (q % 2) * 6, 20, 3, cs[(q + i) % 5]); circ(c, 0, -112, 16, '#f2b84a'); } });
  }
  for (let i = 0; i <= CH; i++) { const a = wall(i), p = [0, 0.33, 0.66, 1].map((u) => { const q = PT(a + 0.16 * Math.sin(u * Math.PI), lerp(inr, 1, u)); return q; }); smooth(c, p, null, '#fff6e6', Math.max(3, R(a) * 0.022), false); }
  line(c, S, '#e0896a', 13); line(c, S, '#fff6e6', 5); const M: any[] = []; for (let a = TH - 0.0; a >= TH - 1.05; a -= 0.05) M.push(PT(a, 1)); const op = [...M.slice().reverse(), ...M.map((_, i) => PT(TH - i * 0.05, inr))]; poly(c, op, lin(c, 1180, 300, 1650, 700, '#f7c9a8', '#e0896a')); line(c, M, '#fff6e6', 8);
  for (let i = 0; i < 20; i++) { const u = fr(t + i / 20), a = lerp(TH - 0.1, TH - TAU * 1.7, u), p = PT(a, lerp(inr, 1, 0.5 + 0.2 * Math.sin(i * 2 + u * 20))); circ(c, p[0], p[1], 6 * Math.sin(u * Math.PI) * (R(a) / 400 + 0.3), '#fff6cf'); }
};
export const Z0436ArchiveNautilus: React.FC = () => <Scene bg={BG} draw={DR} />;
