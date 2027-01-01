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
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** gunting robot membentuk pokok hias; gunting bergerak, daun gugur. Teknik: flat gradient. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#fbd8e0', [0.55, '#fdf2ec'], '#e0f0d0')); circ(c, 420, 260, 110, '#ffffff'); c.fillStyle = '#b8dcae'; for (let i = 0; i < 17; i++) { rr(c, i * 120 - 30, 560 + (i % 2) * 14, 100, 320, 44, i % 2 ? '#a8d29e' : '#b8dcae'); } rr(c, -20, 700, W + 40, 180, 0, '#8fc084'); for (let i = 0; i < 40; i++) circ(c, i * 50, 704, 30, '#8fc084'); c.fillStyle = lin(c, 0, 860, 0, H, '#f8efe0', '#e8d8bc'); c.fillRect(0, 870, W, 210); for (let i = 0; i < 300; i++) { const r = mulberry32(i); ell(c, r() * W, 880 + r() * 190, 4 + r() * 9, 2 + r() * 3, 0, al('#c8b088', 0.5)); } sh(c, 1180, 960, 330, 40, 0.3, '#5a4a30'); };
const SP = Array.from({length: 1500}, (_, i) => { const r = mulberry32(i + 3); return [r() * 2 - 1, r() * 2 - 1, r(), r(), r()]; });
// bentuk akhir: burung merak ringkas; bentuk awal: gumpalan bulat liar
const fin = (x: number, y: number) => { const e = (a: number, b: number, rx: number, ry: number) => ((x - a) / rx) ** 2 + ((y - b) / ry) ** 2 < 1; return e(-0.06, 0.26, 0.5, 0.31) || e(0.33, -0.22, 0.235, 0.25) || (x > 0.14 && x < 0.5 && y > -0.2 && y < 0.2) || (x > 0.5 && x < 0.8 && Math.abs(y + 0.2) < (0.84 - x) * 0.34) || (x < -0.3 && x > -0.72 && y > -0.16 - (x + 0.3) * -0.3 && y < 0.12 && y < -0.1 + (x + 0.74) * 1.6) || (x < -0.28 && x > -0.5 && y > 0 && y < 0.3); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .66);
  const X = 1160, Y = 480, S = 400, cut = ss(0.06, 0.66, t), gw = ss(0.8, 0.98, t), fr_ = -1.05 + cut * 2.1; rr(c, X - 18, 650, 36, 240, 6, '#8a5a3a'); poly(c, [[X - 130, 860], [X + 130, 860], [X + 100, 970], [X - 100, 970]], '#e88aa0'); rr(c, X - 146, 838, 292, 38, 10, '#f4a8b8'); for (let i = 0; i < 5; i++) circ(c, X - 84 + i * 42, 920, 10, '#ffffff');
  const lf = (x: number, y: number, s: number, a: number, k: string) => at(c, x, y, a, s, () => path(c, 'M-17 0 Q-4 -13 17 0 Q-4 13 -17 0Z', k)); SP.forEach(([u, v, a, b, d], i) => { const x = u * 0.92, y = v * 0.92, blob = Math.hypot(x, y * 1.02) < 0.86 + 0.07 * Math.sin(Math.atan2(y, x) * 9) + 0.05 * Math.sin(Math.atan2(y, x) * 17); if (!blob) return; const keep = fin(x, y), ct = x < fr_ + 0.04 * (d - 0.5), gone = ct && !keep; const g = keep ? 1 : gone ? ss(a * 0.7, a * 0.7 + 0.3, gw) : 1; if (g <= 0.02) return; const wob = 3 * wave(t, 2, a), L = clamp(0.5 - 0.35 * x * 0 - 0.45 * y + 0.25 * (b - 0.5)); lf(X + x * S + wob, Y + y * S * 0.9, (1.25 + b * 0.7) * g, d * 6 + 0.1 * wave(t, 2, b), mix(mix('#1f5a34', '#4fa050', L), '#a8dc7a', b > 0.82 ? 0.6 : 0)); void i; });
  // guntingan jatuh
  for (let i = 0; i < 70; i++) { const r = mulberry32(i + 50), st = r() * 0.6 + 0.07, u = (t - st) / 0.12; if (u < 0 || u > 1) continue; const q = (st - 0.06) / 0.6, k = q * q * (3 - 2 * q), x0 = X + (-1.05 + k * 2.1) * S, y0 = Y + (r() * 2 - 1) * S * 0.7; lf(x0 + (r() - 0.5) * 120 * u, y0 + 520 * u * u * (0.5 + r() * 0.5), 1.4 * (1 - u * 0.5), u * 8 + i, ['#4fa050', '#7fc060', '#2f7a40'][i % 3]); }
  // gunting pada lengan rel atas
  const on = ss(0, 0.06, t) * (1 - ss(0.68, 0.78, t)), gx = X + lerp(-1.3, fr_, on) * S, gy = lerp(190, Y + Math.sin(cut * TAU * 4) * S * 0.62, on), op = 0.34 * Math.abs(Math.sin(TAU * t * 26)) * on + 0.06; line(c, [[300, 66], [1800, 66]], '#7a8a94', 16); rr(c, gx - 190 - 44, 42, 88, 48, 10, '#e88aa0'); line(c, [[gx - 190, 90], [gx - 190, gy]], '#a8b4bc', 17); line(c, [[gx - 190, gy], [gx - 84, gy]], '#a8b4bc', 15); circ(c, gx - 190, gy, 20, '#e88aa0', '#ffffff', 5); at(c, gx - 60, gy, 0, 1.15, () => { for (const s of [-1, 1]) at(c, 0, 0, s * op, 1, () => { path(c, `M-10 ${-s * 3} L150 ${s * 2} Q90 ${s * 20} -6 ${s * 12}Z`, s > 0 ? '#dfe7ec' : '#b4c0c8', '#6a7a84', 3); ell(c, -46, -s * 22, 32, 15, -s * 0.5, null, '#e0607e', 11); }); circ(c, 0, 0, 9, '#6a7a84'); });
};
export const Z0540TopiaryShears: React.FC = () => <Scene bg={BG} draw={DR} />;
