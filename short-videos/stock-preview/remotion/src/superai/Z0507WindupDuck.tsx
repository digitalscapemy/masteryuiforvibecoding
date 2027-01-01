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

/** itik mainan belajar berjalan melepasi bonggol; itik bergoyang, kunci berputar. Teknik: claymation. */
const BG = (c: any) => { fill(c, rad(c, 960, 360, 1300, '#e4f2f8', '#a8cfe0')); for (let i = 0; i < 12; i++) { c.fillStyle = al('#ffffff', 0.22); c.fillRect(i * 180 + 30, 0, 80, 760); } c.fillStyle = lin(c, 0, 760, 0, H, '#f4dcb0', '#d8b070'); c.fillRect(0, 760, W, 320); c.fillStyle = '#ffffff'; c.fillRect(0, 738, W, 26); };
const cy = (c: any, x: number, y: number, rx: number, ry: number, k: string, a = 0) => { ell(c, x, y, rx, ry, a, rad(c, x - rx * 0.3, y - ry * 0.5, Math.max(rx, ry) * 1.7, mix(k, '#ffffff', 0.5), [0.4, k], mix(k, '#5a2a10', 0.45))); ell(c, x - rx * 0.36, y - ry * 0.5, rx * 0.2, ry * 0.12, -0.5 + a, al('#ffffff', 0.55)); };
const DR = (c: any, t: number) => {
  const P = 960, o = t * P * 2, gy = (x: number) => { const w = (((x + o) % P) + P) % P; return 860 - 74 * Math.exp(-(((w - 300) / 90) ** 2)) - 40 * Math.exp(-(((w - 700) / 60) ** 2)); }; for (let i = -1; i < 4; i++) { const x = i * P - (o % P); for (const [dx, h, w, k] of [[300, 90, 200, '#7fc08a'], [700, 54, 140, '#e87a6a']] as any[]) { sh(c, x + dx + 20, 882, w * 1.1, 26, 0.3, '#5a3a10'); path(c, `M${x + dx - w} 880 Q${x + dx - w * 0.5} 876 ${x + dx - w * 0.36} ${880 - h * 0.6} Q${x + dx} ${870 - h * 1.35} ${x + dx + w * 0.36} ${880 - h * 0.6} Q${x + dx + w * 0.5} 876 ${x + dx + w} 880Z`, lin(c, 0, 780, 0, 890, mix(k, '#ffffff', 0.35), mix(k, '#3a2a20', 0.15))); } for (let q = 0; q < 4; q++) { const xx = x + 60 + q * 240 + 60, kk = ['#f4c23a', '#5a9ad8', '#e87a6a', '#9a7ad8'][q], yy = 709; if (q % 2) { rr(c, xx - 44, yy - 60, 88, 88, 18, lin(c, xx - 44, yy - 60, xx + 44, yy + 28, mix(kk, '#ffffff', 0.4), kk)); } else cy(c, xx, yy - 18, 48, 48, kk); } }
  const X = 960, y0 = gy(X), sl = Math.atan2(gy(X + 60) - gy(X - 60), 120), st = TAU * t * 16, wb = 0.09 * Math.sin(st), Y = y0 - 190 - 12 * Math.abs(Math.sin(st)); // bayang percubaan lepas
  for (let g = 3; g > 0; g--) { const xx = X - g * 170, yg = gy(xx) - 190; ell(c, xx, yg + 20, 140, 96, 0, al('#ffffff', 0.17 - g * 0.035)); circ(c, xx + 96, yg - 96, 66, al('#ffffff', 0.17 - g * 0.035)); } sh(c, X + 10, y0 + 20, 190, 30, 0.4, '#5a3a10');
  for (const s of [0, 1]) { const q = st + s * Math.PI, fx = X - 20 + s * 30 + 46 * Math.cos(q), fy = gy(X - 20 + s * 30 + 46 * Math.cos(q)) - Math.max(0, Math.sin(q)) * 40; line(c, [[X - 6 + s * 20, Y + 90], [fx, fy - 8]], '#d8701a', 20); cy(c, fx + 22, fy - 4, 54, 20, '#f08a2a', -0.06); }
  at(c, X, Y, sl * 0.8 + wb, 1, () => { at(c, -150, -10, TAU * t * 4, 1, () => 0); const kw = Math.cos(TAU * t * 6); rr(c, -196, -12, 70, 20, 8, '#8a98a8'); ell(c, -206, -38 * 0 - 2 - 34 * Math.abs(kw), 17, 30 * Math.abs(kw) + 6, 0, null, '#8a98a8', 14); ell(c, -206, -2 + 34 * Math.abs(kw), 17, 30 * Math.abs(kw) + 6, 0, null, '#b0bcc8', 14); path(c, 'M-130 -10 Q-190 -80 -170 -110 Q-110 -90 -70 -60Z', lin(c, -170, -110, -70, 0, '#ffe07a', '#e8a81a')); cy(c, 0, 16, 158, 106, '#ffcf2a'); cy(c, -24, 22 + 5 * Math.sin(st), 84, 54, '#f8b81a', 0.16); cy(c, 104, -106, 78, 76, '#ffcf2a'); path(c, 'M164 -120 Q226 -124 236 -98 Q210 -78 160 -84Z', lin(c, 0, -124, 0, -78, '#ffb04a', '#e0701a')); path(c, `M164 -94 Q216 -84 222 ${-76 + 8 * Math.abs(wave(t, 4))} Q190 ${-58 + 8 * Math.abs(wave(t, 4))} 158 -76Z`, '#d8601a'); circ(c, 128, -124, 15, '#2a1a10'); circ(c, 133, -130, 5, '#ffffff'); cy(c, 92, -90, 15, 9, '#f8a06a'); for (let i = 0; i < 3; i++) path(c, `M${86 + i * 13} -178 q${-8 + i * 8} -34 ${-20 + i * 20} -40`, null, '#e8a81a', 8); });
};
export const Z0507WindupDuck: React.FC = () => <Scene bg={BG} draw={DR} />;
