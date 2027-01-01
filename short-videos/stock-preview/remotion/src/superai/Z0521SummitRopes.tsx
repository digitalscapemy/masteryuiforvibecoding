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
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** laluan pendakian menaiki gunung pembelajaran; cahaya khemah ke khemah, awan bergerak. Teknik: kertas berlapis. */
const LYR = ['#dbe8f4', '#b4cde6', '#86aed4', '#5a8ac0', '#3a67a4', '#234a82', '#152f5c'];
const CP = [[250, 960], [520, 860], [420, 740], [690, 650], [590, 540], [840, 450], [770, 345], [960, 232]] as any[];
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#f8dcc0', [0.4, '#f8ecdc'], '#dbe8f4')); drop(c, 0.14, 26, 0, 0, '#a85a2a'); circ(c, 1480, 290, 120, '#f8a05a'); drop(c, 0.28, 24, 0, -4, '#0f2a50'); const r = mulberry32(8); for (let l = 0; l < 3; l++) { const p: any[] = [[-20, H + 20]]; for (let i = 0; i <= 13; i++) p.push([i * 155 - 40, 620 + l * 80 - (i % 2 ? 0 : 110 + r() * 120)]); p.push([W + 40, H + 20]); poly(c, p, LYR[l]); } const M = [[-60, H + 20], [120, 940], [330, 760], [440, 690], [560, 520], [700, 400], [800, 290], [900, 210], [960, 150], [1030, 230], [1100, 280], [1180, 420], [1320, 520], [1420, 650], [1620, 780], [1800, 930], [1980, H + 20]]; poly(c, M, LYR[3]); poly(c, [[960, 150], [1030, 230], [1100, 280], [1180, 420], [1320, 520], [1420, 650], [1620, 780], [1800, 930], [1980, H + 20], [1180, H + 20], [1060, 760], [1100, 560], [990, 420], [1020, 290]], LYR[4]); poly(c, [[960, 150], [1030, 230], [1100, 280], [1130, 335], [1080, 320], [1040, 380], [990, 320], [940, 370], [900, 300], [850, 340], [800, 290], [900, 210]], '#ffffff'); poly(c, [[960, 150], [1030, 230], [1100, 280], [1130, 335], [1080, 320], [1040, 380], [1000, 326], [1010, 260]], '#dbe8f4'); undrop(c); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .55);
  const cld = (y: number, k: number, s: number, h: string, n: number) => { for (let i = 0; i < n; i++) { const x = fr(t * k + i / n) * (W + 700) - 350; drop(c, 0.2, 20, 0, 10, '#0f2a50'); path(c, `M${x - 260 * s} ${y + 50 * s} Q${x - 260 * s} ${y - 10 * s} ${x - 170 * s} ${y - 10 * s} Q${x - 130 * s} ${y - 80 * s} ${x - 20 * s} ${y - 60 * s} Q${x + 70 * s} ${y - 110 * s} ${x + 130 * s} ${y - 20 * s} Q${x + 260 * s} ${y - 20 * s} ${x + 250 * s} ${y + 50 * s}Z`, h); undrop(c); } }; cld(470, 1, 0.5, '#f4f8fc', 3);
  const seg = CP.length - 1, q = clamp(fr(t) / 0.84) * seg, k = Math.min(seg - 1, Math.floor(q)), fd = 1 - ss(0.92, 0.99, fr(t)); c.setLineDash([16, 12]); line(c, CP, al('#ffffff', 0.4), 5); c.setLineDash([]); const P0 = [...CP.slice(0, k + 1), [lerp(CP[k][0], CP[k + 1][0], q - k), lerp(CP[k][1], CP[k + 1][1], q - k)]]; line(c, P0, al('#f8a05a', fd), 9); line(c, P0, al('#fff0d8', fd), 3);
  CP.slice(0, -1).forEach(([x, y]: any, i: number) => { const on = ss(i - 0.05, i + 0.15, q) * fd, s = 1.1 - i * 0.07; drop(c, 0.35, 10, 2, 6, '#0f2a50'); poly(c, [[x - 46 * s, y + 20], [x, y - 44 * s], [x + 46 * s, y + 20]], mix('#8fb0d4', '#f8a05a', on)); undrop(c); poly(c, [[x, y - 44 * s], [x + 46 * s, y + 20], [x + 8 * s, y + 20]], mix('#6a90bc', '#d8702f', on)); poly(c, [[x - 12 * s, y + 20], [x - 2, y - 14 * s], [x + 8 * s, y + 20]], mix('#4a6f9e', '#fff0b8', on)); if (on > 0.05) glow(c, x, y, 90, '#ffd88a', 0.6 * on * (0.85 + 0.15 * wave(t, 9, i / 7))); }); const e = P0[P0.length - 1]; if (q < seg) { glow(c, e[0], e[1] - 8, 70, '#fff6d8', fd); circ(c, e[0], e[1] - 8, 11, al('#ffffff', fd)); }
  const top = ss(seg - 0.1, seg, q) * fd; line(c, [[960, 150], [960, 150 - 96]], '#152f5c', 7); poly(c, [[960, 54], [960 + 92 * (0.2 + 0.8 * top), 76 + 6 * wave(t, 6)], [960, 102]], mix('#86aed4', '#f0703a', top)); for (let i = 0; i < 12; i++) { const a = -Math.PI * (i / 11), g = top * (0.6 + 0.4 * wave(t, 4, i / 12)); line(c, [[960 + Math.cos(a) * 130, 130 + Math.sin(a) * 130], [960 + Math.cos(a) * (130 + 50 * g), 130 + Math.sin(a) * (130 + 50 * g)]], al('#f8a05a', g), 6); } cld(730, -1, 0.72, '#ffffff', 3); cld(1000, 1, 1.15, '#ffffff', 4);
};
export const Z0521SummitRopes: React.FC = () => <Scene bg={BG} draw={DR} />;
