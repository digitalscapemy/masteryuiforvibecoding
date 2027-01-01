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
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const ball = (c: any, x: number, y: number, r: number, h: string, hi = 0.6) => circ(c, x, y, r, (() => { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, mix(h, '#ffffff', hi)); g.addColorStop(0.45, h); g.addColorStop(1, mix(h, '#08061a', 0.5)); return g; })());
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** almari laci katalog kayu; laci terbuka bergilir, cahaya keluar. Teknik: fotorealistik gradient. */
const X0 = 300, Y0 = 90, CW = 220, CH = 150;
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#2a1a12', '#120a08')); rr(c, X0 - 60, Y0 - 60, CW * 6 + 120, CH * 6 + 100, 14, lin(c, 0, 0, W, H, '#7a4a28', '#4a2814', '#2f180c')); for (let i = 0; i < 170; i++) { const r = mulberry32(i + 3), y = Y0 - 55 + r() * 990; c.beginPath(); c.moveTo(X0 - 58, y); c.bezierCurveTo(X0 + 300, y + 12 * r(), X0 + 900, y - 12 * r(), X0 + CW * 6 + 58, y + 6 * r()); paint(c, null, al(r() > 0.5 ? '#1e0e06' : '#b57a46', 0.14), 1 + r() * 2); } };
const DR = (c: any, t: number) => {
  const L: any[] = []; for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const ph = (i * 0.9 + j * 1.7) / 14 + ((i * 5 + j * 3) % 4) * 0.25, o = pulse(t, fr(ph), 0.075); L.push([i, j, o]); }
  L.sort((a, b) => a[2] - b[2]).forEach(([i, j, o]) => {
    const x = X0 + i * CW, y = Y0 + j * CH; rr(c, x + 8, y + 8, CW - 16, CH - 16, 5, '#140905'); const k = 1 + o * 0.3, w = (CW - 20) * k, h = (CH - 20) * k, cx = x + CW / 2, cy = y + CH / 2 + o * 34;
    if (o > 0.02) { glow(c, cx, cy - h * 0.5, 210 * o + 30, '#ffc25e', 0.75 * o); const bx = x + 10, by = y + 10, bw = CW - 20; poly(c, [[bx, by], [bx + bw, by], [cx + w / 2, cy - h / 2], [cx - w / 2, cy - h / 2]], lin(c, 0, by, 0, cy - h / 2, '#4a2a12', '#ffd58a')); for (let q = 0; q < 9; q++) { const u = q / 9, e = lerp(bx + 14, cx - w / 2 + 14, u), f = lerp(bx + bw - 14, cx + w / 2 - 14, u), yy = lerp(by, cy - h / 2, u) - 14 * o; rr(c, e, yy, f - e, 26 * o, 3, q % 3 === 1 ? '#f6dca6' : '#fff6e0', al('#8a5a2a', 0.5), 1); } }
    c.fillStyle = al('#000000', 0.35); c.fillRect(cx - w / 2 + 6 * o * 3, cy - h / 2 + 14 * o + 3, w, h);
    rr(c, cx - w / 2, cy - h / 2, w, h, 6, lin(c, 0, cy - h / 2, 0, cy + h / 2, mix('#a5683a', '#ffc98a', o * 0.5), '#7c4722', '#5a3016'), '#2a1408', 2); const r = mulberry32(i * 7 + j); for (let q = 0; q < 6; q++) { const yy = cy - h / 2 + 10 + r() * (h - 20); line(c, [[cx - w / 2 + 8, yy], [cx + w / 2 - 8, yy + r() * 6 - 3]], al('#3a1c0a', 0.25), 2); }
    rr(c, cx - 46 * k, cy - 36 * k, 92 * k, 36 * k, 4, lin(c, 0, cy - 36, 0, cy, '#f0cf7e', '#8a6220')); rr(c, cx - 39 * k, cy - 30 * k, 78 * k, 24 * k, 2, '#fbf0d6'); rr(c, cx - 28 * k, cy - 20 * k, (30 + r() * 26) * k, 5 * k, 2, '#7b5a3a');
    ball(c, cx, cy + 30 * k, 13 * k, '#d6a640', 0.8);
  });
};
export const Z0408CardCatalog: React.FC = () => <Scene bg={BG} draw={DR} />;
