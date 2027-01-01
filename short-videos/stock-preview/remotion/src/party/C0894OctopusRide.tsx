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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

/** wahana sotong gergasi; lengan naik turun berputar */
const CAR = (k: string): Face[] => [...lathe([[0, 0], [0.34, 0.02], [0.52, 0.2], [0.56, 0.42], [0.5, 0.42], [0.44, 0.22], [0, 0.16]], 14, (i, j) => (j === 2 ? '#fff0d0' : j > 3 ? '#8a3a2a' : k)), ...tf(lathe([[0.57, 0.4], [0.5, 0.78], [0.3, 0.98], [0, 1.04]], 14, () => mix(k, '#ffffff', 0.15), 2.2, 5.3), ry(0))], CR = ['#1f9a98', '#f2b233', '#e8502e', '#fff0d0'].map(CAR), HEAD: Face[] = [...lathe([[1.15, 0.4], [0.95, 0.9], [0.8, 1.2], [1.1, 1.6], [1.5, 2.3], [1.45, 3.1], [1.0, 3.75], [0.4, 4.05], [0, 4.1]], 28, (i, j) => (j > 3 && (i * 5 + j * 3) % 11 === 0 ? '#ffb27a' : j < 2 ? '#c9481f' : '#ee6a2e')), ...[-1, 1].flatMap((s) => [...tf(ball(0.4, 9, () => '#fff6e0'), mv(s * 0.6, 2.5, 1.2)), ...tf(ball(0.2, 7, () => '#1a2a3a'), mv(s * 0.56, 2.5, 1.5))]), ...tf(tube(arr(12, (i) => { const a = Math.PI + 0.5 + (i * (Math.PI - 1)) / 11; return [0.5 * Math.cos(a), 1.95 + 0.3 * Math.sin(a), 1.42] as V3; }), 0.06, 6, () => '#7a2410'))];
export const C0894OctopusRide: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#f6dfae'); for (let i = 0; i < 18; i++) { const a = -Math.PI + (i * Math.PI) / 18 + (Math.PI / 18) * 2 * t; for (const o of [0, -Math.PI, Math.PI]) P(c, `M960 820L${960 + 1800 * Math.cos(a + o)} ${820 + 1800 * Math.sin(a + o)}L${960 + 1800 * Math.cos(a + o + 0.087)} ${820 + 1800 * Math.sin(a + o + 0.087)}Z`, '#f2c377'); } E(c, 960, 800, 500, 500, '#f0a04b'); E(c, 960, 800, 430, 430, '#f6c26a'); P(c, 'M0 860Q300 780 620 840T1240 830T1920 850V1080H0Z', '#2f8f88'); [[170, 1], [470, 0.7], [1500, 0.8], [1770, 1.1]].forEach(([x, s], i) => { const y = 860; for (let j = 0; j < 6; j++) P(c, `M${x} ${y - 250 * s}L${x - 130 * s + j * 43 * s} ${y - 110 * s}H${x - 87 * s + j * 43 * s}Z`, (i + j) % 2 ? '#fff0d0' : '#c9402a'); for (let j = 0; j < 6; j++) { c.fillStyle = (i + j) % 2 ? '#fff0d0' : '#c9402a'; c.fillRect(x - 116 * s + j * 38.6 * s, y - 110 * s, 39 * s, 130 * s); } const f = 8 * wave(t, 4, i / 4); P(c, `M${x} ${y - 250 * s}v-44l38 ${12 + f}l-38 ${12 - f}`, '#1f6f78', '#1f4a58', 4); }); c.fillStyle = '#1f6f78'; c.fillRect(0, 920, W, 160); P(c, 'M0 930Q960 890 1920 930V1080H0Z', '#1f6f78');
    const k: Cam = {x: 960, y: 880, s: 112, rx: 0.2, d: 18}, rot = -TAU * t * 1, A: Face[] = [...lathe([[2.0, 0], [2.0, 0.28], [1.2, 0.44], [0, 0.44]], 32, (i, j) => (j === 0 ? (i % 2 ? '#fff0d0' : '#1f9a98') : '#f2b233')), ...tf(HEAD, ry(0.16 * wave(t, 1)))]; for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8 + rot, lf = 1.5 + 1.15 * wave(t, 3, (i * 3) / 8), m = 13, pts = arr(m, (j) => { const u = j / (m - 1), q = 0.9 + u * 3.5; return [q, 0.75 + 0.9 * Math.sin(u * Math.PI) + lf * u * u + 0.2 * Math.sin(u * 6 - TAU * t * 3 + i * 2.356) * u, 0] as V3; }); A.push(...tf(tube(pts, (j) => 0.34 - j * 0.019, 9, (p, q) => (q === 7 || q === 6 ? (p % 2 ? '#ffd9a8' : '#ffb27a') : '#ee6a2e')), ry(-a))); const e = pts[m - 1]; A.push(...tf(CR[i % 4], ry(TAU * t * 4 + i), mv(e[0] + 0.2, e[1] - 0.62, 0), ry(-a))); A.push(...tf(lathe([[0.05, 0], [0.05, 0.5]], 6, () => '#1f4a58'), mv(e[0] + 0.2, e[1] - 0.5, 0), ry(-a))); }
    shade3(c, A, k, 0.4, 0, [-0.35, 0.95, -0.1], '#0a2a34', 2); draw3(c, A, k, {spec: 0.05, amb: 0.62, dark: '#3a1020', l: [-0.5, 0.7, 0.7]}); for (let i = 0; i < 26; i++) { const x = (i / 25) * W, y = 950 + 24 * Math.sin((i % 5) / 5 * Math.PI), on = 0.5 + 0.5 * wave(t, 6, i / 3); E(c, x, y, 26, 26, rg(c, x, y, 26, `0 #ffe9a8 ${(0.8 * on).toFixed(3)},1 #ffb03a 0`)); E(c, x, y, 8, 8, mix('#b86a2a', '#fff6d8', on)); } c.strokeStyle = '#fff0d0'; c.lineWidth = 26; c.strokeRect(13, 13, W - 26, H - 26); c.strokeStyle = '#1f4a58'; c.lineWidth = 6; c.strokeRect(34, 34, W - 68, H - 68); grain(c, 0.14);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
