import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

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
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** metronom menyegerakkan ayunan; bandul dari rawak ke serentak. Teknik: fotorealistik gradient. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#1f4a3c', [0.6, '#2f6a54'], '#173a2e')); c.fillStyle = rad(c, 960, 420, 900, al('#a8e0c0', 0.24), al('#000000', 0)); c.fillRect(0, 0, W, H); };
const DR = (c: any, t: number) => {
  const k = ss(0.04, 0.48, t) * (1 - ss(0.8, 0.97, t)), N = 7, PH = [0, 0.34, 0.71, 0.18, 0.55, 0.86, 0.43], an = (i: number) => 0.52 * Math.sin(TAU * (t * 8 + PH[i] * (1 - k))); const sy = -an(3) * 26 * k; const bx = 960 + sy; for (const s of [-1, 1]) { line(c, [[960 + s * 730, -10], [bx + s * 760, 800]], '#1a2a20', 9); line(c, [[960 + s * 730 - 2, -10], [bx + s * 760 - 2, 800]], '#e8d8a8', 4); } ell(c, bx + 10, 985, 840, 40, 0, 'rgba(6,20,14,0.5)'); rr(c, bx - 840, 800, 1680, 52, 10, lin(c, 0, 800, 0, 852, '#c89058', [0.5, '#8a5a30'], '#5a3418')); for (let i = 0; i < 12; i++) path(c, `M${bx - 820 + i * 140} ${816 + (i % 3) * 9} q40 -7 110 2`, null, al('#4a2a12', 0.45), 3); rr(c, bx - 840, 800, 1680, 7, 4, al('#ffe8c0', 0.6)); for (const s of [-1, 1]) circ(c, bx + s * 760, 800, 14, rad(c, bx + s * 760 - 4, 796, 16, '#fff0b8', '#a87a28', '#4a3208'));
  for (let i = 0; i < N; i++) { const x = bx - 630 + i * 210, a = an(i), y = 800; ell(c, x, y + 4, 92, 9, 0, 'rgba(20,8,0,0.5)'); const wd = lin(c, x - 84, 0, x + 84, 0, '#5a2a14', [0.3, '#a8622f'], [0.6, '#8a4a22'], '#3f1c0c'); poly(c, [[x - 84, y], [x + 84, y], [x + 44, y - 300], [x + 20, y - 344], [x - 20, y - 344], [x - 44, y - 300]], wd, '#2f1408', 3); poly(c, [[x - 58, y - 54], [x + 58, y - 54], [x + 30, y - 292], [x - 30, y - 292]], lin(c, x, y - 292, x, y - 54, '#2a140a', '#4a2814'), '#d8a850', 3.5); for (let m = 0; m < 9; m++) line(c, [[x - 14, y - 90 - m * 21], [x + 14, y - 90 - m * 21]], al('#e8c878', 0.8), 2.5); rr(c, x - 84, y - 44, 168, 44, 4, lin(c, 0, y - 44, 0, y, '#b06a34', '#5a2c14')); circ(c, x, y - 22, 12, rad(c, x - 4, y - 26, 13, '#fff0b8', '#b88a30', '#5a3a08')); const px = x, py = y - 70, tip = [px + Math.sin(a) * 300, py - Math.cos(a) * 300], wb = [px + Math.sin(a) * 196, py - Math.cos(a) * 196]; line(c, [[px + 7, py + 7], [tip[0] + 7, tip[1] + 7]], 'rgba(20,8,0,0.35)', 7); line(c, [[px, py], tip], '#8a8f94', 8); line(c, [[px - 1.5, py], [tip[0] - 1.5, tip[1]]], '#f4f8fa', 3); at(c, wb[0], wb[1], a, 1, () => { poly(c, [[-25, -20], [25, -20], [18, 22], [-18, 22]], lin(c, -25, 0, 25, 0, '#7a5414', [0.35, '#ffe8a0'], [0.6, '#c89a3a'], '#5a3a08'), '#4a3008', 2); }); circ(c, px, py, 9, '#e8c878'); const hit = Math.exp(-Math.min(Math.abs(Math.abs(a) - 0.52), 1) * 26); glow(c, tip[0], tip[1], 70, '#c8ffd8', hit * 0.9); circ(c, tip[0], tip[1], 8, mix('#d8a850', '#ffffff', hit)); }
  for (let i = 0; i < 3; i++) { const u = fr(t * 8 + i / 3); c.beginPath(); c.arc(960, 800, 480 + u * 320, Math.PI * 1.2, Math.PI * 1.8); paint(c, null, al('#c8ffd8', 0.3 * k * (1 - u)), 5); }
};
export const Z0579MetronomeConsensus: React.FC = () => <Scene bg={BG} draw={DR} />;
