import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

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
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const hills = (c: any, y: number, amp: number, n: number, ph: number, f: any, seed = 1, base = H) => { const r = mulberry32(seed), a = r() * 6, b = r() * 6; c.beginPath(); c.moveTo(0, base); for (let x = 0; x <= W; x += 12) c.lineTo(x, y + amp * (Math.sin((x / W) * TAU * n + a + ph) * 0.6 + Math.sin((x / W) * TAU * (n * 2 + 1) + b + ph * 2) * 0.4)); c.lineTo(W, base); c.closePath(); paint(c, f); };
const gear = (x: number, y: number, n: number, R: number, d: number, a = 0) => Array.from({length: n * 4}, (_, i) => { const u = a + ((Math.floor(i / 4) + [0, 0.2, 0.5, 0.7][i % 4]) * TAU) / n, r = i % 4 === 1 || i % 4 === 2 ? R : R - d; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** menara semafor menghantar isyarat lengan; lengan berayun berantai, wap. Teknik: steampunk. */
const BR = '#c8964a', DKB = '#4a2f14', GR = '#2f5a48', MR = '#8a2f3a';
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#8a5a4a', [0.4, '#d8a070'], '#f4d8a0')); circ(c, 1360, 420, 130, '#fff0c8'); for (let i = 0; i < 26; i++) { const r = mulberry32(i + 2); ell(c, r() * W, 60 + r() * 460, 190 + r() * 240, 22 + r() * 40, 0, al(r() > 0.5 ? '#f8e0b8' : '#7a4a44', 0.15)); } hills(c, 700, 80, 1.5, 1, '#a8785a', 4); hills(c, 790, 90, 1, 2, '#7a5444', 9); hills(c, 900, 60, 1.5, 4, '#4a3430', 12); };
const TW = [[250, 860, 0.8], [620, 800, 0.95], [1010, 850, 1.15], [1400, 770, 0.92], [1740, 820, 0.78]] as any[];
const POSE = [[-1.1, 0.5], [0.3, 1.2], [-0.5, -1.3], [1.3, -0.3], [0, 0.9], [-1.3, 1.3]];
const DR = (c: any, t: number) => {
  for (let i = 0; i < 4; i++) { const a = TW[i], b = TW[i + 1], u = fr(t * 6 - i * 0.28), f = ss(0.55, 1, u); if (f > 0 && f < 1) { const x = lerp(a[0], b[0], f), y = lerp(a[1] - 520 * a[2], b[1] - 520 * b[2], f); glow(c, x, y, 70, '#fff0b0', Math.sin(f * Math.PI)); } c.setLineDash([5, 16]); line(c, [[a[0], a[1] - 520 * a[2]], [b[0], b[1] - 520 * b[2]]], al('#fff0c8', 0.35), 4); c.setLineDash([]); }
  TW.forEach(([x, y, s], i) => at(c, x, y, 0, s, () => { const q = t * 6 - i * 0.28, k = ((Math.floor(q) % 6) + 6) % 6, u = fr(q), e = ss(0, 0.34, u) + 0.06 * Math.sin(clamp(u / 0.34) * Math.PI) * (u < 0.34 ? 1 : 0) + 0.05 * Math.exp(-(u - 0.34) * 14) * Math.sin((u - 0.34) * 60) * (u > 0.34 ? 1 : 0), A = POSE[(k + 5) % 6], B = POSE[k], a1 = lerp(A[0], B[0], e), a2 = lerp(A[1], B[1], e); sh(c, 0, 24, 180, 30, 0.45, '#1a0c08'); poly(c, [[-110, 30], [110, 30], [78, -190], [-78, -190]], lin(c, -110, 0, 110, 0, '#6a4a34', [0.35, '#b88a5a'], '#4a3020')); for (let m = 0; m < 6; m++) for (let n = 0; n < 4; n++) { const w = 196 - m * 9.6, bw = w / 4, x0 = -w / 2; rr(c, x0 + n * bw + 3, -4 - m * 32, bw - 6, 25, 3, null, al(DKB, 0.4), 3); } rr(c, -96, -214, 192, 28, 6, BR, DKB, 4); rr(c, -70, -330, 140, 118, 10, lin(c, -70, 0, 70, 0, '#1f4236', '#4f8a70', '#1a362c'), DKB, 4); for (const X of [-36, 36]) { circ(c, X, -272, 25, mix('#5a3a14', '#ffe08a', 0.4 + 0.6 * ss(0, 0.2, u) * ss(1, 0.6, u)), BR, 7); } poly(c, [[-92, -330], [92, -330], [46, -374], [-46, -374]], MR, DKB, 4); rr(c, -11, -560, 22, 190, 4, lin(c, -11, 0, 11, 0, '#8a6220', '#f0cf8a', '#6a4812')); // gear
    at(c, 62, -410, TAU * t * 3 * (i % 2 ? -1 : 1), 1, () => { poly(c, gear(0, 0, 10, 36, 10), BR, DKB, 3); circ(c, 0, 0, 11, DKB); }); at(c, 16, -446, -TAU * t * 5 * (i % 2 ? -1 : 1) + 0.3, 1, () => { poly(c, gear(0, 0, 6, 22, 8), '#e0b870', DKB, 3); circ(c, 0, 0, 6, DKB); }); for (const [an, sd, yy] of [[a1, -1, -540], [a2, 1, -540]] as any[]) at(c, 0, yy, 0, [sd, 1], () => at(c, 0, 0, an, 1, () => { rr(c, 8, -19, 190, 38, 6, MR, DKB, 5); rr(c, 74, -19, 42, 38, 0, '#f4e6c8', DKB, 3); circ(c, 198, 0, 25, '#f4e6c8', DKB, 5); circ(c, 198, 0, 13, '#ffcf5a'); })); circ(c, 0, -540, 23, BR, DKB, 5); circ(c, 0, -540, 9, DKB); rr(c, -60, -400, 22, 34, 3, '#6a4a34', DKB, 3); for (let m = 0; m < 4; m++) { const v = fr(t * 4 + m / 4 + i * 0.2); circ(c, -50 - v * 44, -410 - v * 120, 9 + v * 30, al('#fff6e6', 0.6 * (1 - v))); } })); hills(c, 1010, 34, 2, 5, '#2a1c1e', 15);
};
export const Z0555SignalTowers: React.FC = () => <Scene bg={BG} draw={DR} />;
