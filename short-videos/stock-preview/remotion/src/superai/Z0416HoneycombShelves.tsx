import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** rak heksagon berisi buku; sel menyala bergilir, buku keluar masuk. Teknik: flat vektor. */
const R = 118, DX = R * 1.5, DY = R * Math.sqrt(3), CB = ['#ffffff', '#2b2d33', '#f7b733', '#e07b1f', '#fbe3a6', '#70737c'];
const BG = (c: any) => { fill(c, '#f5b32f'); };
const DR = (c: any, t: number) => {
  for (let i = 0; i < 9; i++) for (let j = -1; j < 7; j++) {
    const x = 60 + i * DX, y = j * DY + (i % 2 ? DY / 2 : 0) + 30; const r = mulberry32(i * 31 + j * 7 + 99), edge = i - 5.2 - Math.sin(j * 1.9) * 1.2; if (edge > 1.4) continue; const ph = fr(i * 0.11 + j * 0.17), g = pulse(t, ph, 0.12);
    const s = edge > 0.5 ? 0.62 : 1; poly(c, ngon(x + 8, y + 12, 6, R * s * 0.99), al('#a86408', 0.45)); poly(c, ngon(x, y, 6, R * s * 0.97), '#ffd877'); if (edge > 0.5) { poly(c, ngon(x, y, 6, R * s * 0.72), mix('#f0a020', '#fff3cf', g)); continue; }
    poly(c, ngon(x, y, 6, R * 0.84), mix('#3a2b1c', '#8a5a14', g)); const kind = (i * 5 + j * 3 + 20) % 7;
    clip(c, () => { const p = ngon(x, y, 6, R * 0.84); c.beginPath(); p.forEach((q, k) => (k ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); }, () => {
      glow(c, x, y - 50, 190, '#ffdf7a', 0.25 + 0.7 * g); const by = y + 62; rr(c, x - 120, by, 240, 60, 0, '#ffd877');
      if (kind === 3) { rr(c, x - 60, by - 24, 120, 22, 4, '#ffffff'); rr(c, x - 52, by - 46, 104, 20, 4, '#e07b1f'); rr(c, x - 58, by - 68, 112, 20, 4, '#2b2d33'); circ(c, x + 4, by - 90, 20, '#fbe3a6'); } else if (kind === 5) { const q = Array.from({length: 4}, (_, k) => k); q.forEach((k) => { circ(c, x - 48 + k * 32, by - 16, 16, '#fff6df', '#e07b1f', 4); circ(c, x - 48 + k * 32, by - 16, 5, '#e07b1f'); if (k < 3) circ(c, x - 32 + k * 32, by - 44, 16, '#fbe3a6', '#e07b1f', 4); }); } else { let q = x - 82, k = 0; while (q < x + 76) { const w = 16 + r() * 15, h = 82 + r() * 46, out = k === 2 ? g * 34 : 0, lean = k === 5 ? 0.16 : 0; at(c, q + w / 2, by - out, lean, 1, () => { rr(c, -w / 2, -h, w - 2, h, 3, CB[(r() * 6) | 0]); rr(c, -w / 2 + 3, -h + 14, w - 8, 6, 2, al('#f5b32f', 0.9)); rr(c, -w / 2 + 3, -h + 26, w - 8, 3, 1, al('#f5b32f', 0.7)); }); q += w; k++; } }
    }); poly(c, ngon(x, y, 6, R * 0.84), null, mix('#d98b17', '#fff3cf', g), 7);
  }
  for (let i = 0; i < 5; i++) { const u = fr(t + i / 5), x = 1230 + 130 * Math.sin(TAU * (u + i * 0.2)) + i * 120, y = 1120 - u * 1260; poly(c, ngon(x, y, 6, 20 + i * 5, u * TAU), al('#ffe7a8', 0.85 * Math.sin(u * Math.PI))); }
};
export const Z0416HoneycombShelves: React.FC = () => <Scene bg={BG} draw={DR} />;
