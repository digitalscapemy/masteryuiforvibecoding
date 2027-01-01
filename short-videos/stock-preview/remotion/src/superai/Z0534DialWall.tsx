import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** dinding tombol penala bertumpu ke satu arah; tombol berpusing. Teknik: panel synth. */
const NX = 11, NY = 5;
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#f2e8d2', '#dccdac')); grain(c, 9000, '#8a7a50', 0.12, 2); for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const x = 110 + i * 170, y = 118 + j * 176; for (let k = 0; k <= 10; k++) { const a = Math.PI * 0.75 + (k / 10) * Math.PI * 1.5; line(c, [[x + Math.cos(a) * 64, y + Math.sin(a) * 64], [x + Math.cos(a) * (k % 5 ? 71 : 77), y + Math.sin(a) * (k % 5 ? 71 : 77)]], '#2a2620', k % 5 ? 3 : 5); } } rr(c, 40, 920, 1840, 130, 16, '#1c1a18'); for (const x of [20, 1900]) for (const y of [20, 540, 1060]) { circ(c, x, y, 10, '#a89a78', '#6a5f45', 2); } };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .6);
  const tr = ss(0.08, 0.5, t) * (1 - ss(0.84, 0.98, t)); let er = 0; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const r = mulberry32(j * 17 + i * 5 + 3), x = 110 + i * 170, y = 118 + j * 176, ph = r(), d = (i + j) / 15, k = ss(d * 0.5, d * 0.5 + 0.5, tr), w0 = 0.5 + 0.5 * Math.sin(TAU * (t * (2 + Math.floor(r() * 3)) + ph)), g0 = 0.5 + 0.38 * Math.sin((i / NX) * TAU * 1 + j * 0.5), v = lerp(w0, g0, k) + 0.1 * Math.sin(k * Math.PI) * Math.sin(t * TAU * 9 + ph * 9); er += Math.abs(v - g0) / 55; const a = Math.PI * 0.75 + v * Math.PI * 1.5, big = (i * 3 + j * 5) % 7 === 0, kc = big ? '#f0702a' : (i + j) % 3 === 0 ? '#2a2826' : '#f8f2e2'; c.beginPath(); c.arc(x, y, 54, Math.PI * 0.75, a); paint(c, null, '#f0702a', 8); sh(c, x + 9, y + 15, 56, 52, 0.5, '#3a2f18'); circ(c, x, y, 44, mix(kc, '#000000', 0.32)); circ(c, x, y - 3, 42, rad(c, x - 15, y - 20, 70, mix(kc, '#ffffff', 0.5), [0.5, kc], mix(kc, '#000000', 0.25))); for (let m = 0; m < 20; m++) { const q = a + (m / 20) * TAU; line(c, [[x + Math.cos(q) * 36, y - 3 + Math.sin(q) * 36], [x + Math.cos(q) * 42, y - 3 + Math.sin(q) * 42]], al('#000000', 0.2), 2.5); } line(c, [[x + Math.cos(a) * 15, y - 3 + Math.sin(a) * 15], [x + Math.cos(a) * 36, y - 3 + Math.sin(a) * 36]], kc === '#f8f2e2' ? '#1c1a18' : '#ffffff', 7); const lx = x + 62, ly = y - 66; circ(c, lx, ly, 8, '#1c1a18'); circ(c, lx, ly, 5.5, mix('#4a2010', '#ff8a3a', k)); }
  // paparan gelombang: bising ke sinus bersih
  clip(c, () => { c.beginPath(); c.roundRect(60, 936, 1800, 98, 10); }, () => { fill(c, '#0f0e0d'); for (let i = 0; i < 46; i++) line(c, [[60 + i * 40, 936], [60 + i * 40, 1034]], al('#ff8a3a', 0.09), 1.5); const p: any[] = []; for (let x = 60; x <= 1860; x += 6) { const r = mulberry32(x + Math.floor(fr(t) * 150) * 7); p.push([x, 985 + 34 * Math.sin((x / 1800) * TAU * 6 - TAU * t * 6) * (1 - er * 1.2) + (r() - 0.5) * 92 * Math.min(1, er * 2.4)]); } line(c, p, al('#ff8a3a', 0.3), 11); line(c, p, '#ffb06a', 4.5); });
};
export const Z0534DialWall: React.FC = () => <Scene bg={BG} draw={DR} />;
