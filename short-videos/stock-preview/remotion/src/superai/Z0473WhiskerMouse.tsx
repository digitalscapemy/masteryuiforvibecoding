import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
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
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** tikus robot meraba dinding dengan misai; misai membengkok, roda bergerak. Teknik: papercut. */
const LY = ['#f7e3e6', '#eec3c9', '#c98a9a', '#8a6a80'];
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#f6ead8', '#eadbc4')); drop(c, 0.25, 22, 0, 10, '#5a3a4a'); };
const DR = (c: any, t: number) => {
  // dinding bergelombang: 4 lapis bergerak ke kiri (1 tempoh)
  const P = 960, wl = (x: number, k: number) => 345 - k * 62 + 54 * Math.sin((x / P) * TAU + k * 0.8) + 26 * Math.sin((x / P) * TAU * 3 + k * 2), o = t * P * 2; for (let k = 3; k >= 0; k--) { const p: any[] = [[-20, -20]]; for (let x = -20; x <= W + 20; x += 15) p.push([x, wl(x + o * 1, k) + 40]); p.push([W + 20, -20]); drop(c, 0.28, 18, 0, 10, '#5a3a4a'); poly(c, p, LY[3 - k]); undrop(c); }
  drop(c, 0.25, 18, 0, -6, '#5a3a4a'); for (let k = 0; k < 3; k++) { const p: any[] = [[-20, H + 20]]; for (let x = -20; x <= W + 20; x += 15) p.push([x, 880 + k * 62 + 16 * Math.sin(((x + o) / P) * TAU * (2 + k) + k)]); p.push([W + 20, H + 20]); poly(c, p, ['#e0b04a', '#c9923a', '#a8742a'][k]); } undrop(c); for (let i = -1; i < 9; i++) { const x = i * 240 - ((o * 1) % 240) + 120; poly(c, [[x, 905], [x + 26, 905], [x + 13, 860]], '#8fae8a'); poly(c, [[x + 18, 905], [x + 46, 905], [x + 36, 830]], '#7a9a78'); }
  const X = 900, Y = 740 + 5 * wave(t, 12), sn = 8 * wave(t, 6); const tip = [X + 372, Y - 120 + sn]; drop(c, 0.3, 14, 4, 10, '#3a2a3a');
  const tl: any[] = []; for (let i = 0; i <= 30; i++) { const u = i / 30; tl.push([X - 250 - u * 380, Y + 50 - Math.sin(u * 4) * 70 + 34 * u * Math.sin(u * 6 - TAU * t * 3)]); } line(c, tl, '#e8a0aa', 15); path(c, `M${X - 280} ${Y + 110} Q${X - 320} ${Y - 130} ${X - 40} ${Y - 190} Q${X + 120} ${Y - 220} ${X + 230} ${Y - 130} L${X + 250} ${Y + 110}Z`, '#a8a4b0'); path(c, `M${X - 230} ${Y + 110} Q${X - 240} ${Y - 50} ${X - 30} ${Y - 90} Q${X + 120} ${Y - 90} ${X + 200} ${Y + 110}Z`, '#c4c0cc');
  circ(c, X + 90, Y - 210, 84, '#8f8a9a'); circ(c, X + 90, Y - 206, 56, '#f0b0ba'); path(c, `M${X + 60} ${Y + 70} Q${X + 30} ${Y - 170} ${X + 200} ${Y - 200} Q${X + 300} ${Y - 190} ${tip[0]} ${tip[1]} Q${X + 300} ${Y + 40} ${X + 60} ${Y + 70}Z`, '#b8b4c0'); circ(c, X + 180, Y - 226, 92, '#a8a4b0'); circ(c, X + 182, Y - 220, 62, '#f6bcc6'); undrop(c); circ(c, X + 250, Y - 128, 22, '#2a2430'); circ(c, X + 257, Y - 136, 8, '#ffffff'); circ(c, tip[0], tip[1], 20, '#e8788a'); line(c, [[X + 320, Y - 40], [X + 280, Y - 20]], '#7a7688', 5);
  for (let i = 0; i < 4; i++) rr(c, X - 180 + i * 62, Y - 10, 44, 20, 8, mix('#8f8a9a', '#ffd24a', pulse(t * 4, i / 4, 0.14)));
  // misai: hujung bengkok bila menyentuh dinding
  for (let i = 0; i < 6; i++) { const a = -1.25 + i * 0.24 + 0.05 * wave(t, 8, i / 6), L = 300 - i * 12, b = [tip[0] - 24, tip[1] + 4], e = [b[0] + Math.cos(a) * L, b[1] + Math.sin(a) * L], w = wl(e[0] + o, 0) + 44, hit = e[1] < w, ey = hit ? w : e[1], bend = hit ? (w - e[1]) : 0, ex = e[0] - bend * 0.9; path(c, `M${b[0]} ${b[1]} Q${b[0] + Math.cos(a) * L * 0.6} ${b[1] + Math.sin(a) * L * 0.6} ${ex} ${ey}`, null, '#3a3440', 5); if (hit) { circ(c, ex, ey, 11, '#ffd24a'); const u = fr(t * 6 + i / 6); circ(c, ex, ey, 12 + u * 44, null, al('#ffb02a', 1 - u), 5); } }
  for (const x of [X - 170, X + 120]) { drop(c, 0.3, 10, 2, 6, '#3a2a3a'); circ(c, x, Y + 116, 58, '#4a4454'); undrop(c); at(c, x, Y + 116, TAU * t * 6, 1, () => { circ(c, 0, 0, 38, '#e0b04a'); for (let i = 0; i < 5; i++) { c.rotate(TAU / 5); rr(c, -5, 0, 10, 36, 3, '#4a4454'); } circ(c, 0, 0, 11, '#4a4454'); }); }
};
export const Z0473WhiskerMouse: React.FC = () => <Scene bg={BG} draw={DR} />;
