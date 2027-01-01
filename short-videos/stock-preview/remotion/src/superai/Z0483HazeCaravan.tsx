import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const hills = (c: any, y: number, amp: number, n: number, ph: number, f: any, seed = 1, base = H) => { const r = mulberry32(seed), a = r() * 6, b = r() * 6; c.beginPath(); c.moveTo(0, base); for (let x = 0; x <= W; x += 12) c.lineTo(x, y + amp * (Math.sin((x / W) * TAU * n + a + ph) * 0.6 + Math.sin((x / W) * TAU * (n * 2 + 1) + b + ph * 2) * 0.4)); c.lineTo(W, base); c.closePath(); paint(c, f); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kanta menembusi ribut pasir menampakkan karavan; bulatan jelas bergerak, pasir bertiup. Teknik: poster gradient. */
const SD = ['#f4d8a8', '#e8b878', '#d8945a', '#b8703f'];
const camel = (c: any, x: number, y: number, s: number, p: number, t: number, k: string, pk: string) => at(c, x, y + 5 * Math.abs(wave(t, 4, p)) * s, 0, s, () => { const lg = (X: number, ph: number, h: string) => { const a = 0.34 * wave(t, 4, ph + p), kx = X + Math.sin(a) * 70, f = [kx + Math.sin(a - 0.35 * Math.max(0, wave(t, 4, ph + p + 0.25))) * 76, Math.min(4, -74 + Math.cos(a) * 78)]; line(c, [[X, -150], [kx, -76], f], h, 17); line(c, [f, [f[0] + 12, f[1]]], h, 15); }; const d = mix(k, '#3a1a1a', 0.3); lg(-62, 0.5, d); lg(70, 0, d); path(c, 'M-106 -150 Q-118 -226 -66 -236 Q-46 -300 -8 -300 Q30 -300 42 -240 Q96 -236 112 -190 Q150 -160 176 -230 Q190 -290 226 -300 Q276 -304 284 -282 Q276 -262 242 -258 Q226 -250 214 -200 Q196 -130 120 -126 L-70 -126 Q-100 -130 -106 -150Z', k); path(c, `M-106 -190 Q-136 -160 ${-130 + 8 * wave(t, 2, p)} -112`, null, k, 7); circ(c, 240, -284, 5, '#2a1210'); lg(-82, 0, k); lg(88, 0.5, k); path(c, 'M-62 -250 L54 -250 L70 -160 L-76 -160Z', pk); path(c, 'M-66 -228 L58 -228 L61 -212 L-69 -212Z', '#f8ecd0'); rr(c, -52, -304, 96, 56, 16, mix(pk, '#2a1a2a', 0.3)); line(c, [[226, -262], [60, -230]], '#3a1a1a', 4); });
const world = (c: any, t: number) => { fill(c, lin(c, 0, 0, 0, 760, '#3f9ad0', '#cfeaf0')); circ(c, 1460, 210, 74, '#fff8d8'); for (const [y, h, s] of [[560, '#e0a868', 2], [640, '#d08a4a', 5]] as any[]) hills(c, y, 90, 1.5, s, h, s); hills(c, 820, 30, 1, 3, '#e8b070', 3); for (const [x, s] of [[1660, 1], [1740, 0.8], [180, 0.9]]) at(c, x, 800, 0, s, () => { path(c, 'M-9 10 Q0 -100 16 -190 L28 -186 Q14 -90 12 10Z', '#7a4a2a'); for (let i = 0; i < 8; i++) path(c, `M22 -188 Q${22 + Math.cos(i * 0.785) * 60} ${-230 + Math.sin(i * 0.785) * 30} ${22 + Math.cos(i * 0.785) * 108} ${-166 + Math.sin(i * 0.785) * 60}`, null, '#3f8a4a', 12); }); const P = 480, o = t * P * 1; for (let i = 0; i < 6; i++) { const x = -260 + i * 480 + o; camel(c, x, 836, 0.95, ((i % 1) * 0), t, '#b8743f', '#c8402f'); if (i < 5) line(c, [[x + 260, 836 - 262], [x + 390, 836 - 180]], '#3a1a1a', 3); } for (let i = 0; i < 4; i++) ell(c, 300 + i * 480, 960, 400, 24, 0, al('#c98a4a', 0.35)); };
const BG = (c: any) => fill(c, '#e0b074');
const DR = (c: any, t: number) => {
  world(c, t); const cx = 960 + 430 * wave(t, 1), cy = 580 + 50 * wave(t, 2), R = 410; const hole = () => { c.beginPath(); c.rect(0, 0, W, H); c.arc(cx, cy, R, 0, TAU, true); }; clip(c, hole, () => { c.fillStyle = lin(c, 0, 0, 0, H, al('#f0cf98', 0.9), al('#dca868', 0.88)); c.fillRect(0, 0, W, H); for (let l = 0; l < 5; l++) { const P = 960, o = (t * P * (2 + (l % 3))) % P; for (let i = -1; i < 3; i++) for (let k = 0; k < 4; k++) { const r = mulberry32(l * 9 + k); ell(c, i * P + o + r() * P, 100 + l * 200 + r() * 160, 420 + r() * 200, 60 + r() * 60, -0.06, al(SD[(l + k) % 4], 0.22)); } } for (let i = 0; i < 170; i++) { const r = mulberry32(i + 40), u = fr(r() + t * (3 + (i % 4))), y = r() * H, x = -100 + u * (W + 200); line(c, [[x, y + 20 * Math.sin(u * 7 + i)], [x - 30 - r() * 70, y + 20 * Math.sin(u * 7 + i - 0.2)]], al(i % 3 ? '#fff0cc' : '#a8622f', 0.5), 1.5 + r() * 3); } });
  circ(c, cx, cy, R, null, '#2a2430', 26); circ(c, cx, cy, R, null, '#f4ead4', 8); circ(c, cx, cy, R - 20, null, al('#ffffff', 0.4), 3); for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU + TAU * t * 0.0; line(c, [[cx + Math.cos(a) * (R - 6), cy + Math.sin(a) * (R - 6)], [cx + Math.cos(a) * (R + (i % 5 ? 4 : 10)), cy + Math.sin(a) * (R + (i % 5 ? 4 : 10))]], '#e8823a', 4); } c.beginPath(); c.arc(cx, cy, R - 46, -2.4, -1.8); paint(c, null, al('#ffffff', 0.55), 12);
};
export const Z0483HazeCaravan: React.FC = () => <Scene bg={BG} draw={DR} />;
