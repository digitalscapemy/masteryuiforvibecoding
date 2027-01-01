import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
type V3 = [number, number, number];
type Face = {p: V3[]; c: string; e?: number; s?: number};
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Lukis f pada resolusi rendah + kabur, kemudian besarkan: glow / bayang / fokus lembut yang murah. */
const soft = (c: C2, f: (o: C2) => void, blur = 3, q = 4, op: GlobalCompositeOperation = 'source-over', a = 1) => {
  const o = document.createElement('canvas'); o.width = W / q; o.height = H / q; const x = o.getContext('2d', {willReadFrequently: true})!; x.scale(1 / q, 1 / q); x.lineCap = x.lineJoin = 'round'; f(x);
  c.save(); c.globalCompositeOperation = op; c.globalAlpha = a; c.imageSmoothingQuality = 'high';
  if (blur) { const b = document.createElement('canvas'); b.width = o.width; b.height = o.height; const y = b.getContext('2d', {willReadFrequently: true})!; y.filter = `blur(${blur}px)`; y.drawImage(o, 0, 0); c.drawImage(b, 0, 0, W, H); } else c.drawImage(o, 0, 0, W, H);
  c.restore();
};
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };
const rz = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k - p[1] * s, p[0] * s + p[1] * k, p[2]]; };
const mv = (x: number, y: number, z: number, s = 1) => (p: V3): V3 => [p[0] * s + x, p[1] * s + y, p[2] * s + z];
/** Ubah kedudukan mesh; fungsi dijalankan dari kiri ke kanan. */
const tf = (m: Face[], ...fs: ((p: V3) => V3)[]): Face[] => m.map((q) => ({...q, p: q.p.map((v) => fs.reduce((a, f) => f(a), v))}));
/** Jasad putaran: profil [jejari, tinggi] dari bawah ke atas. */
const lathe = (pr: number[][], n: number, col: (i: number, j: number) => string, a0 = 0, a1 = TAU): Face[] => { const o: Face[] = []; for (let j = 0; j < pr.length - 1; j++) for (let i = 0; i < n; i++) { const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n, [r0, y0] = pr[j], [r1, y1] = pr[j + 1]; const p: V3[] = [[r0 * Math.cos(a), y0, r0 * Math.sin(a)], [r1 * Math.cos(a), y1, r1 * Math.sin(a)], [r1 * Math.cos(b), y1, r1 * Math.sin(b)], [r0 * Math.cos(b), y0, r0 * Math.sin(b)]]; o.push({p: r0 < 1e-6 ? [p[0], p[1], p[2]] : r1 < 1e-6 ? [p[0], p[1], p[3]] : p, c: col(i, j)}); } return o; };
const ball = (r: number, n: number, col: (i: number, j: number) => string): Face[] => lathe(Array.from({length: n + 1}, (_, j) => { const a = -Math.PI / 2 + (Math.PI * j) / n; return [Math.max(0, r * Math.cos(a)), r * Math.sin(a)]; }), n * 2, col);
const box = (x: number, y: number, z: number, w: number, h: number, d: number, col: string | string[]): Face[] => { const a = x - w / 2, b = x + w / 2, e = y, f = y + h, g = z - d / 2, k = z + d / 2; const q: V3[][] = [[[a, e, k], [b, e, k], [b, f, k], [a, f, k]], [[b, e, g], [a, e, g], [a, f, g], [b, f, g]], [[b, e, k], [b, e, g], [b, f, g], [b, f, k]], [[a, e, g], [a, e, k], [a, f, k], [a, f, g]], [[a, f, k], [b, f, k], [b, f, g], [a, f, g]], [[a, e, g], [b, e, g], [b, e, k], [a, e, k]]]; return q.map((p, i) => ({p, c: typeof col === 'string' ? col : col[i % col.length]})); };
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
type Cam = {x: number; y: number; s: number; rx: number; ry?: number; d?: number};
const cam3 = (k: Cam) => { const a = ry(k.ry ?? 0), b = rx(k.rx), d = k.d ?? 12; return (p: V3): V3 => { const q = b(a(p)), f = d / (d - q[2]); return [k.x + q[0] * k.s * f, k.y - q[1] * k.s * f, q[2]]; }; };
/** Lukis mesh: susun ikut kedalaman, cahaya Lambert + kilauan. */
const draw3 = (c: C2, m: Face[], k: Cam, o: {l?: V3; amb?: number; spec?: number; cull?: boolean; dark?: string; edge?: string} = {}) => {
  const view = (p: V3) => rx(k.rx)(ry(k.ry ?? 0)(p)), d = k.d ?? 12, l = nrm(o.l ?? [-0.5, 0.9, 0.7]), hv = nrm([l[0], l[1], l[2] + 1]), amb = o.amb ?? 0.42, dk = rgb(o.dark ?? '#1a1030');
  const q: {z: number; s: number[][]; f: string}[] = [];
  for (const f of m) {
    const v = f.p.map(view), e1: V3 = [v[1][0] - v[0][0], v[1][1] - v[0][1], v[1][2] - v[0][2]], z2 = v[v.length - 1], e2: V3 = [z2[0] - v[0][0], z2[1] - v[0][1], z2[2] - v[0][2]];
    let n = nrm(crs(e1, e2)); const g: V3 = [0, 0, 0]; v.forEach((p) => { g[0] += p[0] / v.length; g[1] += p[1] / v.length; g[2] += p[2] / v.length; });
    if (n[0] * -g[0] + n[1] * -g[1] + n[2] * (d - g[2]) < 0) { if (o.cull) continue; n = [-n[0], -n[1], -n[2]]; }
    const df = Math.max(0, n[0] * l[0] + n[1] * l[1] + n[2] * l[2]), sp = Math.pow(Math.max(0, n[0] * hv[0] + n[1] * hv[1] + n[2] * hv[2]), 40) * (f.s ?? o.spec ?? 0.3) * 255, i = f.e ?? Math.min(1.12, amb + df * (1.06 - amb) + 0.06), b = rgb(f.c);
    q.push({z: g[2], s: v.map((p) => { const w = d / (d - p[2]); return [k.x + p[0] * k.s * w, k.y - p[1] * k.s * w]; }), f: `rgb(${b.map((x, j) => Math.min(255, Math.round(dk[j] * (1 - Math.min(1, i)) * 0.5 + x * i + (f.e ? 0 : sp)))).join(',')})`});
  }
  q.sort((a, b) => a.z - b.z); c.lineWidth = 0.7;
  for (const f of q) { c.beginPath(); f.s.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fillStyle = f.f; c.strokeStyle = o.edge ?? f.f; c.fill(); c.stroke(); }
};
/** Bayang mesh pada lantai y = g, lembut. */
const shade3 = (c: C2, m: Face[], k: Cam, a = 0.35, g = 0, l: V3 = [-0.5, 0.9, 0.7], col = '#1a1030', blur = 3) => soft(c, (o) => { const pr = cam3(k); o.fillStyle = col; o.beginPath(); for (const f of m) { const s = f.p.map((p) => { const u = (p[1] - g) / l[1]; return pr([p[0] - l[0] * u, g, p[2] - l[2] * u]); }); let ar = 0; s.forEach((p, i) => { const b = s[(i + 1) % s.length]; ar += p[0] * b[1] - b[0] * p[1]; }); if (ar < 0) s.reverse(); s.forEach((p, i) => (i ? o.lineTo(p[0], p[1]) : o.moveTo(p[0], p[1]))); o.closePath(); } o.fill(); }, blur, 4, 'source-over', a);

/** bungkusan beredar antara patung haiwan dalam bulatan; bungkusan melompat, balutan berkurang */
const el = (r: number, sx: number, sy: number, sz: number, x: number, y: number, z: number, k: string, n = 7): Face[] => tf(ball(r, n, () => k), (p) => [p[0] * sx + x, p[1] * sy + y, p[2] * sz + z]); const AN = (k: string, b: string, ear: number, d: string): Face[] => [...el(0.52, 1, 1.05, 0.9, 0, 0.52, 0, k), ...el(0.36, 0.95, 1, 0.5, 0, 0.5, 0.3, b), ...el(0.46, 1.08, 0.95, 0.95, 0, 1.36, 0.04, k), ...el(0.17, 1.2, 0.85, 1, 0, 1.24, 0.43, b, 5), ...el(0.065, 1.2, 0.9, 1, 0, 1.3, 0.6, d, 4), ...[-1, 1].flatMap((s) => [...el(0.055, 1, 1.15, 1, s * 0.19, 1.46, 0.43, '#1f1726', 4), ...(ear === 0 ? el(0.17, 1, 1, 0.6, s * 0.36, 1.74, 0, k, 5) : ear === 1 ? [...el(0.14, 0.8, 2.7, 0.6, s * 0.2, 2.06, 0, k, 6), ...el(0.09, 0.7, 2.6, 0.5, s * 0.2, 2.05, 0.06, b, 5)] : ear === 2 ? tf(lathe([[0.18, 0], [0, 0.36]], 5, () => k), rz(-s * 0.3), mv(s * 0.27, 1.66, 0)) : el(0.3, 0.35, 1, 1, s * 0.56, 1.38, -0.05, k, 6)), ...el(0.17, 1, 0.9, 1.7, s * 0.3, 0.16, 0.48, k, 5), ...el(0.14, 0.9, 0.9, 1.7, s * 0.46, 0.66, 0.26, k, 5)])], KN: [string, string, number, string][] = [['#b9794a', '#f0d0a4', 0, '#3a2018'], ['#f4f0ea', '#f7b8c6', 1, '#e8708a'], ['#f2994a', '#fff0dc', 2, '#3a2018'], ['#8fa3b8', '#dfe8f0', 3, '#4a5a6a'], ['#e9c46a', '#fff3d0', 0, '#3a2018'], ['#7a6a8a', '#e0d4ec', 2, '#e8708a'], ['#9ad0b4', '#e6f7ec', 1, '#3a5a4a'], ['#e88a9a', '#ffe0e6', 0, '#7a2a3a']], MS = KN.map((q) => AN(...q));
const PC = ['#e8413c', '#3f8fd8', '#f5bb38', '#8f5fd8', '#3fb58a', '#e8413c', '#3f8fd8', '#f5bb38'], BX = (s: number, k: string): Face[] => [...box(0, 0, 0, s, s * 0.78, s, k), ...box(0, -0.005, 0, s * 0.18, s * 0.79, s * 1.02, '#fff6e6'), ...box(0, -0.005, 0, s * 1.02, s * 0.79, s * 0.18, '#fff6e6'), ...[-1, 1].flatMap((q) => el(s * 0.16, 1.3, 0.7, 0.7, q * s * 0.19, s * 0.88, 0, '#fff6e6', 5))];
export const C0881PassParcel: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #fbe7cf,1 #f2c6a8')); const k: Cam = {x: 960, y: 560, s: 110, rx: 0.66, ry: -0.35, d: 46}, pj = cam3(k), disc = (r: number, f: string) => L(c, arr(72, (i) => pj([r * Math.cos((i * TAU) / 72), 0, r * Math.sin((i * TAU) / 72)])), '', 0, true, f); soft(c, (o) => E(o, 970, 590, 630, 420, '#8a4a30'), 6, 6, 'source-over', 0.35); disc(5.5, '#f6efe2'); disc(5.25, '#2f9a98'); disc(4.9, '#f6efe2'); disc(4.65, '#3fb0aa'); disc(2.3, '#f6efe2'); disc(2.1, '#f5a46a'); for (let i = 0; i < 24; i++) { const a = (i * TAU) / 24, p = pj([5.08 * Math.cos(a), 0, 5.08 * Math.sin(a)]); P(c, star(p[0], p[1], 15, 7), '#f5a46a'); } for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8, p = (r: number, b: number) => pj([r * Math.cos(b), 0, r * Math.sin(b)]); L(c, [p(0.3, a), p(1.9, a - 0.15), p(2.0, a), p(1.9, a + 0.15)], '', 0, true, i % 2 ? '#f6efe2' : '#2f9a98'); }
    const s = mod(t) * 8, n = Math.floor(s + 1e-9) % 8, f = s - Math.floor(s + 1e-9), e = sm(0.42, 0.98, f), A: Face[] = [], R = 3.55; MS.forEach((m, i) => { const a = (i * TAU) / 8 + Math.PI / 2, near = i === n ? 1 - sm(0.4, 0.6, f) : i === (n + 1) % 8 ? sm(0.7, 1, f) : 0, b = 0.06 * Math.abs(wave(t, 8, i * 0.125)); A.push(...tf(m, (p) => [p[0], p[1] * (1 + b - near * 0.05), p[2]], rx(0.16 * near), rz(0.07 * wave(t, 4, i * 0.25)), ry(Math.PI + Math.PI / 2 - a), mv(R * Math.cos(a), 0, R * Math.sin(a)))); }); const a0 = (n * TAU) / 8 + Math.PI / 2, aa = a0 + (e * TAU) / 8, pr = 2.62, sz = lerp(1.5, 0.62, n / 7), nx = lerp(1.5, 0.62, ((n + 1) % 8) / 7), ss = lerp(sz, nx, sm(0.85, 1, f)); A.push(...tf(BX(ss, PC[f > 0.92 ? (n + 1) % 8 : n]), rx(Math.sin(e * Math.PI) * 0.5), ry(-aa + e * 1.2), mv(pr * Math.cos(aa), 0.06 + Math.sin(e * Math.PI) * 1.5, pr * Math.sin(aa))));
    shade3(c, A, k, 0.3, 0, [-0.4, 0.95, -0.25], '#3a1a2a', 2); draw3(c, A, k, {spec: 0.05, amb: 0.56, dark: '#4a2030', l: [-0.5, 0.75, 0.7]}); const q = pj([pr * Math.cos(a0), 0.7, pr * Math.sin(a0)]), g = clamp((f - 0.02) / 0.4); if (g < 1) for (let i = 0; i < 12; i++) { const b = i * 2.4, d = 26 + g * (90 + (i % 4) * 22); at(c, q[0] + d * Math.cos(b), q[1] - 20 + d * 0.8 * Math.sin(b) + g * g * 60, b + g * 4, 1 - g, 1 - g, () => P(c, 'M-20 -12L6 -18L22 2L4 16L-16 10Z', PC[(n + 7) % 8])); } const r = mulberry32(3); for (let i = 0; i < 26; i++) { const x = r() * W, y = r() * H; if (Math.hypot((x - 960) / 720, (y - 560) / 500) < 1) continue; const z = r() * 6 + t * TAU * (i % 2 ? 1 : -1); at(c, x, y, z, 1, 1, () => (i % 3 ? B(c, -18, -5, 36, 10, 5, PC[i % 5]) : P(c, star(0, 0, 18, 8), PC[i % 5]))); } grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
