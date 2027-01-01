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
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const iso = (s: number, ox: number, oy: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** dron kecil membina paus voksel; voksel turun, paus lengkap. Teknik: voxel. */
const VX = (() => { const o: any[] = [], K = { b: '#3a86e0', d: '#2a62b8', w: '#f4f8ff', p: '#ff9ac0', k: '#14223a' } as any; for (let x = 0; x < 18; x++) for (let y = 0; y < 7; y++) for (let z = 0; z < 7; z++) { const cx = (x - 10.5) / 7.2, cy = (y - 3) / 3.5, cz = (z - 2.6) / 3.3, tail = x < 4; let on = cx * cx + cy * cy + cz * cz < 1.02, k = z < 2 ? 'w' : z > 4 ? 'd' : 'b'; if (tail) { on = (Math.abs(y - 3) <= (x === 0 ? 3 : x === 1 ? 2 : 1)) && z === (x < 2 ? 5 : x === 2 ? 4 : 4) || (x === 3 && Math.abs(y - 3) <= 1 && (z === 3 || z === 4)); k = 'd'; } if (!on) continue; if (!tail) { const c2 = (a: number, b: number, d: number) => ((a - 10.5) / 7.2) ** 2 + ((b - 3) / 3.5) ** 2 + ((d - 2.6) / 3.3) ** 2 < 1.02; if (c2(x + 1, y, z) && c2(x, y + 1, z) && c2(x, y, z + 1)) continue; } if (x === 14 && (y === 5 || y === 6) && z === 3) k = 'k'; if (x === 15 && y >= 4 && z === 2) k = 'p'; o.push([x, y, z, K[k]]); } for (const [x, z] of [[10, 1], [9, 1], [8, 0]]) o.push([x, 7, z, K.d]); return o.sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2]); })();
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#bfe8ff', [0.5, '#e8f8ff'], '#ffd8e6')); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .52);
  const I = iso(40, 960, 560), sea = iso(40, 960, 560); for (let s = -26; s <= 26; s++) for (let d = -26; d <= 26; d++) { if ((s + d) % 2) continue; const x = (s + d) / 2, y = (s - d) / 2, P = sea(x * 2, y * 2, 0); if (P[0] < -90 || P[0] > W + 90 || P[1] < 560 - 130 || P[1] > H + 130) continue; const h = 0.5 * Math.sin(TAU * (t * 2 + x / 7)) + 0.35 * Math.sin(TAU * (t * 1 - y / 6)), e = clamp((P[1] - 430) / 90); if (e < 0.5 && mulberry32(x * 91 + y * 7 + 900)() > e * 2) continue; const A = (a: number, b: number, z: number) => sea(x * 2 + a * 2, y * 2 + b * 2, z + h - 2.2), K = mix('#3a9ae0', '#8ad8f8', clamp(0.5 + h * 0.6)); poly(c, [A(0, 1, 0), A(1, 1, 0), A(1, 1, -2), A(0, 1, -2)], mix(K, '#1a4a9a', 0.35)); poly(c, [A(1, 0, 0), A(1, 1, 0), A(1, 1, -2), A(1, 0, -2)], mix(K, '#1a4a9a', 0.5)); poly(c, [A(0, 0, 0), A(1, 0, 0), A(1, 1, 0), A(0, 1, 0)], K, al('#ffffff', 0.2), 1.5); }
  const bob = 0.5 * wave(t, 2), n = VX.length, cub = (x: number, y: number, z: number, k: string) => { const A = (a: number, b: number, d: number) => I(x - 9 + a, y - 3 + b, z + d); poly(c, [A(0, 1, 0), A(1, 1, 0), A(1, 1, 1), A(0, 1, 1)], mix(k, '#1a2a5a', 0.2), mix(k, '#1a2a5a', 0.34), 1.5); poly(c, [A(1, 0, 0), A(1, 1, 0), A(1, 1, 1), A(1, 0, 1)], mix(k, '#1a2a5a', 0.38), mix(k, '#1a2a5a', 0.5), 1.5); poly(c, [A(0, 0, 1), A(1, 0, 1), A(1, 1, 1), A(0, 1, 1)], mix(k, '#ffffff', 0.2), mix(k, '#ffffff', 0.4), 1.5); }; VX.forEach(([x, y, z, k], i) => { const o = (z * 0.6 + x * 0.14) / 7 + mulberry32(i)() * 0.05, a = 0.03 + o * 0.4, b = 0.72 + o * 0.16, u = clamp((t - a) / 0.09), v = clamp((t - b) / 0.08), f = (1 - u) ** 2 * 11 + v * v * 12; if (u <= 0 || v >= 1) return; const tw = x < 3 ? 0.9 * Math.sin(TAU * t * 4) * (3 - x) * 0.3 * ss(0.45, 0.5, t) * (1 - ss(0.68, 0.72, t)) : 0; c.globalAlpha = Math.min(1, u * 4, (1 - v) * 3); cub(x, y, z + bob + f + tw, k); c.globalAlpha = 1; }); void n;
  const sp = ss(0.46, 0.5, t) * (1 - ss(0.66, 0.7, t)); if (sp > 0) for (let i = 0; i < 22; i++) { const r = mulberry32(i), u = fr(t * 8 + r()), a = r() * TAU, rd = u * 2.4; cub(11 + Math.cos(a) * rd, 3 + Math.sin(a) * rd, 6.2 + bob + 5.5 * u * (1.6 - u) * sp * 1.3, i % 3 ? '#c8f0ff' : '#ffb8d4'); }
  for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU + TAU * t, p = I(Math.cos(a) * 9.5, Math.sin(a) * 6, 12 + 1.2 * wave(t, 3, i / 7)), X = p[0], Y = p[1]; const q = fr(t * 8 + i / 7), wk = t < 0.42 || t > 0.7; if (wk) { const g = t < 0.42 ? 20 + q * 80 : 100 - q * 80, k = ['#3a86e0', '#f4f8ff', '#ff9ac0'][i % 3]; rr(c, X - 11, Y + g, 22, 22, 3, al(k, Math.sin(q * Math.PI))); } rr(c, X - 25, Y - 12, 50, 24, 8, '#ffffff', '#2a4a8a', 3.5); circ(c, X, Y + 2, 6, '#ff7ab0'); for (const s of [-1, 1]) { line(c, [[X + s * 24, Y - 6], [X + s * 46, Y - 13]], '#2a4a8a', 5); ell(c, X + s * 46, Y - 18, 25 * Math.abs(Math.cos(TAU * (t * 70 + i * 0.1))) + 5, 4, 0, al('#2a4a8a', 0.6)); } }
};
export const Z0595VoxelWhale: React.FC = () => <Scene bg={BG} draw={DR} />;
