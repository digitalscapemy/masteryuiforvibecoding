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
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kapal selam kecil memetakan terumbu karang; jalur imbasan bergerak, warna analisis muncul. Teknik: pemetaan atas. */
const BG = (c: any) => {
  fill(c, lin(c, 0, 0, W, H, '#3fc8c8', [0.5, '#2aa8b8'], '#1a7f9c')); const r = mulberry32(5); for (let i = 0; i < 70; i++) ell(c, r() * W, r() * H, 90 + r() * 170, 50 + r() * 90, r() * 3, al(r() > 0.5 ? '#f0e0b0' : '#1a7f9c', 0.16));
  for (let i = 0; i < 190; i++) { const x = r() * W, y = r() * H, s = 24 + r() * 58, k = ['#f0746a', '#f8b04a', '#d85aa0', '#8a6ad8', '#f4d88a', '#5ac08a'][i % 6], ty = i % 5; ell(c, x + 9, y + 12, s, s * 0.94, 0, al('#0a4a5a', 0.28)); if (ty === 0) { circ(c, x, y, s, k); for (let q = 0; q < 7; q++) { const a = (q / 7) * TAU; path(c, `M${x} ${y} Q${x + Math.cos(a + 0.5) * s * 0.5} ${y + Math.sin(a + 0.5) * s * 0.5} ${x + Math.cos(a) * s * 0.9} ${y + Math.sin(a) * s * 0.9}`, null, mix(k, '#ffffff', 0.35), 3); } } else if (ty === 1) { for (let q = 0; q < 9; q++) { const a = (q / 9) * TAU + r(), e = [x + Math.cos(a) * s, y + Math.sin(a) * s]; line(c, [[x, y], e], k, s * 0.2); circ(c, e[0], e[1], s * 0.14, mix(k, '#ffffff', 0.4)); } } else if (ty === 2) { for (let q = 4; q > 0; q--) smooth(c, ngon(x, y, 9, (s * q) / 4, q).map((p, i2) => [p[0] + (i2 % 2 ? s * 0.06 : -s * 0.06), p[1]]), mix(k, q % 2 ? '#ffffff' : '#7a2a4a', 0.16)); } else if (ty === 3) { for (let q = 0; q < 12; q++) circ(c, x + (r() - 0.5) * s * 1.5, y + (r() - 0.5) * s * 1.5, s * 0.24, mix(k, '#ffffff', r() * 0.3)); } else { smooth(c, ngon(x, y, 7, s * 0.8, r()), '#8a8a7a'); smooth(c, ngon(x - 4, y - 5, 7, s * 0.6, r()), '#a8a894'); } }
};
const DR = (c: any, t: number) => {
  const sx = 960 + 760 * Math.sin(TAU * t), dir = Math.cos(TAU * t) >= 0 ? 1 : -1, sy = 540, hl = 400; // jalur imbasan menegak
  // petak analisis: jejak dua laluan
  for (let i = 0; i < 24; i++) for (let j = 0; j < 10; j++) { const x = 40 + i * 78, y = 150 + j * 78, s = clamp((x + 39 - 960) / 760, -1, 1), p1 = Math.asin(s) / TAU, p2 = 0.5 - p1, d = Math.min(fr(t - p1), fr(t - p2)), a = ss(0, 0.02, d) * Math.exp(-d * 6), r = mulberry32(i * 13 + j * 7 + 2), k = ['#ff3aa0', '#ffe04a', '#4affc0', '#ff8a3a'][(r() * 4) | 0], v = r(); if (a < 0.03) continue; c.fillStyle = al(k, 0.55 * a * (0.35 + v * 0.65)); c.fillRect(x, y, 74, 74); c.strokeStyle = al('#ffffff', 0.7 * a); c.lineWidth = 2; c.strokeRect(x + 1, y + 1, 72, 72); if (v > 0.6) rr(c, x + 10, y + 56, 54 * v, 7, 3, al('#ffffff', a)); }
  c.fillStyle = lin(c, sx - dir * 130, 0, sx, 0, al('#eaffff', 0), al('#eaffff', 0.5)); c.fillRect(Math.min(sx, sx - dir * 130), sy - hl, 130, hl * 2); rr(c, sx - 3, sy - hl, 6, hl * 2, 2, '#ffffff'); for (let i = 0; i < 18; i++) { const y = sy - hl + fr(t * 4 + i / 18) * hl * 2; circ(c, sx, y, 5, '#aef8ff'); }
  // kapal selam dari atas
  sh(c, sx + 36, sy + 56, 130, 80, 0.4, '#04303c'); at(c, sx, sy, 0, [dir, 1], () => { for (const s of [-1, 1]) { rr(c, -70, s * 74 - 14, 130, 28, 14, '#e8a82a', '#8a5a10', 3); at(c, -80, s * 74, 0, 1, () => { const q = Math.cos(TAU * t * 30 + s); ell(c, 0, 0, 5, 24 * Math.abs(q) + 4, 0, '#dfe8ea'); }); rr(c, -14, s * 44 - 10, 28, 34, 4, '#b87a14'); } rr(c, -110, -50, 220, 100, 50, lin(c, 0, -50, 0, 50, '#ffe07a', [0.5, '#f8b82a'], '#c07f14'), '#8a5a10', 4); ell(c, 62, 0, 32, 34, 0, '#16404c', '#dfe8ea', 5); ell(c, 70, -10, 10, 8, 0, al('#ffffff', 0.7)); for (let i = 0; i < 3; i++) circ(c, -60 + i * 34, 0, 9, '#8a5a10'); rr(c, -126, -8, 26, 16, 4, '#8a5a10'); }); const u = fr(t * 2); for (let i = 0; i < 7; i++) { const q = fr(u + i / 7); circ(c, sx - dir * (130 + q * 130), sy + 30 * Math.sin(i * 2 + q * 5), 4 + q * 8, null, al('#ffffff', 0.7 * (1 - q)), 2.5); }
  for (let i = 0; i < 18; i++) { const r = mulberry32(i + 70), q = fr(t + r()), x = -80 + q * (W + 160), y = 120 + r() * 840 + 50 * Math.sin(q * 9 + i), d = Math.abs(x - sx) < 200 && Math.abs(y - sy) < 120; if (d) continue; at(c, x, y, 0.3 * Math.cos(q * 9 + i), 0.8 + r() * 0.5, () => { ell(c, 8, 10, 22, 9, 0, al('#0a4a5a', 0.3)); path(c, 'M26 0 Q6 -14 -14 0 Q6 14 26 0Z', ['#ffffff', '#ffd04a', '#ff8a5a'][i % 3]); poly(c, [[-12, 0], [-30, -10 + 4 * wave(t, 20, i)], [-30, 10 + 4 * wave(t, 20, i)]], ['#ffffff', '#ffd04a', '#ff8a5a'][i % 3]); }); }
};
export const Z0491ReefScanner: React.FC = () => <Scene bg={BG} draw={DR} />;
