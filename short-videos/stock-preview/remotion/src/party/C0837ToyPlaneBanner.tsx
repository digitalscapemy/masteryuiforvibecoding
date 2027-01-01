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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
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

/** kapal terbang mainan menarik rantaian bendera; terbang, baling-baling berputar, awan lalu */
const PL: Face[] = (() => { const o: Face[] = [], body = lathe([[0, -1.9], [0.14, -1.85], [0.24, -1.5], [0.42, -0.6], [0.6, 0.4], [0.62, 0.9], [0.5, 1.25], [0.3, 1.42], [0, 1.46]], 26, (i, j) => (j === 5 ? '#fff3dc' : j > 5 ? '#ffc93a' : '#ec4b3c')); o.push(...tf(body, rz(-Math.PI / 2))); const wing = (x: number, y: number, l: number, w: number, k: string) => { const n = 9; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.PI * i) / n; void a; } return tf(box(x, y, 0, w, 0.13, l, k)); }; o.push(...wing(0.35, 0.05, 4.2, 0.95, '#fff3dc'), ...wing(0.35, 0.95, 3.7, 0.85, '#ec4b3c'), ...wing(-1.6, 0.1, 1.5, 0.5, '#ffc93a')); for (const s of [-1, 1]) { o.push(...box(0.1, 0.18, s * 1.5, 0.08, 0.8, 0.08, '#b9783a'), ...box(0.6, 0.18, s * 1.5, 0.08, 0.8, 0.08, '#b9783a'), ...tf(lathe([[0, -0.08], [0.26, -0.08], [0.26, 0.08], [0, 0.08]], 16, (i, j) => (j === 1 ? '#3a3550' : '#8a86a8')), rx(Math.PI / 2), mv(0.5, -0.78, s * 0.5)), ...box(0.5, -0.78, s * 0.45, 0.08, 0.4, 0.06, '#b9783a')); } o.push(...box(-1.62, 0.1, 0, 0.5, 0.75, 0.1, '#ec4b3c')); return o; })();
const cloud = (c: C2, x: number, y: number, s: number, sd: number) => { const r = mulberry32(sd), b = arr(7, (i) => [(i - 3) * 62 * s + r() * 20, -Math.sin((i / 6) * Math.PI) * 52 * s - r() * 24 * s, (52 + Math.sin((i / 6) * Math.PI) * 44 + r() * 14) * s]); b.forEach(([a, e, q]) => E(c, x + a, y + e, q, q, '#b4d2ee')); B(c, x - 250 * s, y - 30 * s, 500 * s, 84 * s, 42 * s, '#b4d2ee'); b.forEach(([a, e, q]) => E(c, x + a - 5 * s, y + e - 13 * s, q * 0.94, q * 0.94, '#e3effa')); B(c, x - 240 * s, y - 36 * s, 470 * s, 66 * s, 33 * s, '#e3effa'); b.forEach(([a, e, q]) => E(c, x + a - 12 * s, y + e - 26 * s, q * 0.8, q * 0.8, '#ffffff')); B(c, x - 216 * s, y - 50 * s, 410 * s, 50 * s, 25 * s, '#ffffff'); };
export const C0837ToyPlaneBanner: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #4fb0ea,0.6 #a5dcf7,1 #e9f8fb')); E(c, 300, 220, 420, 420, rg(c, 300, 220, 420, '0 #fff3c0 0.8,1 #fff3c0 0')); const wr = (x: number, v: number) => mod(x - t * 2500 * v, 2500) - 290;
    [[200, 360, 0.6, 1, 3], [1100, 250, 0.5, 1, 4], [1900, 420, 0.65, 1, 5]].forEach(([x, y, s, v, q]) => { c.globalAlpha = 0.75; cloud(c, wr(x, v), y, s, q); }); c.globalAlpha = 1; cloud(c, wr(700, 1), 980, 1.5, 8); cloud(c, wr(1900, 1), 1010, 1.7, 9);
    const bob = 18 * wave(t, 2), X = 1330, Y = 600 + bob, k: Cam = {x: X, y: Y, s: 105, rx: 0.3, ry: -0.42, d: 14}, tail = cam3(k)([-1.95, 0.1, 0]), rope = (d: number) => [tail[0] - d, tail[1] + 24 * (d / 900) * Math.sin(TAU * (d / 620 - t * 4)) * 1.9 + d * 0.05 + bob * -0.4 * (d / 900)];
    L(c, arr(70, (i) => rope(i * 17)), '#7a4a2a', 5); for (let i = 0; i < 9; i++) { const a = rope(90 + i * 118), b = rope(90 + i * 118 + 98), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], w = 12 * Math.sin(TAU * (i * 0.19 - t * 4)), q = ['#ec4b3c', '#ffc93a', '#fff3dc', '#3f8fd9'][i % 4]; L(c, [a, b, [m[0] - 10 + w, m[1] + 124]], '', 0, true, lg(c, a[0], 0, b[0], 0, `0 ${mix(q, '#ffffff', 0.25)},1 ${mix(q, '#3a1a3a', 0.22)}`)); E(c, m[0], m[1] + 40, 15, 15, i % 2 ? '#ffffffcc' : '#ffffff88'); }
    const pl = tf(PL, rx(0.1 * wave(t, 2, 0.2)), rz(0.05 * wave(t, 2, 0.3))); draw3(c, pl, k, {spec: 0.35, amb: 0.5, dark: '#5a2050', l: [-0.4, 0.9, 0.6]}); const pr = cam3(k), hub = pr([1.52, 0.02 + 0.07 * wave(t, 2, 0.3), 0]), pa = TAU * t * 50; for (let j = 0; j < 5; j++) at(c, hub[0], hub[1], -0.02, 0.5, 1, () => { const a = pa - j * 0.14; c.strokeStyle = al('#8a5a2a', 0.5 - j * 0.09); c.lineWidth = 24; c.beginPath(); c.moveTo(-118 * Math.cos(a), -118 * Math.sin(a)); c.lineTo(118 * Math.cos(a), 118 * Math.sin(a)); c.stroke(); }); E(c, hub[0], hub[1], 62, 122, '#ffffff22'); E(c, hub[0] + 4, hub[1], 15, 19, rg(c, hub[0], hub[1], 20, '0 #fff3dc,1 #d98a2a'));
    cloud(c, wr(1500, 2), 1040, 1.1, 21); cloud(c, wr(300, 2), 1100, 1.3, 22); grain(c, 0.035);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
