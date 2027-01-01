import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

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
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** mesin mengangkat cakera pemberat; bar naik turun, hidraulik. Teknik: industri realistik. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#2e3238', [0.7, '#1c1f24'], '#101216')); for (let i = 0; i < 7; i++) { c.fillStyle = al('#000000', 0.22); c.fillRect(i * 290 + 110, 0, 12, 850); for (let k = 0; k < 5; k++) circ(c, i * 290 + 116, 90 + k * 180, 7, '#4a4f58'); } c.fillStyle = rad(c, 960, 300, 900, al('#ffd87a', 0.18), al('#000000', 0)); c.fillRect(0, 0, W, H); c.fillStyle = lin(c, 0, 850, 0, H, '#3a3e46', '#1a1c20'); c.fillRect(0, 850, W, 230); for (let i = 0; i < 26; i++) poly(c, [[i * 90 - 60, 850], [i * 90 - 20, 850], [i * 90 - 46, 876], [i * 90 - 86, 876]], '#f0b82a'); for (let i = 0; i < 240; i++) { const r = mulberry32(i); circ(c, r() * W, 884 + r() * 190, 1 + r() * 3, al(r() > 0.5 ? '#ffffff' : '#000000', 0.16)); } sh(c, 960, 960, 800, 60, 0.6); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .86);
  // set: 3 ulangan, setiap ulangan lebih banyak cakera
  const q = fr(t) * 4, k = Math.floor(q), u = q - k, up = ss(0.14, 0.44, u) * (1 - ss(0.62, 0.9, u)), st = (k >= 2 ? 1 : 0.0) * 0.012 * Math.sin(TAU * t * 60) * (1 - Math.abs(2 * up - 1)), yb = 770 - up * 430 + st * 300, bd = 10 + 8 * (k + 1) * (up > 0.02 ? 1 : 0.3) * 0.5; for (const s of [-1, 1]) { const x = 960 + s * 260; rr(c, x - 46, 120, 92, 770, 8, lin(c, x - 46, 0, x + 46, 0, '#3a3f48', [0.3, '#8a919c'], [0.5, '#5a606a'], '#22252b')); for (let i = 0; i < 15; i++) circ(c, x, 160 + i * 48, 9, '#15171b', '#a8aeb8', 2); rr(c, x - 110, 880, 220, 44, 8, lin(c, 0, 880, 0, 924, '#8a919c', '#2a2d33')); // hidraulik
    const hx = 960 + s * 150; rr(c, hx - 30, 560, 60, 330, 10, lin(c, hx - 30, 0, hx + 30, 0, '#8a5a10', [0.35, '#ffd86a'], '#a8701a')); rr(c, hx - 34, 548, 68, 26, 6, '#2a2d33'); rr(c, hx - 14, yb + 30, 28, Math.max(10, 560 - yb - 20), 4, lin(c, hx - 14, 0, hx + 14, 0, '#7a828c', [0.4, '#ffffff'], '#6a727c')); } rr(c, 620, 86, 680, 58, 10, lin(c, 0, 86, 0, 144, '#8a919c', '#3a3f48')); for (let i = 0; i < 4; i++) { const on = i < k || (i === k && up > 0.95 - 0.0 || (i === k && u > 0.44)); circ(c, 870 + i * 60, 115, 16, '#15171b'); const g = on ? (k === 3 && i <= 3 ? 1 - ss(0.94, 1, u) * 1 : 1) : 0; circ(c, 870 + i * 60, 115, 11, mix('#3a2a10', '#ffd02a', g)); if (g > 0.5) glow(c, 870 + i * 60, 115, 44, '#ffd02a', 0.5); }
  // bar melentur dengan cakera
  const by = (x: number) => yb + bd * ((x - 960) / 620) ** 2 * (1 + 0.16 * Math.sin(TAU * t * 16) * up); const P = Array.from({length: 41}, (_, i) => { const x = 300 + i * 33; return [x, by(x)]; }); line(c, P.map((p) => [p[0] + 4, p[1] + 10]), 'rgba(0,0,0,0.4)', 22); line(c, P, '#5a626c', 22); line(c, P.map((p) => [p[0], p[1] - 5]), '#e8ecf2', 7); for (const s of [-1, 1]) { rr(c, 960 + s * 150 - 34, yb - 26, 68, 62, 10, lin(c, 0, yb - 26, 0, yb + 36, '#ffd86a', '#a8701a'), '#3a2808', 4); rr(c, 960 + s * 260 - 54, yb - 30, 108, 60, 10, lin(c, 0, yb - 30, 0, yb + 30, '#6a727c', '#2a2d33'), '#15171b', 3); circ(c, 960 + s * 260, yb, 13, '#c4cad4'); }
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const inn = i <= k ? (i === k ? ss(0.0, 0.12, u) : 1) : 0, out = k === 3 ? ss(0.92, 1, u) : 0, e = inn * (1 - out); if (i > k) continue; const x = 960 + s * (392 + i * 46 + (1 - e) * 560), y = by(960 + s * (392 + i * 46)) , R = [190, 190, 160, 130][i], kk = ['#2f3640', '#c8352a', '#2a5ac0', '#e0a81a'][i]; if (e <= 0.01) continue; c.globalAlpha = Math.min(1, e * 2); rr(c, x - 19, y - R, 38, R * 2, 11, lin(c, x - 19, 0, x + 19, 0, mix(kk, '#000000', 0.35), [0.35, mix(kk, '#ffffff', 0.35)], [0.6, kk], mix(kk, '#000000', 0.5))); rr(c, x - 19, y - R * 0.62, 38, R * 1.24, 4, al('#000000', 0.16)); rr(c, x - 23, y - 30, 46, 60, 6, lin(c, x - 23, 0, x + 23, 0, '#6a727c', '#e8ecf2', '#5a626c')); c.globalAlpha = 1; }
  // kepala mesin dan tolok tekanan
  rr(c, 880, 420, 160, 190, 16, lin(c, 880, 0, 1040, 0, '#3a3f48', '#6a727c', '#2a2d33'), '#15171b', 4); circ(c, 960, 500, 58, '#f4f4ee', '#15171b', 8); arc(c, 960, 500, 44, Math.PI * 0.75, Math.PI * 1.75, '#5ac06a', 9); arc(c, 960, 500, 44, Math.PI * 1.75, Math.PI * 2.25, '#e0402a', 9); const pr = (0.15 + (0.2 + k * 0.2) * (up > 0.01 ? 1 : 0.2) * (0.6 + 0.4 * up)) , a = Math.PI * (0.75 + 1.5 * pr) + 0.03 * Math.sin(TAU * t * 30) * up; line(c, [[960, 500], [960 + Math.cos(a) * 42, 500 + Math.sin(a) * 42]], '#15171b', 7); circ(c, 960, 500, 9, '#15171b'); for (let i = 0; i < 3; i++) { const v = fr(t * 8 + i / 3); if (u > 0.58 && u < 0.92) for (const s of [-1, 1]) circ(c, 960 + s * (150 + 40 + v * 90), 556 - v * 26, 10 + v * 30, al('#ffffff', 0.24 * (1 - v))); }
};
export const Z0547PlateLifter: React.FC = () => <Scene bg={BG} draw={DR} />;
