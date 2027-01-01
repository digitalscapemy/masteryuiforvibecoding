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
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const along = (p: any[], k: number) => { let L = 0; const s: number[] = []; for (let i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s.push(L); } const d = clamp(k) * L; let i = s.findIndex((v) => v >= d); if (i < 0) i = s.length - 1; const a = p[i], b = p[i + 1], q = s[i] - (i ? s[i - 1] : 0), u = q ? (d - (i ? s[i - 1] : 0)) / q : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const bez = (a: any, b: any, e: any, d: any, n = 40) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * e[j] + u * u * u * d[j]); });
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const ball = (c: any, x: number, y: number, r: number, h: string, hi = 0.6) => circ(c, x, y, r, (() => { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, mix(h, '#ffffff', hi)); g.addColorStop(0.45, h); g.addColorStop(1, mix(h, '#08061a', 0.5)); return g; })());
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** bola cahaya mendaki tangga antara awan, tergelincir dan naik lagi; bola naik turun. Teknik: buku cerita. */
const PT = [[330, 900], [520, 660], [360, 440], [640, 250], [900, 490], [1060, 330], [1280, 240]] as any[];
const cl = (c: any, x: number, y: number, s: number, h: string, h2: string) => at(c, x, y, 0, s, () => { path(c, 'M-170 40 Q-190 -6 -130 -14 Q-120 -74 -50 -70 Q-10 -116 50 -80 Q110 -92 126 -30 Q190 -24 176 40Z', h2); path(c, 'M-170 32 Q-186 -10 -130 -18 Q-118 -74 -50 -72 Q-10 -114 50 -82 Q110 -90 122 -34 Q150 -24 150 10 Q60 34 -170 32Z', h); });
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#7fc4ee', [0.5, '#c8e4f6'], '#fbd8e0')); const r = mulberry32(6); for (let i = 0; i < 40; i++) ell(c, r() * W, r() * H, 130 + r() * 220, 16 + r() * 34, 0, al('#ffffff', 0.12)); for (let k = 0; k < 7; k++) arc(c, 1620, 980, 560 - k * 26, Math.PI, Math.PI * 2, al(['#f48a9a', '#f8b06a', '#f8e07a', '#8fd89a', '#7fc4f0', '#9a9af0', '#d09af0'][k], 0.5), 27); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .22);
  const B = PT.map(([x, y], i) => [x, y + 9 * wave(t, 1, i * 0.17)]); for (let i = 0; i < 6; i++) { const a = B[i], b = B[i + 1]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]), an = Math.atan2(b[1] - a[1], b[0] - a[0]); at(c, a[0], a[1] - 30, an, 1, () => { for (const s of [-1, 1]) line(c, [[20, s * 27], [L - 10, s * 27]], '#c98a4a', 11); for (let k = 1; k < L / 46; k++) { line(c, [[k * 46, -27], [k * 46, 27]], '#e8b06a', 10); line(c, [[k * 46 - 2, -25], [k * 46 - 2, 25]], '#f8d8a0', 3); } }); }
  // gelongsor pelangi kembali
  const SL = bez(B[4], [B[4][0] + 210, B[4][1] + 120], [B[1][0] + 420, B[1][1] + 420], [B[0][0] + 210, B[0][1] - 10], 50); line(c, SL, '#f48aa4', 48); line(c, SL, '#fbb8c8', 30); line(c, SL, '#ffffff', 5);
  B.forEach((p, i) => cl(c, p[0], p[1], i === 6 ? 1.15 : 0.86, '#ffffff', '#c4d8ee')); const g = B[6]; at(c, g[0], g[1] - 120, 0.1 * wave(t, 2), 1 + 0.06 * wave(t, 4), () => { glow(c, 0, 0, 170, '#ffe88a', 0.9); poly(c, star(0, 0, 5, 64, 30, -Math.PI / 2), '#ffc83a', '#e89a1a', 6); for (const s of [-1, 1]) circ(c, s * 15, -2, 6, '#7a4a10'); path(c, 'M-12 14 Q0 26 12 14', null, '#7a4a10', 5); });
  // bola: naik ke 4, tergelincir, kemudian naik ke puncak
  const seq = [[0, 0], [0.07, 1], [0.15, 2], [0.23, 3], [0.31, 4], [0.36, 4]], sq2 = [[0.5, 0], [0.56, 1], [0.62, 2], [0.68, 3], [0.75, 4], [0.81, 5], [0.88, 6]]; let p: any, rot = 0; const walk = (S: number[][]) => { let k = 0; for (let i = 0; i < S.length - 1; i++) if (t >= S[i][0]) k = i; const u = clamp((t - S[k][0]) / (S[k + 1][0] - S[k][0])), a = B[S[k][1]], b = B[S[k + 1][1]]; rot = (k + u) * 5; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - 78 - (S[k][1] === S[k + 1][1] ? 0 : 20 * Math.abs(Math.sin(u * Math.PI * 4)))]; };
  if (t < 0.36) p = walk(seq); else if (t < 0.5) { const u = (t - 0.36) / 0.14, q = along(SL, ss(0, 1, u * 0.9)); p = u < 0.9 ? [q[0], q[1] - 52] : [lerp(SL[50][0], B[0][0], (u - 0.9) * 10), B[0][1] - 62 - 16 * Math.sin((u - 0.9) * 31)]; rot = -u * 14; if (u < 0.9) for (let i = 1; i < 6; i++) { const m = along(SL, Math.max(0, ss(0, 1, u * 0.9) - i * 0.03)); circ(c, m[0], m[1] - 50, 30 - i * 4, al('#ffd86a', 0.35)); } } else if (t < 0.88) p = walk(sq2); else p = [B[6][0] - 20, B[6][1] - 80 - 50 * Math.abs(Math.sin(((t - 0.88) / 0.12) * Math.PI * 2))]; const fade = t > 0.95 ? 1 - ss(0.95, 0.985, t) : ss(0, 0.02, t); at(c, p[0], p[1], 0, fade, () => { glow(c, 0, 0, 130, '#ffe28a', 0.9); ball(c, 0, 0, 42, '#ffb83a', 0.85); at(c, 0, 0, Math.sin(rot) * 0.3, 1, () => { for (const s of [-1, 1]) { circ(c, s * 13 + 4, -4, 6.5, '#5a2f10'); circ(c, s * 13 + 6, -7, 2.4, '#ffffff'); } path(c, 'M-6 12 Q4 21 14 12', null, '#5a2f10', 4); }); }); if (t > 0.88) for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU, q = (t - 0.88) / 0.12; circ(c, g[0] + Math.cos(a) * 190 * q, g[1] - 120 + Math.sin(a) * 190 * q + 60 * q * q, 9 * (1 - q), ['#f48a9a', '#ffc83a', '#7fc4f0', '#8fd89a'][i % 4]); }
};
export const Z0506LadderClouds: React.FC = () => <Scene bg={BG} draw={DR} />;
