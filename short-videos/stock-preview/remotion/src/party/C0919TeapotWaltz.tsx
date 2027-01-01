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
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
/** Tiub sepanjang laluan 3D. */
const tube = (path: V3[], r: number | ((i: number) => number), n: number, col: (i: number, j: number) => string, closed = false): Face[] => { const m = path.length, ring: V3[][] = path.map((p, i) => { const a = path[closed ? (i - 1 + m) % m : Math.max(0, i - 1)], b = path[closed ? (i + 1) % m : Math.min(m - 1, i + 1)], t = nrm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), u0: V3 = Math.abs(t[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0], u = nrm(crs(t, u0)), v = crs(t, u), q = typeof r === 'number' ? r : r(i); return Array.from({length: n}, (_, j) => { const k = (TAU * j) / n, cs = Math.cos(k) * q, sn = Math.sin(k) * q; return [p[0] + u[0] * cs + v[0] * sn, p[1] + u[1] * cs + v[1] * sn, p[2] + u[2] * cs + v[2] * sn] as V3; }); }); const o: Face[] = []; for (let i = 0; i < (closed ? m : m - 1); i++) for (let j = 0; j < n; j++) o.push({p: [ring[i][j], ring[(i + 1) % m][j], ring[(i + 1) % m][(j + 1) % n], ring[i][(j + 1) % n]], c: col(i, j)}); return o; };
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

/** teko dan cawan berdansa waltz; berputar mengelilingi satu sama lain */
const PT = (i: number, j: number, n: number, m: number) => { const u = (i / n) * 6, v = j / m, a = mod(u) - 0.5, d = Math.hypot(a * 1.5, (v - 0.5) * 1.7); return d < 0.13 ? '#1f49b0' : d < 0.24 ? '#ffffff' : d < 0.32 || (d < 0.52 && Math.abs(Math.sin(Math.atan2((v - 0.5) * 1.7, a * 1.5) * 4)) > 0.72) ? '#2f5fd0' : v < 0.1 || v > 0.92 ? '#1f49b0' : '#f7faff'; }; const cv = (pr: number[][], m: number) => arr(m + 1, (i) => { const u = (i / m) * (pr.length - 1), a = Math.min(pr.length - 2, Math.floor(u)), f = u - a, g = (k: number) => pr[clamp(k, 0, pr.length - 1)], h = (x: number) => 0.5 * (2 * g(a)[x] + (-g(a - 1)[x] + g(a + 1)[x]) * f + (2 * g(a - 1)[x] - 5 * g(a)[x] + 4 * g(a + 1)[x] - g(a + 2)[x]) * f * f + (-g(a - 1)[x] + 3 * g(a)[x] - 3 * g(a + 1)[x] + g(a + 2)[x]) * f ** 3); return [Math.max(0, h(0)), h(1)]; });
const TP: Face[] = [...lathe([[0, 0], [0.55, 0], [0.5, 0.12]], 44, () => '#1f49b0'), ...lathe(cv([[0.5, 0.12], [1.0, 0.5], [1.15, 1.0], [0.95, 1.5], [0.6, 1.74]], 22), 60, (i, j) => PT(i, j, 60, 22)), ...lathe(cv([[0.62, 1.76], [0.5, 1.94], [0.22, 2.06], [0.08, 2.1]], 8), 44, (i, j) => (j === 1 || j === 2 ? '#1f49b0' : i % 11 < 2 && j < 7 ? '#2f5fd0' : '#f7faff')), ...tf(ball(0.13, 7, () => '#e0b04a'), mv(0, 2.2, 0)), ...tube(arr(16, (i) => { const u = i / 15; return [0.95 + 0.95 * u, 0.72 + 1.0 * u * u + 0.14 * Math.sin(u * 3), 0] as V3; }), (i) => 0.25 - i * 0.0095, 14, (i) => (i > 12 ? '#e0b04a' : i % 5 === 2 ? '#2f5fd0' : '#f7faff')), ...tube(arr(20, (i) => { const a = 1.9 + (i * 2.5) / 19; return [-0.98 + 0.56 * Math.cos(a), 1.02 + 0.56 * Math.sin(a), 0] as V3; }), 0.09, 10, (i) => (i % 6 < 2 ? '#1f49b0' : '#f7faff'))]; const CUP: Face[] = [...lathe([[0, 0.04], [0.9, 0.06], [1.08, 0.17], [1.05, 0.2], [0.5, 0.11], [0, 0.11]], 48, (i, j) => (j === 1 || j === 2 ? (i % 8 < 4 ? '#1f49b0' : '#f7faff') : '#f7faff')), ...lathe(cv([[0.34, 0.1], [0.42, 0.24], [0.7, 0.6], [0.82, 1.06]], 16), 54, (i, j) => PT(i, j, 54, 16)), ...lathe([[0.82, 1.06], [0.77, 1.06], [0.64, 0.62], [0, 0.6]], 44, (i, j) => (j === 0 ? '#e0b04a' : j === 2 ? '#b8682e' : '#ffffff')), ...tube(arr(16, (i) => { const a = -1.35 + (i * 2.7) / 15; return [0.76 + 0.3 * Math.cos(a), 0.66 + 0.3 * Math.sin(a), 0] as V3; }), 0.065, 9, () => '#1f49b0')];
export const C0919TeapotWaltz: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #e6edfa,0.5 #cfdcf4,1 #9fb6e4')); c.fillStyle = rg(c, 620, 180, 1000, '0 #ffffff 0.9,1 #ffffff 0'); c.fillRect(0, 0, W, H); const k: Cam = {x: 960, y: 690, s: 148, rx: 0.5, d: 15}, pj = cam3(k); soft(c, (o) => E(o, 980, 730, 850, 400, '#3a559a'), 8, 8, 'source-over', 0.3); const ds = (r: number, f: string) => L(c, arr(80, (i) => pj([r * Math.cos((i * TAU) / 80), 0, r * Math.sin((i * TAU) / 80)])), '', 0, true, f); ds(4.9, '#ffffff'); ds(4.72, '#f4f7ff'); for (let i = 0; i < 48; i++) { const a = (i * TAU) / 48, p = pj([4.52 * Math.cos(a), 0, 4.52 * Math.sin(a)]), q = pj([4.2 * Math.cos(a), 0, 4.2 * Math.sin(a)]), z = pj([4.2 * Math.cos(a + 0.065), 0, 4.2 * Math.sin(a + 0.065)]); E(c, p[0], p[1], 9, 5.5, '#b9c9ee'); L(c, [p, q, z], '#c9d6f4', 3); } for (const r of [3.9, 1.3]) L(c, arr(81, (i) => pj([r * Math.cos((i * TAU) / 80), 0, r * Math.sin((i * TAU) / 80)])), '#c9d6f4', 5); for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; L(c, arr(13, (j) => { const u = j / 12, q = 1.3 + 2.5 * Math.sin((u * Math.PI) / 1), b = a + (u - 0.5) * 0.42; return pj([q * Math.cos(b), 0, q * Math.sin(b)]); }), '#d6e0f7', 4); }
    const A0 = -TAU * t * 2, bt = (p: number) => Math.abs(Math.sin(TAU * (t * 6 + p))), R1 = 1.34, R2 = 1.62, dz = 0.42 * wave(t, 1), A: Face[] = [...tf(TP, rz(-0.1 - 0.04 * wave(t, 6)), ry(-A0 + Math.PI + 0.0), mv(R1 * Math.cos(A0) + dz, 0.16 * bt(0), R1 * Math.sin(A0))), ...tf(CUP, rz(-0.1 - 0.05 * wave(t, 6, 0.2)), ry(-A0 - TAU * t * 4), mv(-R2 * Math.cos(A0) + dz, 0.22 * bt(0.25), -R2 * Math.sin(A0)))]; shade3(c, A, k, 0.36, 0, [-0.45, 0.9, 0.25], '#1f2f6a', 4); c.globalAlpha = 0.1; draw3(c, A.map((f) => ({...f, p: f.p.map((p) => [p[0], -p[1], p[2]] as V3)})), k, {spec: 0, amb: 0.7}); c.globalAlpha = 1; draw3(c, A, k, {spec: 1, amb: 0.56, dark: '#2a3a7a', l: [-0.55, 0.7, 0.7]}); for (let i = 0; i < 40; i++) { const u = i / 40, a = A0 + 0.35 + u * 1.5, p = pj([2.9 * Math.cos(a) + dz, 0.3 + 0.5 * Math.sin(u * 5), 2.9 * Math.sin(a)]), q = pj([-2.9 * Math.cos(a) + dz, 0.5 + 0.4 * Math.sin(u * 5 + 2), -2.9 * Math.sin(a)]), g = (1 - u) * (0.5 + 0.5 * wave(t, 8, i * 0.37)); P(c, star(p[0], p[1], 15 * g, 2.5 * g, 4), '#ffffff'); P(c, star(q[0], q[1], 13 * g, 2.2 * g, 4), '#ffe9b0'); } grain(c, 0.035);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
