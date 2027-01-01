import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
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
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const kf = (t: number, k: number[][]) => { const x = fr(t); let i = k.length - 1; for (let j = 0; j < k.length; j++) if (x >= k[j][0]) i = j; if (x < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length], s = fr(b[0] - a[0]) || 1, u = fr(x - a[0]) / s; return a[1] + (b[1] - a[1]) * u * u * (3 - 2 * u); };
const bez = (a: any, b: any, e: any, d: any, n = 40) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * e[j] + u * u * u * d[j]); });
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** bekas dakwat menumbuhkan bunga; tangkai tumbuh, kelopak kembang. Teknik: risograph. */
const PK = '#ff6f91', GR = '#1f9e77', BL = '#2f4bb8', PP = '#fbf4e4';
const dots = (c: any, x: number, y: number, w: number, h: number, g: number, r: (u: number, v: number) => number, k: string) => { c.fillStyle = k; for (let j = 0; j * g < h; j++) for (let i = 0; i * g < w; i++) { const q = r((i * g) / w, (j * g) / h) * g * 0.7; if (q > 0.4) { c.beginPath(); c.arc(x + i * g + (j % 2 ? g / 2 : 0), y + j * g, q, 0, TAU); c.fill(); } } };
const BG = (c: any) => { fill(c, PP); circ(c, 1280, 430, 330, al(PK, 0.28)); dots(c, 0, 0, W, 480, 20, (u, v) => 0.5 * (1 - v) ** 1.6, al(BL, 0.35)); c.fillStyle = al(GR, 0.85); c.fillRect(0, 870, W, 210); dots(c, 0, 870, W, 210, 16, (u, v) => v * 0.7, al(BL, 0.5)); grain(c, 9000, '#ffffff', 0.5, 2.4); };
const DR = (c: any, t: number) => {
  const ST = [[-150, 560, 0], [-70, 700, 0.5], [20, 790, 0.18], [110, 660, 0.72], [190, 520, 0.36]];
  ST.forEach(([dx, h, ph], k) => {
    const g = kf(t + ph, [[0, 0.12], [0.45, 1], [0.8, 1], [0.97, 0.12]]), sw = 24 * wave(t, 1, ph), x0 = 1280 + dx * 0.35, y0 = 690, P = bez([x0, y0], [x0 + dx * 0.2, y0 - h * 0.35], [1280 + dx * 2.2 + sw, y0 - h * 0.45], [1280 + dx * 2.2 + sw, y0 - h * 0.78], 40), n = Math.floor(40 * g), Q = P.slice(0, n + 1); line(c, Q.map((p) => [p[0] + 5, p[1] + 4]), al(BL, 0.55), 14); line(c, Q, GR, 12);
    for (let i = 8; i < n; i += 9) { const s = Math.min(1, (n - i) / 8) * 1.2; at(c, P[i][0], P[i][1], (i % 2 ? 0.5 : -0.5) + (i % 2 ? 0 : Math.PI), s, () => { path(c, 'M0 0 Q36 -34 88 -4 Q40 22 0 0Z', GR); path(c, 'M6 4 Q40 -24 90 2', null, BL, 3); }); }
    const e = Q[Q.length - 1], b = ss(0.55, 1, g); at(c, e[0], e[1], 0.4 * k + 0.3 * wave(t, 1, ph), 0.25 + 0.95 * b, () => { const m = k % 3; for (let i = 0; i < (m === 1 ? 12 : 7); i++) { c.rotate(TAU / (m === 1 ? 12 : 7)); const o = 0.4 + b * 0.6; if (m === 1) rr(c, -10, -104 * o, 20, 96 * o, 10, al(PK, 0.9)); else if (m === 0) ell(c, 0, -58 * o, 34, 54 * o, 0, al(i % 2 ? PK : '#ff8fa9', 0.9)); else poly(c, [[-28, -40], [0, -118 * o], [28, -40]], al(PK, 0.9)); } c.translate(5, 5); circ(c, 0, 0, 32, al(BL, 0.85)); circ(c, -5, -5, 24, '#ffd25e'); for (let i = 0; i < 7; i++) circ(c, -5 + Math.cos(i * 0.9) * 13, -5 + Math.sin(i * 0.9) * 13, 3.4, BL); }); if (b < 0.5) ell(c, e[0], e[1] - 6, 16, 24, 0, PK);
  });
  // bekas dakwat
  ell(c, 1290, 905, 250, 34, 0, al(BL, 0.7)); path(c, 'M1130 900 Q1096 900 1100 850 L1120 760 Q1126 730 1170 722 L1390 722 Q1434 730 1440 760 L1460 850 Q1464 900 1430 900Z', BL); path(c, 'M1124 888 Q1104 886 1110 850 L1128 766 Q1134 740 1172 734 L1260 734 L1240 888Z', al(PK, 0.35)); rr(c, 1180, 676, 200, 54, 12, '#223a96'); rr(c, 1166, 662, 228, 28, 14, BL); ell(c, 1280, 676, 84, 9, 0, '#131c4a'); dots(c, 1260, 745, 180, 140, 14, (u) => u * 0.62, '#16225c'); at(c, 1280, 820, 0, 1, () => { poly(c, star(0, 0, 8, 46, 26), PP); circ(c, 0, 0, 14, PK); });
  // titis dakwat jatuh jadi daun
  for (let i = 0; i < 5; i++) { const u = fr(t + i / 5), x = 1440 + 90 * Math.sin(i * 2.4) + u * 210; at(c, x, 360 + u * 520, u * 5 + i, Math.sin(u * Math.PI), () => path(c, 'M0 -20 Q22 0 0 22 Q-22 0 0 -20Z', i % 2 ? PK : GR)); }
};
export const Z0421InkwellBloom: React.FC = () => <Scene bg={BG} draw={DR} />;
