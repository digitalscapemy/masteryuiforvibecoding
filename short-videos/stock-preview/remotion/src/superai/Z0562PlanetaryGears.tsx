import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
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
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const gear = (x: number, y: number, n: number, R: number, d: number, a = 0) => Array.from({length: n * 4}, (_, i) => { const u = a + ((Math.floor(i / 4) + [0, 0.2, 0.5, 0.7][i % 4]) * TAU) / n, r = i % 4 === 1 || i % 4 === 2 ? R : R - d; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** gear pelbagai bahan berputar bersama; set gear planet berputar. Teknik: fotorealistik gradient. */
const mt = (c: any, r: number, a: string, b: string, d: string) => { const g = c.createConicGradient(0.6, 0, 0); for (let i = 0; i <= 8; i++) g.addColorStop(i / 8, [b, a, d, a, b, a, d, a, b][i]); void r; return g; };
const GR_ = (c: any, n: number, R: number, d: number, a: string, b: string, dk: string, hole: number, spokes: number, rot: number, x: number, y: number) => { const P = gear(0, 0, n, R, d); at(c, x + 9, y + 15, rot, 1, () => poly(c, P, 'rgba(4,8,20,0.5)')); at(c, x, y, rot, 1, () => poly(c, P, dk)); c.save(); c.translate(x - 2, y - 4); c.beginPath(); const cs = Math.cos(rot), sn = Math.sin(rot); P.forEach((p: any, i: number) => { const X = p[0] * cs - p[1] * sn, Y = p[0] * sn + p[1] * cs; i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.closePath(); c.fillStyle = mt(c, R, a, b, dk); c.fill(); c.lineWidth = 2.5; c.strokeStyle = al(b, 0.9); c.stroke(); circ(c, 0, 0, R - d * 1.9, null, al(dk, 0.7), 5); circ(c, 0, 0, R - d * 1.9 - 5, null, al(b, 0.6), 2.5); for (let i = 0; i < spokes; i++) { const q = rot + (i / spokes) * TAU, m = (R - d * 2 + hole) / 2, rr_ = (R - d * 2 - hole) * 0.33; circ(c, Math.cos(q) * m, Math.sin(q) * m, rr_, rad(c, Math.cos(q) * m + 4, Math.sin(q) * m + 6, rr_ * 1.2, mix(dk, '#04060c', 0.55), mix(dk, '#04060c', 0.8))); circ(c, Math.cos(q) * m, Math.sin(q) * m, rr_, null, al(b, 0.5), 3); } circ(c, 0, 0, hole, lin(c, -hole, -hole, hole, hole, b, a, dk)); circ(c, 0, 0, hole * 0.55, '#1a2030', al(b, 0.7), 4); circ(c, -hole * 0.14, -hole * 0.16, hole * 0.34, rad(c, -hole * 0.25, -hole * 0.3, hole * 0.5, '#e8eef8', '#5a6880')); c.restore(); };
const BG = (c: any) => { fill(c, rad(c, 1230, 480, 1300, '#3f6aa0', [0.5, '#1d3a66'], '#0a1730')); };
const DR = (c: any, t: number) => {
  // gelang 72 gigi pegun, matahari 24, planet 24: carrier 1/4 kelajuan matahari
  const X = 1230, Y = 540, M = 6.1, Rr = 72 * M, Rs = 24 * M, Rp = 24 * M, D = 11, ca = (TAU / 4) * t * 2, sn = ca * 4; circ(c, X + 14, Y + 26, Rr + 74, 'rgba(2,6,18,0.5)'); c.save(); c.translate(X, Y); circ(c, 0, 0, Rr + 68, mt(c, 1, '#8a9ab4', '#eef4ff', '#4a5a78')); circ(c, 0, 0, Rr + 60, null, al('#ffffff', 0.4), 3); circ(c, 0, 0, Rr + 30, mt(c, 1, '#5f7090', '#b8c8e0', '#34445f')); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; circ(c, Math.cos(a) * (Rr + 49), Math.sin(a) * (Rr + 49), 11, rad(c, Math.cos(a) * (Rr + 49) - 3, Math.sin(a) * (Rr + 49) - 4, 13, '#f8fbff', '#3a4a66')); } const ring: any[] = []; for (let i = 0; i < 72; i++) for (const [o, r] of [[-0.29, Rr + D], [-0.16, Rr - D], [0.16, Rr - D], [0.29, Rr + D]] as any[]) { const a = ((i + o) / 72) * TAU; ring.push([Math.cos(a) * r, Math.sin(a) * r]); } poly(c, ring, rad(c, 0, 0, Rr + 20, '#22406a', [0.7, '#16294a'], '#0c1830'), '#c8d8f0', 3); c.restore();
  const arm = Array.from({length: 4}, (_, i) => ca + (i / 4) * TAU); arm.forEach((a) => line(c, [[X + 6, Y + 12], [X + 6 + Math.cos(a) * (Rs + Rp), Y + 12 + Math.sin(a) * (Rs + Rp)]], 'rgba(2,6,18,0.45)', 64)); arm.forEach((a) => line(c, [[X, Y], [X + Math.cos(a) * (Rs + Rp), Y + Math.sin(a) * (Rs + Rp)]], '#2f5a96', 60)); arm.forEach((a) => line(c, [[X, Y], [X + Math.cos(a) * (Rs + Rp), Y + Math.sin(a) * (Rs + Rp)]], '#4a80c8', 46));
  const KS = [['#c8963a', '#ffe8a8', '#7a5214'], ['#b8683a', '#ffc8a0', '#6a3014'], ['#c8963a', '#ffe8a8', '#7a5214'], ['#b8683a', '#ffc8a0', '#6a3014']]; arm.forEach((a, i) => { const pr = -ca * 2 + 0 + Math.PI / 24; GR_(c, 24, Rp, D, KS[i][0], KS[i][1], KS[i][2], 40, 6, pr, X + Math.cos(a) * (Rs + Rp), Y + Math.sin(a) * (Rs + Rp)); }); GR_(c, 24, Rs, D, '#9aa8c0', '#ffffff', '#4a586e', 46, 6, sn, X, Y); for (let i = 0; i < 4; i++) { const a = arm[i]; glow(c, X + Math.cos(a) * Rs, Y + Math.sin(a) * Rs, 46, '#fff0c0', 0.35 + 0.2 * wave(t, 8, i / 4)); } c.fillStyle = lin(c, X - 400, Y - 400, X + 100, Y + 200, al('#ffffff', 0.13), al('#ffffff', 0)); c.beginPath(); c.arc(X, Y, Rr + 68, 0, TAU); c.fill();
};
export const Z0562PlanetaryGears: React.FC = () => <Scene bg={BG} draw={DR} />;
