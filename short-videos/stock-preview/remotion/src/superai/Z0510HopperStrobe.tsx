import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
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
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** robot roda melompat halangan dengan bayang strobo; lompatan berulang, jejak lengkung. Teknik: strobo. */
const BG = (c: any) => { fill(c, rad(c, 960, 700, 1250, '#26282c', [0.6, '#131417'], '#070708')); c.fillStyle = lin(c, 0, 850, 0, H, '#2f3237', '#0c0d0f'); c.fillRect(0, 850, W, 230); line(c, [[0, 850], [W, 850]], '#ffffff', 3); for (let i = 0; i < 49; i++) line(c, [[i * 40, 850], [i * 40, i % 5 ? 862 : 876]], al('#ffffff', 0.5), 2); };
const HB = [[430, 70], [820, 120], [1210, 170], [1600, 90]] as any[];
const jy = (x: number) => { let y = 0; for (const [b, h] of HB) { const q = (x - b) / 165; if (Math.abs(q) < 1) y = Math.max(y, (h + 90) * (1 - q * q)); } return y; };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .5);
  HB.forEach(([x, h], i) => { poly(c, [[x - 34, 850], [x - 24, 850 - h], [x + 24, 850 - h], [x + 34, 850]], lin(c, x - 34, 0, x + 34, 0, '#f4f4f4', '#8a8d94')); rr(c, x - 24, 850 - h, 48, 10, 2, '#3aff7a'); void i; });
  const X = (u: number) => -160 + u * (W + 320), rb = (x: number, a: number, main: boolean) => { const y = jy(x), y2 = jy(x + 8), an = Math.atan2(-(y2 - y), 8) * 0.42, cr = y > 5 ? 0.78 : 1; c.globalAlpha = a; at(c, x, 850 - y, an, 1, () => { const lg = 58 * (y > 5 ? 0.72 : 1); for (const s of [-46, 46]) { line(c, [[s * 0.6, -50 - lg], [s * 1.25, -30 - lg * 0.5], [s, -32]], main ? '#ffffff' : '#c8ccd4', 11); circ(c, s, -32, 32, '#0c0d0f', main ? '#3aff7a' : '#ffffff', 7); at(c, s, -32, (x / 32), 1, () => { for (let k = 0; k < 3; k++) { c.rotate(TAU / 3); line(c, [[0, 0], [0, 23]], main ? '#3aff7a' : '#ffffff', 5); } }); } rr(c, -66, -128 - lg * cr * 0.5, 132, 66, 24, main ? '#ffffff' : '#a8acb4'); rr(c, 12, -116 - lg * cr * 0.5, 46, 26, 12, '#0c0d0f'); circ(c, 28, -103 - lg * cr * 0.5, 7, '#3aff7a'); circ(c, 46, -103 - lg * cr * 0.5, 7, '#3aff7a'); line(c, [[-46, -126 - lg * cr * 0.5], [-58, -170 - lg * cr * 0.5]], main ? '#ffffff' : '#a8acb4', 5); circ(c, -58, -174 - lg * cr * 0.5, 8, '#3aff7a'); }); c.globalAlpha = 1; };
  const u = fr(t), N = 26; for (let i = 0; i < N; i++) { const q = i / N; const d = fr(u - q); if (d < 0.62) rb(X(q), 0.5 * (1 - d / 0.62) ** 1.3, false); } const p: any[] = []; for (let i = 0; i <= 160; i++) { const q = i / 160; p.push([X(q), 850 - jy(X(q)) - 120]); } for (let i = 1; i <= 160; i++) { const d = fr(u - i / 160); if (d < 0.7) line(c, [p[i - 1], p[i]], al('#3aff7a', 0.9 * (1 - d / 0.7)), 4); } c.setLineDash([6, 14]); line(c, p.slice(Math.floor(u * 160)), al('#3aff7a', 0.4), 3); c.setLineDash([]); rb(X(u), 1, true);
};
export const Z0510HopperStrobe: React.FC = () => <Scene bg={BG} draw={DR} />;
