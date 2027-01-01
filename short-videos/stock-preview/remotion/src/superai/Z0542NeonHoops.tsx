import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** bola melompat melalui gelang neon; bola melantun, gelang menyala. Teknik: neon. */
const nl = (c: any, p: any[], h: string, a: number, w: number) => { line(c, p, al(h, 0.1 * a), w * 6); line(c, p, al(h, 0.22 * a), w * 3); line(c, p, mix('#241a38', h, a), w); line(c, p, al('#ffffff', 0.85 * a), w * 0.36); };
const BG = (c: any) => { fill(c, rad(c, 960, 430, 1150, '#1c0f3a', [0.6, '#0c071c'], '#040208')); };
const HC = ['#ff4fa8', '#b8ff3a', '#3fc8ff'];
const DR = (c: any, t: number) => {
  const F = 900, CY = 430, P = (x: number, y: number, z: number) => [960 + (x * F) / z, CY - (y * F) / z], SP = 4, off = t * 6, cam = off * SP; const gl = (z: number) => clamp(1.15 - z / 30); for (let i = 0; i < 16; i++) { const z = ((i * 2 - fr(cam / 2) * 2 + 32) % 32) + 1.1; line(c, [P(-14, -2, z), P(14, -2, z)], al('#7a4ad0', 0.55 * gl(z)), 24 / z + 0.6); } for (let i = -7; i <= 7; i++) line(c, [P(i * 2, -2, 1.3), P(i * 2, -2, 32)], al('#7a4ad0', 0.3), 2);
  // bola di z tetap=5; gelang bergerak ke arah kamera; lompatan disegerakkan
  const BZ = 5, u = fr(off), n = Math.floor(off), hx = (k: number) => 1.5 * Math.sin((((k % 6) + 6) % 6) * (TAU / 6)), hy = (k: number) => 0.9 + 0.5 * Math.cos((((k % 6) + 6) % 6) * (TAU / 3)); const bx = lerp(hx(n), hx(n + 1), ss(0, 1, u)), ap = u < 0.5 ? n : n + 1; const qh = 1 - Math.abs(u < 0.5 ? u * 2 : (1 - u) * 2); const pk = hy(ap), by = -1.55 + (pk + 1.55) * (1 - qh * qh); const R: any[] = []; for (let k = -1; k < 8; k++) { const z = BZ + (k - u) * SP; if (z > 0.9) R.push([z, n + k]); } R.sort((a, b) => b[0] - a[0]);
  const hoop = (z: number, k: number, half: number) => { const id = ((k % 3) + 3) % 3, hit = k === n || k === n + 1 ? Math.exp(-(((z - BZ) / 0.9) ** 2)) * (z < BZ + 0.3 ? 1 : 0.3) : 0, a = Math.min(1, gl(z) + hit) * clamp((z - 0.9) * 1.4), p: any[] = [], rd = 1.02; for (let i = 0; i <= 30; i++) { const q = (half ? 0 : Math.PI) + (i / 30) * Math.PI; p.push(P(hx(k) + Math.cos(q) * rd, hy(k) + Math.sin(q) * rd, z + (half ? 0.0 : 0))); } nl(c, p, HC[id], a, 46 / z * (1 + hit * 0.5)); if (!half) { const b = P(hx(k), hy(k) - rd, z), f = P(hx(k), -2, z); line(c, [b, f], al('#8a7ab8', 0.8 * a), 20 / z); ell(c, f[0], f[1], 280 / z, 70 / z, 0, al(HC[id], 0.25 * a)); } if (hit > 0.15 && half) for (let i = 0; i < 12; i++) { const q = (i / 12) * TAU, r = rd + 0.4 * (1 - hit) + 0.14, e = P(hx(k) + Math.cos(q) * r, hy(k) + Math.sin(q) * r, z), f = P(hx(k) + Math.cos(q) * (r + 0.2), hy(k) + Math.sin(q) * (r + 0.2), z); line(c, [e, f], al('#ffffff', hit), 5); } };
  R.filter((r) => r[0] >= BZ).forEach(([z, k]) => { hoop(z, k, 1); hoop(z, k, 0); }); const sb = P(bx, -2, BZ); ell(c, sb[0], sb[1], 70, 18, 0, al('#ffffff', 0.2)); for (let g = 9; g > 0; g--) { const o2 = off - g * 0.035, u2 = fr(o2), n2 = Math.floor(o2), x2 = lerp(hx(n2), hx(n2 + 1), ss(0, 1, u2)), q2 = 1 - Math.abs(u2 < 0.5 ? u2 * 2 : (1 - u2) * 2), y2 = -1.55 + (hy(u2 < 0.5 ? n2 : n2 + 1) + 1.55) * (1 - q2 * q2), p = P(x2, y2, BZ - g * 0.14 * 0.5); circ(c, p[0], p[1], 64 * (1 - g / 12), al('#fff0a0', 0.1)); } const b = P(bx, by, BZ); glow(c, b[0], b[1], 190, '#fff0a0', 0.75); nl(c, Array.from({length: 33}, (_, i) => [b[0] + Math.cos((i / 32) * TAU) * 58, b[1] + Math.sin((i / 32) * TAU) * 58]), '#ffe86a', 1, 9); for (let i = 0; i < 2; i++) ell(c, b[0], b[1], 58 * Math.abs(Math.cos(TAU * t * 6 + i * 1.57)), 58, 0.4, null, al('#ffe86a', 0.7), 4); R.filter((r) => r[0] < BZ).forEach(([z, k]) => { hoop(z, k, 1); hoop(z, k, 0); });
};
export const Z0542NeonHoops: React.FC = () => <Scene bg={BG} draw={DR} />;
