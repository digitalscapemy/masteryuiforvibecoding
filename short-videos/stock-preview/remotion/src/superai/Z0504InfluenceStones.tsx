import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** batu hitam putih menyebar pengaruh di grid; batu muncul berselang, wilayah berubah. Teknik: fotorealistik gradient. */
const S = 88, OX = 250, OY = 100, N = 11;
const SEQ = [[3, 3, 0], [7, 3, 1], [3, 7, 1], [7, 7, 0], [5, 5, 0], [6, 2, 1], [2, 5, 0], [8, 5, 1], [5, 8, 0], [4, 2, 0], [8, 8, 1], [2, 8, 1], [9, 6, 1], [1, 3, 0], [6, 6, 0], [5, 9, 1]] as any[];
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, 0, '#5a4636', '#3a2c22')); drop(c, 0.6, 40, 14, 24); rr(c, OX - 80, OY - 60, S * (N - 1) + 160, S * (N - 1) + 120, 8, lin(c, 0, 0, W, 300, '#e8bf72', [0.5, '#f0cb82'], '#d8a85a')); undrop(c); for (let i = 0; i < 90; i++) { const r = mulberry32(i); const y = OY - 56 + r() * 990; c.beginPath(); c.moveTo(OX - 78, y); c.bezierCurveTo(OX + 300, y + 14 * r(), OX + 600, y - 14 * r(), OX + 958, y + 6); paint(c, null, al(r() > 0.5 ? '#a8702a' : '#fff0c0', 0.13), 1 + r() * 2.5); } for (let i = 0; i < N; i++) { line(c, [[OX + i * S, OY], [OX + i * S, OY + (N - 1) * S]], '#4a3418', 2.4); line(c, [[OX, OY + i * S], [OX + (N - 1) * S, OY + i * S]], '#4a3418', 2.4); } for (const a of [2, 5, 8]) for (const b of [2, 5, 8]) circ(c, OX + a * S, OY + b * S, 7, '#4a3418'); for (const [x, k] of [[1560, 0], [1560, 1]] as any[]) { const y = k ? 760 : 320; sh(c, x + 20, y + 40, 220, 150, 0.5); circ(c, x, y, 170, lin(c, x - 170, y - 170, x + 170, y + 170, '#a8703a', '#5a3418')); circ(c, x, y, 140, '#3a200e'); const r = mulberry32(k + 5); for (let i = 0; i < 34; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 112, sx = x + Math.cos(a) * d, sy = y + Math.sin(a) * d; ell(c, sx + 4, sy + 6, 29, 27, 0, 'rgba(0,0,0,0.4)'); circ(c, sx, sy, 28, rad(c, sx - 9, sy - 11, 44, k ? '#ffffff' : '#7a7e88', [0.4, k ? '#f0ede4' : '#2a2c33'], k ? '#b8b2a4' : '#050608')); } } };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .62);
  const ps = SEQ.map(([x, y, k], i) => { const a = i / 20, on = ss(a, a + 0.025, t) * ss(0.995, 0.93 - (i % 5) * 0.008, t); return [x, y, k, on, t - a]; }); const q = S / 4; for (let j = -2; j < (N - 1) * 4 + 2; j++) for (let i = -2; i < (N - 1) * 4 + 2; i++) { const x = (i + 0.5) / 4, y = (j + 0.5) / 4; let v = 0; for (const [a, b, k, on] of ps) if (on > 0) v += (k ? 1 : -1) * on * Math.exp(-((x - a) ** 2 + (y - b) ** 2) / 2.3); const m = clamp(Math.abs(v) * 1.5); if (m < 0.08) continue; const s = q * 0.86 * Math.sqrt(m); c.fillStyle = v > 0 ? `rgba(255,255,255,${0.5 * m})` : `rgba(20,22,40,${0.42 * m})`; c.fillRect(OX + x * S - s / 2, OY + y * S - s / 2, s, s); }
  ps.forEach(([a, b, k, on, d]) => { if (on <= 0) return; const x = OX + a * S, y = OY + b * S - (1 - on) * 70, R = 39; c.globalAlpha = Math.min(1, on * 2); ell(c, x + 7 + (1 - on) * 30, OY + b * S + 9 + (1 - on) * 16, R * 1.05, R * 0.98, 0, `rgba(40,20,0,${0.4 * on})`); circ(c, x, y, R, rad(c, x - 13, y - 15, 60, k ? '#ffffff' : '#8a8f9a', [0.35, k ? '#f6f3ea' : '#2a2c33'], k ? '#b4ae9f' : '#050608')); ell(c, x - 13, y - 15, 11, 7, -0.6, al('#ffffff', k ? 0.9 : 0.4)); c.globalAlpha = 1; if (d > 0.02 && d < 0.12) circ(c, x, OY + b * S, R + (d - 0.02) * 900, null, al(k ? '#ffffff' : '#1a1c2a', 0.6 * (1 - (d - 0.02) / 0.1)), 4); });
};
export const Z0504InfluenceStones: React.FC = () => <Scene bg={BG} draw={DR} />;
