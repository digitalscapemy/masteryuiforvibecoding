import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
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
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** arnab mekanikal mengejar lobak ganjaran; arnab melompat, lobak berayun. Teknik: origami. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#d4f0e2', '#a8dcc4')); drop(c, 0.16, 22, 0, 6, '#1a5a44'); poly(c, ngon(1540, 230, 10, 96), '#fff6dc'); for (const [x, y, s] of [[340, 200, 1], [900, 140, 0.7], [1240, 300, 0.6]]) at(c, x, y, 0, s, () => { poly(c, [[-130, 30], [-70, -30], [-10, 0], [40, -50], [110, -10], [150, 30]], '#ffffff'); poly(c, [[-10, 0], [40, -50], [50, 30]], '#e4f4ec'); }); for (let l = 0; l < 2; l++) { const r = mulberry32(l + 5); for (let i = 0; i < 9; i++) { const x = i * 250 - 80 + l * 90, h = 170 + r() * 150 - l * 50, y = 760 + l * 50; poly(c, [[x - 200, y + 60], [x, y - h], [x + 30, y + 60]], ['#8fd0b4', '#6fbc9c'][l]); poly(c, [[x, y - h], [x + 200, y + 60], [x + 30, y + 60]], ['#7cc0a4', '#5ba88a'][l]); } } undrop(c); };
const DR = (c: any, t: number) => {
  const P = 480, o = t * P * 6; drop(c, 0.22, 16, 0, -6, '#1a5a44'); for (let l = 0; l < 2; l++) { const p: any[] = [[-300, H + 20]], q = P / 2; const off = (o * (1 + l * 0.0)) % P; for (let i = -2; i < 11; i++) p.push([i * q - off, 850 + l * 90 + ((((i % 2) + 2) % 2) ? 26 : -10)]); p.push([W + 400, H + 20]); poly(c, p, ['#4a9a78', '#35805f'][l]); } undrop(c); for (let i = -1; i < 6; i++) { const x = i * P - (o % P) + 180; poly(c, [[x, 880], [x + 24, 820], [x + 34, 880]], '#8fd0a0'); poly(c, [[x + 24, 880], [x + 58, 806], [x + 60, 880]], '#6fbc86'); }
  const q = fr(t * 6), u = q, hop = Math.sin(u * Math.PI), X = 820, Y = 760 - hop * 170, a = -0.26 * Math.sin(TAU * u), leg = Math.cos(TAU * u), bk_ = Math.max(0, Math.sin(TAU * u)); sh(c, X, 886, 200 - hop * 60, 26, 0.35 - hop * 0.15, '#0f3a2a'); const T = (p: any[], k: string) => poly(c, p, k, al('#ffffff', 0.35), 1.5);
  at(c, X, Y, a, 1, () => { drop(c, 0.28, 14, 6, 12, '#0f3a2a'); // ekor, belakang, badan
    poly(c, [[-200, -20], [-246, -56], [-256, -6], [-214, 20]], '#ffffff'); undrop(c); const bl = [-130 - 76 * (1 - leg) * 0.5, 70 + 20 * leg]; for (const s of [0, 1]) { T([[-150 + s * 26, 10], [-70 + s * 26, 50], [bl[0] + s * 26, bl[1] + 20]], s ? '#f4f0e8' : '#c8d4cc'); T([[bl[0] + s * 26, bl[1] + 20], [bl[0] + 40 + s * 26 - 80 * bk_, bl[1] + 44], [bl[0] + 20 + s * 26, bl[1] - 6]], s ? '#dce4de' : '#b4c2b8'); } T([[-210, -10], [-150, -90], [-60, -60], [-90, 60], [-170, 50]], '#e4eae4'); T([[-150, -90], [-20, -110], [-60, -60]], '#ffffff'); T([[-20, -110], [90, -60], [-60, -60]], '#f8f8f4'); T([[-60, -60], [90, -60], [70, 40], [-90, 60]], '#eef2ee'); T([[-90, 60], [70, 40], [-20, 76]], '#ccd8d0'); const fl = [110 + 40 * Math.max(0, leg) + 30, 96 - 50 * hop]; for (const s of [0, 1]) T([[50 + s * 22, 20], [90 + s * 22, 0], [fl[0] + s * 22, fl[1]]], s ? '#f4f0e8' : '#c8d4cc');
    at(c, 100, -86, 0.08 * wave(t, 6), 1, () => { const er = -0.5 - 0.5 * hop; for (const s of [0, 1]) at(c, -6 + s * 22, -56, er * 0.5 - 0.2 + s * 0.16, 1, () => { T([[-16, 0], [-22, -120], [8, -160], [22, -6]], s ? '#ffffff' : '#d4ded6'); T([[-4, -14], [-6, -110], [8, -140], [12, -14]], '#f8b8a8'); }); T([[-50, -20], [0, -64], [60, -40], [30, 30], [-30, 34]], '#f8f8f4'); T([[60, -40], [110, 0], [30, 30]], '#ffffff'); T([[-50, -20], [0, -64], [-6, 4], [-30, 34]], '#e0e8e2'); poly(c, [[104, -8], [118, 0], [104, 10]], '#f08a7a'); poly(c, ngon(44, -18, 6, 10), '#1f4a3a'); circ(c, 47, -21, 3, '#ffffff'); }); rr(c, -60, -102, 70, 22, 5, '#f08a3a'); for (let i = 0; i < 3; i++) circ(c, -44 + i * 20, -91, 5, '#fff6dc'); });
  // joran dengan lobak
  const rx = X - 20, ry = Y - 110; smooth(c, [[rx, ry], [rx + 160, ry - 210], [rx + 360, ry - 250], [rx + 480, ry - 190]], null, '#8a5a34', 11, false); const sw = 0.4 * wave(t, 6, 0.3), cx = rx + 480 + Math.sin(sw) * 150, cy = ry - 190 + Math.cos(sw) * 150; line(c, [[rx + 480, ry - 190], [cx, cy - 20]], '#ffffff', 4); at(c, cx, cy, sw * -1 + 0.3, 1.15, () => { drop(c, 0.25, 12, 5, 10, '#0f3a2a'); poly(c, [[-34, -20], [34, -20], [0, 110]], '#f08a3a'); undrop(c); T([[-34, -20], [0, -20], [0, 110]], '#f8a050'); T([[0, -20], [34, -20], [0, 110]], '#e0702a'); for (const [a2, k] of [[-0.5, '#3f9a5a'], [0, '#5fc07a'], [0.5, '#35805f']] as any[]) at(c, 0, -20, a2, 1, () => T([[-10, 0], [0, -66], [12, 0]], k)); });
};
export const Z0518CarrotRabbit: React.FC = () => <Scene bg={BG} draw={DR} />;
