import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kelawar origami menghantar gema; sayap mengepak, lengkung gema berbalik. Teknik: origami. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#1d1440', [0.6, '#43307a'], '#7a5aa8')); drop(c, 0.25, 40, 0, 0, '#ffe9a8'); circ(c, 1180, 400, 280, '#ffe08a'); undrop(c); poly(c, ngon(1180, 400, 12, 280).slice(0, 7), '#ffeaa8'); for (const [x, y, r] of [[1100, 320, 44], [1270, 470, 60], [1210, 250, 26]]) poly(c, ngon(x, y, 7, r, 0.3), al('#e8c060', 0.6)); const r = mulberry32(3); for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * 620; poly(c, star(x, y, 4, 3 + r() * 9, 2, r()), al('#fff4d0', 0.8)); } drop(c, 0.4, 20, 0, -6); for (let l = 0; l < 3; l++) { const p: any[] = [[-20, H + 10]]; for (let i = 0; i <= 14; i++) p.push([i * 150 - 60 + r() * 50, 860 + l * 70 - (i % 2) * (110 + r() * 90)]); p.push([W + 60, H + 10]); poly(c, p, ['#3a2a6a', '#2a1d52', '#1a1038'][l]); } undrop(c); };
const DR = (c: any, t: number) => {
  const X = 1180, Y = 420 + 34 * wave(t, 2, 0.25), f = wave(t, 4); for (let i = 0; i < 6; i++) { const u = fr(t * 2 + i / 6); for (let k = -4; k < 4; k++) { const R = 120 + u * 900, a = Math.PI * 0.82 + k * 0.085, b = a + 0.072; poly(c, [[X - 60 + Math.cos(a) * R, Y + Math.sin(a) * R], [X - 60 + Math.cos(b) * R, Y + Math.sin(b) * R], [X - 60 + Math.cos(b) * (R + 20), Y + Math.sin(b) * (R + 20)], [X - 60 + Math.cos(a) * (R + 20), Y + Math.sin(a) * (R + 20)]], al(k % 2 ? '#fff0b8' : '#ffd25a', 0.9 * (1 - u) * ss(0, 0.1, u))); } }
  const ins = [250, 690]; for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3 + 0.1), R = 40 + u * 330; for (let k = -3; k < 3; k++) { const a = -0.5 + k * 0.1; poly(c, [[ins[0] + Math.cos(a) * R, ins[1] + Math.sin(a) * R], [ins[0] + Math.cos(a + 0.08) * R, ins[1] + Math.sin(a + 0.08) * R], [ins[0] + Math.cos(a + 0.08) * (R + 12), ins[1] + Math.sin(a + 0.08) * (R + 12)], [ins[0] + Math.cos(a) * (R + 12), ins[1] + Math.sin(a) * (R + 12)]], al('#9fe0d8', 0.8 * (1 - u))); } } at(c, ins[0] + 14 * wave(t, 3), ins[1] + 12 * wave(t, 5), 0, 1, () => { const q = Math.abs(wave(t, 20)) * 0.7 + 0.3; for (const s of [-1, 1]) { poly(c, [[0, 0], [s * 56 * q, -40], [s * 50 * q, 10]], '#9fe0d8'); poly(c, [[0, 0], [s * 50 * q, 10], [s * 30 * q, 34]], '#6fb8b0'); } poly(c, [[-7, -20], [7, -20], [0, 36]], '#f4efe0'); });
  for (const s of [-1, 1]) { const A = (x: number, y: number, k: number) => [X + s * x, Y + y - f * 120 * k], sh_ = [[0, -30, 0], [120, -120, 0.35], [300, -150, 1], [470, -40, 1.5], [400, 50, 1.25], [330, 20, 1], [250, 100, 0.8], [180, 40, 0.5], [90, 110, 0.25], [0, 70, 0]].map(([x, y, k]) => A(x, y, k)), jt = A(150, -40, 0.45); drop(c, 0.35, 18, 8, 18); poly(c, sh_, '#5a4a8a'); undrop(c); const L = s < 0 ? 0.12 : 0; for (let i = 0; i < sh_.length - 1; i++) poly(c, [sh_[i], sh_[i + 1], i < 1 || i > 6 ? [X, Y + 10] : jt], mix(['#8a7ac0', '#6a5aa4', '#9a8cd0', '#51417f'][i % 4], '#ffffff', L + (i % 3) * 0.05), al('#2a1d52', 0.5), 1.5); poly(c, [sh_[0], sh_[1], jt, [X, Y + 10]], mix('#7a6ab4', '#ffffff', L)); poly(c, [[X, Y + 10], jt, sh_[7]], '#4a3a78'); }
  poly(c, [[X - 44, Y - 40], [X + 44, Y - 40], [X + 30, Y + 70], [X, Y + 130], [X - 30, Y + 70]], '#3a2c62'); poly(c, [[X, Y - 40], [X + 44, Y - 40], [X + 30, Y + 70], [X, Y + 130]], '#4c3c7a'); at(c, X, Y - 60, 0.06 * wave(t, 2), 1, () => { for (const s of [-1, 1]) { poly(c, [[s * 50, 4], [s * 64, -96], [s * 8, -34]], s < 0 ? '#4c3c7a' : '#6a5aa4'); poly(c, [[s * 46, -8], [s * 56, -70], [s * 20, -34]], '#e0a0b0'); } poly(c, [[-54, -20], [0, -44], [54, -20], [40, 30], [0, 56], [-40, 30]], '#4c3c7a'); poly(c, [[0, -44], [54, -20], [40, 30], [0, 56]], '#5e4e90'); for (const s of [-1, 1]) { poly(c, [[s * 12, -10], [s * 38, -16], [s * 32, 8]], '#ffe08a'); } poly(c, [[-8, 22], [8, 22], [0, 34]], '#1d1440'); });
};
export const Z0462OrigamiBat: React.FC = () => <Scene bg={BG} draw={DR} />;
