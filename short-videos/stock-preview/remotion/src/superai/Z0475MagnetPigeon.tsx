import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const along = (p: any[], k: number) => { let L = 0; const s: number[] = []; for (let i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s.push(L); } const d = clamp(k) * L; let i = s.findIndex((v) => v >= d); if (i < 0) i = s.length - 1; const a = p[i], b = p[i + 1], q = s[i] - (i ? s[i - 1] : 0), u = q ? (d - (i ? s[i - 1] : 0)) / q : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const hatch = (c: any, x: number, y: number, w: number, h: number, a: number, g: number, s: any, lw: number, wob = 0) => at(c, x + w / 2, y + h / 2, a, 1, () => { const R = Math.hypot(w, h) / 2; c.beginPath(); for (let v = -R; v < R; v += g) { c.moveTo(-R, v); if (wob) for (let u = -R; u <= R; u += 40) c.lineTo(u, v + Math.sin(u * 0.03 + v * 0.7) * wob); else c.lineTo(R, v); } paint(c, null, s, lw); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** merpati melihat garis medan magnet; sayap mengepak, garis medan mengalir. Teknik: woodblock. */
const ID = '#1f3a5f', CR = '#f2e6cc', RD = '#c8452f', LB = '#8fb0c4';
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#3f6a8f', [0.45, '#a8c4cc'], CR)); circ(c, 460, 300, 130, RD); hatch(c, -100, 0, W + 200, H, 0, 7, al(ID, 0.05), 2, 2); for (const [y, h, s] of [[820, '#6a93a8', 3], [900, '#3f6a85', 8], [980, ID, 12]] as any[]) { const r = mulberry32(s), p: any[] = [[-10, H]]; for (let i = 0; i <= 12; i++) p.push([i * 170 - 40, y - (i % 2) * (70 + r() * 90)]); p.push([W + 20, H]); smooth(c, [[-300, H + 100], ...p, [W + 300, H + 100]], h, ID, 4); } };
const DR = (c: any, t: number) => {
  // garis medan melengkung (dwikutub)
  for (let k = 0; k < 11; k++) { const A = 260 + k * 150, p: any[] = []; for (let i = 0; i <= 70; i++) { const th_ = 0.16 + (i / 70) * (Math.PI - 0.32), r = A * Math.sin(th_) ** 2; p.push([960 - Math.cos(th_) * r * 1.55, 1180 - Math.sin(th_) * r * 0.98]); } line(c, p, al(CR, 0.55), 5); for (let i = 0; i < 5; i++) { const u = fr(t + i / 5 + k * 0.13), q = along(p, u), a = Math.min(1, u * 8, (1 - u) * 8); at(c, q[0], q[1], q[2], a, () => { poly(c, [[26, 0], [-14, -12], [-4, 0], [-14, 12]], RD, CR, 3); }); } }
  for (let i = 0; i < 3; i++) { const u = fr(t + i / 3), x = W + 260 - u * (W + 520); for (let k = 0; k < 4; k++) rr(c, x + [0, 50, -40, 20][k], 160 + i * 190 + k * 15, [230, 190, 260, 140][k], 8, 4, al(CR, 0.75)); }
  const X = 1160, Y = 430 + 24 * wave(t, 2, 0.25), f = wave(t, 5), f2 = wave(t, 5, -0.1);
  const wing = (bk: boolean) => { const s = bk ? 0.82 : 1, tip = [-60 - 60 * f2, -350 * f2 * s - 20], mid = [30, -190 * f * s - 40], n = 9; for (let i = n; i >= 0; i--) { const u = i / n, b = [lerp(80, -80, u), -20], m = [lerp(mid[0] + 90, mid[0] - 70, u), mid[1] * 0.9], e = [lerp(tip[0] + 110, tip[0] - 190, u), tip[1] + Math.abs(f2) * 60 * u + u * 26]; const w = [[b[0] + 14, b[1]], [m[0] + 22, m[1]], [e[0] + 10, e[1]], [e[0] - 22, e[1] + 8], [m[0] - 22, m[1] + 12], [b[0] - 14, b[1] + 10]].map((q) => [X + q[0] + (bk ? 40 : 0), Y + q[1]]); smooth(c, w, i % 2 ? (bk ? '#5f8098' : LB) : bk ? '#4a6c86' : CR, ID, 3.5); } const w0 = [[110, -6], [mid[0] + 110, mid[1]], [mid[0] - 50, mid[1] + 20], [-90, 10]].map((q) => [X + q[0] + (bk ? 40 : 0), Y + q[1]]); smooth(c, w0, bk ? '#4a6c86' : '#6f94ac', ID, 4); if (!bk) for (let k = 0; k < 2; k++) line(c, [[X - 60 + k * 10, Y + lerp(-6, mid[1], 0.45 + k * 0.2)], [X + 90 + k * 14, Y + lerp(-14, mid[1], 0.4 + k * 0.2)]], ID, 9); };
  wing(true); for (let i = 0; i < 6; i++) path(c, `M${X - 150} ${Y + 10} L${X - 340} ${Y - 30 + i * 22 + 8 * wave(t, 5, 0.3)} L${X - 334} ${Y - 8 + i * 22 + 8 * wave(t, 5, 0.3)} L${X - 150} ${Y + 40}Z`, i % 2 ? CR : LB, ID, 3.5); smooth(c, [[X - 190, Y + 16], [X - 60, Y - 52], [X + 110, Y - 66], [X + 200, Y - 110], [X + 262, Y - 104], [X + 276, Y - 60], [X + 210, Y + 20], [X + 80, Y + 86], [X - 80, Y + 70]], '#dfe6e2', ID, 5); smooth(c, [[X + 120, Y - 66], [X + 200, Y - 108], [X + 250, Y - 70], [X + 206, Y + 10], [X + 140, Y + 20]], '#5f9a8a', null); for (let i = 0; i < 9; i++) path(c, `M${X + 130 + (i % 3) * 26} ${Y - 60 + Math.floor(i / 3) * 26} q10 14 22 0`, null, ID, 3); poly(c, [[X + 272, Y - 90], [X + 326, Y - 70], [X + 270, Y - 66]], '#e0a04a', ID, 4); circ(c, X + 236, Y - 84, 13, RD, ID, 4); circ(c, X + 236, Y - 84, 5, ID); wing(false); for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3); circ(c, X + 236, Y - 84, 20 + u * 90, null, al(RD, 0.9 * (1 - u)), 5); }
};
export const Z0475MagnetPigeon: React.FC = () => <Scene bg={BG} draw={DR} />;
