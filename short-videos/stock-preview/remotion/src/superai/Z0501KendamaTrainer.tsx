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
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** mainan kendama belajar menangkap bola; bola berayun dan hinggap di cawan. Teknik: mainan kayu. */
const BG = (c: any) => { fill(c, rad(c, 760, 460, 1300, '#fdf1dc', '#e6c79c')); c.fillStyle = lin(c, 0, 860, 0, H, '#c98f56', '#9a6433'); c.fillRect(0, 870, W, 210); for (let i = 0; i < 26; i++) { const r = mulberry32(i); line(c, [[0, 878 + r() * 196], [W, 878 + r() * 196]], al('#7a4a20', 0.18), 2); } for (let i = 0; i < 6; i++) { circ(c, 1450 + (i % 3) * 130, 230 + Math.floor(i / 3) * 150, 44, al(['#e0523f', '#3f7fc0', '#f0b43a'][i % 3], 0.16)); } sh(c, 700, 950, 300, 40, 0.3, '#5a2f10'); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .86);
  // tiga percubaan: dua terlepas (bayang), satu tangkap
  const U = fr(t * 3), k = Math.floor(fr(t) * 3), ok = k === 2, lean = 0.06 * Math.sin(TAU * t * 3), X = 700, Y = 560 + 46 * Math.exp(-(((U - 0.06) / 0.07) ** 2)) - 30 * Math.exp(-(((U - 0.16) / 0.07) ** 2)) + (ok ? 26 * Math.exp(-(((U - 0.74) / 0.05) ** 2)) : 0);
  const wood = (x0: number, x1: number, h: string) => lin(c, x0, 0, x1, 0, mix(h, '#ffffff', 0.35), [0.4, h], mix(h, '#3a1a08', 0.5));
  const tie = [X, Y + 64], cup = [X + 196 * Math.cos(lean), Y - 26 + 196 * Math.sin(lean)]; const pos = (u: number, w: number) => { const miss = [150, -74, 0][w], rest = [X + 10, 905]; if (u < 0.12) return [rest[0] + 4, lerp(rest[1], 860, ss(0, 0.12, u))]; if (u < 0.72) { const q = (u - 0.12) / 0.6; return [lerp(X + 14, X + 196 + miss, q), 860 - 760 * Math.sin(q * Math.PI * 0.855) + (w === 2 ? 0 : 40 * q * q)]; } const q = (u - 0.72) / 0.28; if (w === 2) { const r = ss(0.55, 1, q); return [lerp(cup[0], rest[0], r), lerp(cup[1] - 88, rest[1], r * r)]; } return [lerp(X + 196 + miss, rest[0], ss(0, 1, q)), lerp(470, rest[1], Math.min(1, q * 1.3) ** 2)]; };
  // lengkung ramalan
  for (let w = 0; w < 3; w++) { const on = w === k; for (let i = 0; i <= 26; i++) { const p = pos(0.12 + (i / 26) * 0.6, w); circ(c, p[0], p[1], on ? 6 : 4, al(w === 2 ? '#2fa86a' : '#e0523f', on ? 0.6 : 0.22)); } } const b = pos(U, k);
  // tali
  const dist = Math.hypot(b[0] - tie[0], b[1] - tie[1]), sl = Math.max(0, 480 - dist) * 0.55; path(c, `M${tie[0]} ${tie[1]} Q${(tie[0] + b[0]) / 2 - 20} ${Math.max(tie[1], b[1]) + sl * 0.7} ${b[0]} ${b[1]}`, null, '#8a5a34', 5);
  at(c, X, Y, lean, 1, () => { path(c, 'M-17 -40 L-10 -250 Q0 -290 10 -250 L17 -40Z', wood(-17, 17, '#d8a468')); rr(c, -30, -52, 60, 330, 22, wood(-30, 30, '#d8a468')); path(c, 'M-40 262 Q-62 300 -44 330 L44 330 Q62 300 40 262Z', wood(-50, 50, '#d8a468')); ell(c, 0, 330, 44, 10, 0, '#a8703a'); rr(c, -34, 30, 68, 26, 6, '#3f7fc0'); rr(c, -34, 74, 68, 14, 6, '#f0b43a'); path(c, 'M-150 -66 Q-90 -30 0 -40 Q90 -30 150 -72 L150 24 Q90 -2 0 4 Q-90 -2 -150 18Z', lin(c, 0, -70, 0, 24, '#f0705a', [0.5, '#d8402f'], '#8a1f18')); for (const [s, w] of [[-1, 70], [1, 86]]) { path(c, `M${s * 138} -24 L${s * 196 - w * 0.9} -84 Q${s * 196} -66 ${s * 196 + w * 0.9} -84 Q${s * 196 + w * 0.5} 30 ${s * 138} 10Z`, lin(c, s * 196 - w, 0, s * 196 + w, 0, '#f0705a', [0.5, '#d8402f'], '#8a1f18')); ell(c, s * 196, -82, w * 0.92, 20, 0, '#8a1f18'); ell(c, s * 196, -77, w * 0.74, 13, 0, '#5a120e'); } });
  const sp = TAU * U * 2; circ(c, b[0], b[1], 84, rad(c, b[0] - 30, b[1] - 34, 150, '#a8d4f4', [0.3, '#3f8fd0'], '#123a6a')); clip(c, () => { c.beginPath(); c.arc(b[0], b[1], 84, 0, TAU); }, () => { at(c, b[0], b[1], sp * (ok && U > 0.72 && U < 0.87 ? 0 : 1), 1, () => { rr(c, -90, -14, 180, 28, 0, al('#f0b43a', 0.95)); circ(c, 0, 0, 17, '#1a1a2a'); }); }); ell(c, b[0] - 30, b[1] - 36, 22, 13, -0.6, al('#ffffff', 0.75)); if (ok && U > 0.7 && U < 0.95) for (let i = 0; i < 10; i++) { const a = -Math.PI * (i / 9), q = (U - 0.7) / 0.25; line(c, [[b[0] + Math.cos(a) * (100 + q * 60), b[1] + Math.sin(a) * (100 + q * 60)], [b[0] + Math.cos(a) * (128 + q * 90), b[1] + Math.sin(a) * (128 + q * 90)]], al('#2fa86a', 1 - q), 9); } for (let i = 0; i < 3; i++) { const on = i < k || (i === k && U > 0.74); circ(c, 1400 + i * 110, 760, 36, '#fff6e6', '#8a5a34', 6); const q = ss(0.99, 0.95, t); if (on) i === 2 ? line(c, [[1382 + i * 110, 760], [1396 + i * 110, 776], [1420 + i * 110, 744]], al('#2fa86a', q), 11) : circ(c, 1400 + i * 110, 760, 14 * q, '#e0523f'); }
};
export const Z0501KendamaTrainer: React.FC = () => <Scene bg={BG} draw={DR} />;
