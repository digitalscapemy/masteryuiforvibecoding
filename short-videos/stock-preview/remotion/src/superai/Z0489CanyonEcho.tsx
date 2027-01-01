import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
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
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** gelang bunyi memantul di ngarai berlapis; lapisan kertas bergema warna. Teknik: papercut. */
const CL_ = ['#f8c08a', '#f09a5a', '#e06a48', '#b8405a', '#7a2f6a', '#43205a'];
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#fbe2b8', '#f8c08a')); };
const DR = (c: any, t: number) => {
  drop(c, 0.25, 26, 0, 0, '#8a3a2a'); circ(c, 960, 330, 92, '#fff4d8'); undrop(c); const sx = 960, sy = 560; for (let l = 0; l < 6; l++) { const op = 560 - l * 0 - l * 74, g = pulse(t * 2, fr(l / 6 + 0.05), 0.11), wob = 10 * wave(t, 2, l / 6);
    if (l < 5) for (let q = 0; q < 2; q++) { const u = fr(t * 2 + q / 2 - l * 0.02); const R = 50 + u * 780; if (q * 2 + l < 9) { const k = mix('#ffffff', CL_[l], 0.25); c.beginPath(); c.arc(sx, sy, R + l * 12, 0, TAU); paint(c, null, al(k, 0.28 * (1 - u)), 16 * (1 - u * 0.5)); } }
    const r0 = mulberry32(l * 7 + 2); for (const s of [-1, 1]) { const p: any[] = [[sx + s * 1100, -60]]; for (let i = 0; i <= 11; i++) { const y = -40 + i * 106, d = 640 - l * 96 + (i % 2 ? 44 : -18) + (r0() - 0.5) * 70 + 120 * Math.cos((i / 11) * Math.PI) * 0.6 + wob * s * 0; p.push([sx + s * Math.max(170 + l * 84, 225 + l * 100 + (i % 2 ? 46 : -20) + (r0() - 0.5) * 60 + 110 * Math.cos((i / 11) * Math.PI)), y]); } p.push([sx + s * 1100, H + 60]); p.reverse(); drop(c, 0.4, 24, -s * 6, 8, '#3a0f2a'); poly(c, p, mix(CL_[l], '#fff0d0', g * 0.45)); undrop(c); for (let k = 1; k < 3; k++) line(c, p.slice(1, -1).map((m) => [m[0] + s * k * 26, m[1]]), al('#fff0d0', 0.14 + g * 0.3), 4); } }
  // dasar sungai dan loceng penghantar
  drop(c, 0.35, 20, 0, -6, '#2a0f2a'); path(c, `M0 1010 Q480 930 960 960 Q1440 930 ${W} 1010 L${W} ${H} L0 ${H}Z`, '#2a1440'); undrop(c); path(c, `M700 ${H} Q900 1000 950 966 L970 966 Q1020 1000 1220 ${H}Z`, '#5ab8c0'); for (let i = 0; i < 6; i++) { const u = fr(t * 2 + i / 6); ell(c, 960, 970 + u * u * 110, 12 + u * 200, 3 + u * 5, 0, al('#c8f0f0', 0.7 * Math.sin(u * Math.PI))); }
  const a = 0.35 * wave(t, 4); drop(c, 0.35, 14, 4, 8, '#3a0f2a'); rr(c, sx - 130, 400, 260, 22, 6, '#5a2a3a'); rr(c, sx - 130, 400, 20, 420, 6, '#5a2a3a'); rr(c, sx + 110, 400, 20, 420, 6, '#5a2a3a'); rr(c, sx - 170, 812, 340, 30, 8, '#43205a'); at(c, sx, 418, a, 1, () => { path(c, 'M-22 0 L22 0 Q26 90 66 150 L84 190 L-84 190 L-66 150 Q-26 90 -22 0Z', '#f2b83a'); path(c, 'M2 6 L22 0 Q26 90 66 150 L84 190 L6 190Z', '#d0902a'); rr(c, -90, 180, 180, 20, 8, '#f8d070'); }); undrop(c); const b = 0.35 * wave(t, 4, -0.08); circ(c, sx + Math.sin(-b) * 210, 418 + Math.cos(b) * 212, 17, '#8a4a1a');
};
export const Z0489CanyonEcho: React.FC = () => <Scene bg={BG} draw={DR} />;
