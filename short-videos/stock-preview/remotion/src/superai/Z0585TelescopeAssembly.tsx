import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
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
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** dron memasang teleskop; bahagian bercantum. Teknik: blueprint. */
const LN = '#dcecff', LB = '#8ab8f0';
const BG = (c: any) => { fill(c, '#123f86'); for (let i = 0; i < 97; i++) { line(c, [[i * 20, 0], [i * 20, H]], al('#9ac4ff', i % 5 ? 0.07 : 0.18), i % 5 ? 1.2 : 2); i < 55 && line(c, [[0, i * 20], [W, i * 20]], al('#9ac4ff', i % 5 ? 0.07 : 0.18), i % 5 ? 1.2 : 2); } rr(c, 30, 30, W - 60, H - 60, 0, null, al(LN, 0.6), 3); rr(c, 44, 44, W - 88, H - 88, 0, null, al(LN, 0.35), 2); line(c, [[760, 950], [1840, 950]], LN, 4); for (let i = 0; i < 36; i++) line(c, [[770 + i * 30, 952], [752 + i * 30, 972]], al(LN, 0.5), 2.5); for (let i = 0; i < 4; i++) arc(c, 1300, 560, 250 + i * 110, 3.3, 5.9, al(LN, 0.13), 2); };
const PT = [{x: 1300, y: 860, n: 0}, {x: 1300, y: 690, n: 1}, {x: 1210, y: 610, n: 2}, {x: 1300, y: 560, n: 3}, {x: 1400, y: 505, n: 4}, {x: 1180, y: 626, n: 5}, {x: 1490, y: 455, n: 6}] as any[];
const part = (c: any, n: number, k: number, t: number) => { const f = al('#3a78c8', 0.35 * k), s = LN, w = 4, A = -0.5; if (n === 0) { poly(c, [[-170, 88], [170, 88], [110, 0], [-110, 0]], f, s, w); for (let i = -2; i <= 2; i++) line(c, [[i * 60, 88], [i * 40, 0]], al(s, 0.5), 2.5); } else if (n === 1) { rr(c, -58, -60, 116, 228, 10, f, s, w); circ(c, 0, 0, 34, f, s, w); circ(c, 0, 0, 12, null, s, 3); rr(c, -100, 128, 200, 40, 6, f, s, w); } else if (n === 2) { at(c, 0, 0, 0, 1, () => { path(c, 'M-20 80 Q-90 40 -64 -50 L-30 -66 Q-44 20 30 74Z', f, s, w); }); } else if (n === 3) at(c, 0, 0, A, 1, () => { rr(c, -150, -86, 300, 172, 12, f, s, w); for (const x of [-100, 0, 100]) line(c, [[x, -86], [x, 86]], al(s, 0.6), 3); circ(c, 0, 0, 26, null, s, 3.5); }); else if (n === 4) at(c, 0, 0, A, 1, () => { poly(c, [[-40, -78], [170, -66], [170, 66], [-40, 78]], f, s, w); for (let i = 0; i < 6; i++) line(c, [[-30 + i * 36, -76 + i * 2], [6 + i * 34, 74 - i * 2]], al(s, 0.4), 2.5); }); else if (n === 5) at(c, 0, 0, A, 1, () => { path(c, 'M-34 -98 Q-84 0 -34 98 L0 98 L0 -98Z', al('#a8d8ff', 0.4 * k), s, w); ell(c, -2, 0, 14, 84, 0, null, s, 3); }); else at(c, 0, 0, A, 1, () => { ell(c, 78, 0, 20, 68, 0, al('#a8d8ff', 0.4 * k), s, w); ell(c, 78, 0, 10, 42, 0, null, al(s, 0.6), 3); rr(c, 20, -18, 40, 36, 4, f, s, w); void t; }); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .75);
  // gores rujukan (putus)
  c.setLineDash([10, 10]); PT.forEach((p) => at(c, p.x, p.y, 0, 1, () => { c.globalAlpha = 0.22; part(c, p.n, 0, t); c.globalAlpha = 1; })); c.setLineDash([]); const fin = ss(0.78, 0.84, t) * (1 - ss(0.9, 0.95, t)), vn = 1 - ss(0.94, 0.985, t); PT.forEach((p, i) => { const a = 0.03 + i * 0.1, u = clamp((t - a) / 0.13), d = ss(0.62, 1, u), m = ss(0, 0.62, u); if (u <= 0) return; const sx = i % 2 ? 2050 : 640 - 0, sy = 180 - 320 * (1 - m) + (i % 3) * 20, x = lerp(lerp(sx, p.x, m), p.x, d), y = lerp(sy, p.y, d * d * (3 - 2 * d) * 0 + d); const out = ss(0, 1, clamp((t - a - 0.13) / 0.09)); c.globalAlpha = vn; at(c, x, y, 0, 1, () => part(c, p.n, 1, t)); if (u < 1 || out < 1) { const dx = u < 1 ? x : lerp(p.x, i % 2 ? 2100 : 1000, out * out), top = [104, 70, 76, 150, 170, 120, 130][p.n], dy = (u < 1 ? y - top - 90 : lerp(p.y - top - 90, -220, out)) + 4 * wave(t, 20, i / 7); if (u < 1) { line(c, [[dx - 30, dy + 16], [x - 46, y - top + 56]], LB, 2.5); line(c, [[dx + 30, dy + 16], [x + 46, y - top + 56]], LB, 2.5); } rr(c, dx - 42, dy - 16, 84, 34, 12, '#123f86', LN, 4); circ(c, dx, dy + 2, 9, null, LN, 3.5); for (const s of [-1, 1]) { line(c, [[dx + s * 42, dy - 4], [dx + s * 86, dy - 12]], LN, 4.5); line(c, [[dx + s * 86, dy - 12], [dx + s * 86, dy - 26]], LN, 4); const b = 48 * Math.abs(Math.cos(TAU * (t * 60 + i * 0.1))) + 6; line(c, [[dx + s * 86 - b, dy - 27], [dx + s * 86 + b, dy - 27]], LN, 4); } } if (u >= 1 && out < 0.7) { const h = out / 0.7; for (let m = 0; m < 8; m++) { const q = (m / 8) * TAU; line(c, [[p.x + Math.cos(q) * (30 + h * 90), p.y + Math.sin(q) * (30 + h * 90)], [p.x + Math.cos(q) * (50 + h * 120), p.y + Math.sin(q) * (50 + h * 120)]], al('#ffffff', 1 - h), 4); } } c.globalAlpha = 1; }); if (fin > 0) { const A = [1490 + 78 * Math.cos(0.5), 455 - 78 * Math.sin(0.5)]; poly(c, [[A[0] - 32, A[1] - 58], [A[0] + 32, A[1] + 58], [A[0] + 560, A[1] - 120], [A[0] + 420, A[1] - 400]], lin(c, A[0], A[1], A[0] + 440, A[1] - 240, al('#dcecff', 0.42 * fin), al('#dcecff', 0))); } for (let i = 0; i < 16; i++) { const r = mulberry32(i + 3), x = 820 + r() * 1000, y = 90 + r() * 260, s = 9 + 6 * wave(t, 3, r()); line(c, [[x - s, y], [x + s, y]], al(LN, 0.6), 2.5); line(c, [[x, y - s], [x, y + s]], al(LN, 0.6), 2.5); }
};
export const Z0585TelescopeAssembly: React.FC = () => <Scene bg={BG} draw={DR} />;
