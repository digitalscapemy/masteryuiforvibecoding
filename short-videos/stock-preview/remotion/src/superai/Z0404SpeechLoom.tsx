import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const hatch = (c: any, x: number, y: number, w: number, h: number, a: number, g: number, s: any, lw: number, wob = 0) => at(c, x + w / 2, y + h / 2, a, 1, () => { const R = Math.hypot(w, h) / 2; c.beginPath(); for (let v = -R; v < R; v += g) { c.moveTo(-R, v); if (wob) for (let u = -R; u <= R; u += 40) c.lineTo(u, v + Math.sin(u * 0.03 + v * 0.7) * wob); else c.lineTo(R, v); } paint(c, null, s, lw); });
const gear = (x: number, y: number, n: number, R: number, d: number, a = 0) => Array.from({length: n * 4}, (_, i) => { const u = a + ((Math.floor(i / 4) + [0, 0.2, 0.5, 0.7][i % 4]) * TAU) / n, r = i % 4 === 1 || i % 4 === 2 ? R : R - d; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** alat tenun menenun buih pertuturan jadi kain; torak ulang-alik, kain bergerak. Teknik: tekstil. */
const COL = ['#26356f', '#e4664f', '#f4ead2', '#3f6fa5', '#efb15c'];
const BG = (c: any) => { fill(c, rad(c, 960, 500, 1200, '#d9c4a0', '#8a6c4a')); hatch(c, 0, 0, W, H, 0, 9, al('#5b4026', 0.1), 2, 3); rr(c, 250, 60, 64, 1000, 10, lin(c, 250, 0, 314, 0, '#7b4b2a', '#b27a48', '#5d3519')); rr(c, 1606, 60, 64, 1000, 10, lin(c, 1606, 0, 1670, 0, '#7b4b2a', '#b27a48', '#5d3519')); };
const bubble = (u: number, v: number, k: number) => { const du = Math.abs(u) - 7.5, dv = Math.abs(v) - 4.2, d = Math.hypot(Math.max(du, 0), Math.max(dv, 0)); if (d < 2.6) return Math.abs(v) < 4 && (k % 3 === 0 ? Math.abs(u) % 5 < 1.6 && Math.abs(v) < 1.6 : k % 3 === 1 ? Math.abs(Math.round(v) % 3) === 1 && Math.abs(u) < 6 - (v > 0 ? 3 : 0) : Math.abs(u) + Math.abs(v) < 4.5) ? 2 : 1; return v > 5 && v < 11 && u > -7 && u < -7 + (11 - v) * 0.9 ? 1 : 0; };
const DR = (c: any, t: number) => {
  const X0 = 330, X1 = 1590, NX = 90, sx = (X1 - X0) / NX, P = 52, sy = 11, off = t * P, fell = 470;
  for (let i = 0; i < NX; i++) { const sw = ((i % 2 ? 1 : -1) * 22 * Math.sign(Math.sin(TAU * t * 13))) * Math.min(1, Math.abs(Math.sin(TAU * t * 13)) * 3); line(c, [[X0 + (i + 0.5) * sx, 90], [X0 + (i + 0.5) * sx, 300 + sw], [X0 + (i + 0.5) * sx, fell]], i % 2 ? '#f4ead2' : '#e2d2ac', 5); }
  // kain siap: corak buih, bergerak ke bawah
  const rows = Math.ceil((1000 - fell) / sy) + 2, f0 = fr(off);
  rr(c, X0 - 8, fell, X1 - X0 + 16, 1000 - fell, 2, '#1c2858');
  for (let j = 0; j < rows; j++) { const w = (((j - Math.floor(off)) % P) + P) % P, y = fell + (j + f0 - 1) * sy; if (y < fell - 2) continue; for (let i = 0; i < NX; i++) { const odd = w >= 26 ? 1 : 0, col = Math.floor((i + odd * 15) / 30), u = ((i + odd * 15) % 30) - 15, v = (w % 26) - 11, id = col + odd * 2, b = bubble(u, v, id + odd); const h = b === 0 ? ((i + w) % 2 ? '#26356f' : '#2e4080') : b === 1 ? COL[1 + ((id + odd * 2) % 4)] : COL[0]; c.fillStyle = h; c.fillRect(X0 + i * sx + 0.8, y + ((i + w) % 2) * 1.5, sx - 1.6, sy - 1.6); } }
  c.fillStyle = lin(c, 0, fell, 0, 1000, al('#000020', 0.25), [0.12, al('#000020', 0)], [0.85, al('#000020', 0)], al('#000020', 0.5)); c.fillRect(X0 - 8, fell, X1 - X0 + 16, 530);
  // torak
  const s = Math.sin(TAU * t * 6.5 * 2), kx = lerp(X0 + 60, X1 - 60, 0.5 + 0.5 * Math.sin(TAU * t * 13 - 1.2)), h = COL[1 + (Math.floor(t * 13) % 4)]; line(c, [[X0, fell - 4], [kx, fell - 40]], h, 5); sh(c, kx, fell - 20, 130, 26, 0.4); path(c, `M${kx - 120} ${fell - 42} Q${kx} ${fell - 84} ${kx + 120} ${fell - 42} Q${kx} ${fell} ${kx - 120} ${fell - 42}Z`, '#8b5430', '#4b2a12', 3); rr(c, kx - 46, fell - 54, 92, 24, 12, h);
  const by = 372 + 46 * Math.max(0, s); rr(c, 290, by - 34, 1340, 26, 8, '#a56c3e', '#5d3519', 2); rr(c, 290, by + 30, 1340, 20, 8, '#8b5430'); for (let i = 0; i <= NX; i++) line(c, [[X0 + i * sx, by - 8], [X0 + i * sx, by + 30]], '#e9dcc0', 2);
  for (const [y, q] of [[70, 1], [1000, -1]]) { rr(c, 236, y - 34, 1448, 68, 34, lin(c, 0, y - 34, 0, y + 34, '#d59c63', '#8b5430', '#4b2a12')); for (let i = 0; i < 2; i++) at(c, i ? 1690 : 230, y, TAU * t * q, 1, () => { poly(c, gear(0, 0, 12, 62, 14), '#5d3519'); circ(c, 0, 0, 20, '#d59c63'); }); }
};
export const Z0404SpeechLoom: React.FC = () => <Scene bg={BG} draw={DR} />;
