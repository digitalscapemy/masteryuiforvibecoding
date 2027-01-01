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
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kapal layar melepasi boya berbendera kosong; kapal belayar, ombak. Teknik: poster retro. */
const NV = '#17305a', RD = '#d0392f', CR = '#f6ead0', SK = '#f0c48a';
const BG = (c: any) => { fill(c, CR); c.fillStyle = lin(c, 0, 0, 0, 620, '#f4b06a', CR); c.fillRect(0, 0, W, 620); for (let i = 0; i < 9; i++) { c.fillStyle = al(RD, 0.9 - i * 0.07); c.beginPath(); c.arc(1400, 590, 300 - i * 26, Math.PI, 0); c.fillStyle = i % 2 ? '#f4b06a' : RD; c.fill(); } grain(c, 13000, '#8a4a1a', 0.18, 2.4); };
const DR = (c: any, t: number) => {
  for (let i = 0; i < 3; i++) { const u = fr(t + i / 3), x = W + 300 - u * (W + 600); for (let k = 0; k < 4; k++) rr(c, x + [0, 70, -50, 40][k], 110 + i * 100 + k * 16, [320, 230, 360, 180][k], 9, 4, al('#ffffff', 0.7)); }
  const P = 960, o = t * P * 2, bw = (x: number, l: number) => 20 * Math.sin(((x + o * (l === 1 ? 1 : 1)) / P) * TAU * (l + 2) + l), sea = (y: number, l: number, k: string) => { c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 10) { const q = ((x + o) / P) * TAU * (l + 2) + l * 2; c.lineTo(x, y + 22 * (Math.abs(Math.sin(q / 2)) * -1.5 + 0.8)); } c.lineTo(W, H); c.closePath(); paint(c, k); }; void bw; sea(640, 2, '#4a7aa8'); sea(700, 1, '#2f5a8a');
  // boya berbendera: lepas tengah bertukar warna
  const buoy = (x: number, done: number, i: number) => { const y = 800 + 12 * wave(t, 4, i * 0.3), a = 0.1 * wave(t, 4, i * 0.3 + 0.2); at(c, x, y, a, 1, () => { path(c, 'M-62 10 L62 10 L38 64 L-38 64Z', NV); poly(c, [[-46, 10], [46, 10], [12, -110], [-12, -110]], mix('#ffffff', RD, done)); poly(c, [[-34, -30], [34, -30], [26, -62], [-26, -62]], mix(RD, '#ffffff', done)); line(c, [[0, -110], [0, -230]], NV, 9); const w = (u: number) => 9 * Math.sin(u * 4 - TAU * t * 6); poly(c, [[0, -228], ...[1, 2, 3, 4, 5].map((k) => [k * 26, -228 + w(k / 5)]), ...[5, 4, 3, 2, 1, 0].map((k) => [k * 26, -156 + w(k / 5)])], mix(SK, '#2fa07a', done), NV, 5); if (done > 0.5) line(c, [[42, -194 + w(0.3)], [60, -176 + w(0.5)], [92, -212 + w(0.7)]], '#ffffff', 11); }); };
  for (let i = -1; i < 4; i++) { const x = i * P - (o % P) + 620; buoy(x, ss(900, 760, x), (i + 2 + Math.floor(o / P)) % 2); }
  // kapal layar
  const X = 900, Y = 800 + 16 * wave(t, 4, 0.1), a = -0.05 + 0.05 * wave(t, 4, 0.35); at(c, X, Y, a, 1, () => { const bl = 26 + 9 * wave(t, 8); line(c, [[0, 20], [0, -560]], NV, 15); path(c, `M16 -540 Q${190 + bl} -330 ${250 + bl * 0.5} -60 L16 -60Z`, '#ffffff'); path(c, `M16 -380 Q${120 + bl} -372 ${178 + bl} -300 L${214 + bl} -200 Q${120 + bl} -270 16 -270Z`, RD); path(c, `M-16 -500 Q-150 ${-300} -210 -70 L-16 -70Z`, SK); for (let i = 1; i < 5; i++) path(c, `M16 ${-540 + i * 96} Q${100 + bl} ${-536 + i * 98} ${60 + i * 42 + bl * 0.7} ${-500 + i * 92}`, null, al(NV, 0.25), 4); poly(c, [[0, -560], [-76, -540 + 6 * wave(t, 10)], [0, -520]], RD); line(c, [[-10, -52], [262, -52]], NV, 11); path(c, 'M-270 -14 L300 -14 Q270 90 180 96 L-180 96 Q-250 70 -270 -14Z', NV); path(c, 'M-268 -14 L298 -14 L290 18 L-262 18Z', CR); path(c, 'M-262 18 L290 18 L286 32 L-258 32Z', RD); for (let i = 0; i < 4; i++) circ(c, -130 + i * 90, 58, 13, SK, CR, 5); }); for (let i = 0; i < 10; i++) { const r = mulberry32(i), u = fr(t * 4 + r()); circ(c, X + 250 - u * 190 - r() * 40, 870 - Math.sin(u * Math.PI) * (40 + r() * 60), 11 * (1 - u), '#ffffff'); } sea(860, 0, '#1f4272'); for (let i = -1; i < 9; i++) { const x = i * 240 - (o % 240) + 100; path(c, `M${x} 940 q30 -18 60 0 q30 18 60 0`, null, al(CR, 0.7), 7); } sea(980, 1, NV);
};
export const Z0526CheckpointRegatta: React.FC = () => <Scene bg={BG} draw={DR} />;
