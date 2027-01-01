import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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

/** kaktus berpasu menari dengan marakas; goyang pinggul */

export const C0903CactusMaracas: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #ffe2c0,0.6 #fbc69a,1 #f2a882')); c.save(); c.beginPath(); c.roundRect(1180, 110, 560, 640, [280, 280, 20, 20]); c.fillStyle = '#e8946a'; c.fill(); c.beginPath(); c.roundRect(1206, 136, 508, 600, [254, 254, 8, 8]); c.clip(); c.fillStyle = lg(c, 0, 136, 0, 736, '0 #8fd6e8,0.7 #ffe9c8,1 #ffd2a0'); c.fillRect(1206, 136, 508, 600); E(c, 1560, 330, 62, 62, '#fff6d8'); P(c, 'M1180 640Q1320 540 1460 620T1740 590V760H1180Z', '#f0b070'); P(c, 'M1180 690Q1400 620 1740 690V760H1180Z', '#d98a50'); for (const [x, s] of [[1290, 1], [1640, 0.7]]) { B(c, x - 12 * s, 650 - 120 * s, 24 * s, 130 * s, 12 * s, '#5f9a62'); P(c, `M${x} ${650 - 40 * s}h${-34 * s}v${-34 * s}M${x} ${650 - 56 * s}h${32 * s}v${-30 * s}`, null, '#5f9a62', 15 * s); } c.restore(); c.fillStyle = lg(c, 0, 850, 0, H, '0 #e8a070,0.08 #d98a58,1 #b8683e'); c.fillRect(0, 850, W, 230); P(c, `M1140 850H1800L1500 1080H700Z`, '#ffe2b033');
    const k: Cam = {x: 680, y: 905, s: 128, rx: 0.16, ry: 0.16 * wave(t, 2), d: 16}, sw = wave(t, 4), tw = wave(t, 4, 0.25), hop = Math.abs(wave(t, 4, 0.1)) * 0.1; const bd = (p: V3): V3 => { const h = Math.max(0, p[1] - 1.5), b = 0.13 * sw * h * (0.4 + h * 0.13); return [p[0] + b * 1.5, p[1] - b * b * 0.16 + hop, p[2]]; }; const G = (a: number, b: number) => (b % 1 === 0 && Math.floor(a) % 3 === 0 ? '#8fd88a' : '#5cb566'), rib = (pr: number[][], n: number): Face[] => lathe(pr, n, (i, j) => G(i, j)).map((f, q) => ({...f, p: f.p.map((p, w) => { const i = (q % n) + (w > 1 ? 1 : 0), s = i % 3 === 0 ? 1.07 : 0.97; return [p[0] * s, p[1], p[2] * s] as V3; })}));
    const A: Face[] = [...lathe([[0, 0], [0.86, 0], [1.05, 0.95], [1.2, 0.95], [1.24, 1.34], [1.08, 1.36], [1.0, 1.22], [0, 1.2]], 36, (i, j) => (j === 1 ? (i % 6 < 3 ? '#d9683e' : '#e87f52') : j > 4 ? '#6a3a24' : '#ef8a5c'))]; const BDY = rib([[0.78, 1.15], [0.95, 1.7], [1.02, 2.6], [1.0, 3.5], [0.88, 4.1], [0.62, 4.56], [0.3, 4.78], [0, 4.84]], 36); A.push(...tf(BDY, bd)); const flo = (x: number, y: number, z: number, s: number, kk: string): Face[] => tf([...arr(6, (i) => tf(ball(0.2, 4, () => kk), (p) => [p[0] * 0.7, p[1] * 0.35, p[2] * 1.1], mv(0, 0, 0.24), ry((i * TAU) / 6))).flat(), ...tf(ball(0.13, 5, () => '#ffd24a'), mv(0, 0.06, 0))], (p) => [p[0] * s, p[1] * s, p[2] * s], mv(x, y, z)); A.push(...tf(flo(0.1, 4.86, 0.1, 1.2, '#ff6f9a'), bd));
    for (const s of [-1, 1]) { const a = s > 0 ? tw : -tw, sh = wave(t, 16, s > 0 ? 0 : 0.25), e: V3 = [s * 2.0, 3.35 + 0.35 * a, 0.5], h: V3 = [s * (2.15 + 0.1 * a), 4.25 + 0.5 * a, 0.7], path = arr(11, (i) => { const u = i / 10, p0: V3 = [s * 0.8, 2.75, 0.1], q = (x: number) => (1 - u) ** 2 * p0[x] + 2 * u * (1 - u) * (e[x] + (x === 0 ? s * 0.25 : -0.35)) + u * u * h[x]; return [q(0), q(1), q(2)] as V3; }); A.push(...tf(tube(path, (i) => (i === 10 ? 0.2 : 0.34), 10, (i, j) => (j % 3 === 0 ? '#8fd88a' : '#5cb566')), bd)); A.push(...tf([...lathe([[0.07, -0.55], [0.09, 0.5]], 8, () => '#c98a4a'), ...tf(ball(0.46, 9, (i, j) => (j === 4 ? '#ffffff' : j === 5 || j === 3 ? '#ffd24a' : s > 0 ? '#e8413c' : '#2f9ad0')), (p) => [p[0], p[1] * 1.18, p[2]], mv(0, 0.95, 0))], rz(-s * 0.45 + 0.35 * sh), mv(h[0], h[1] + 0.05, h[2] + 0.1), bd)); }
    const fc = (x: number, y: number, r: number, sx: number, sy: number, kk: string, z = 0): Face[] => tf(ball(r, 7, () => kk), (p) => [p[0] * sx, p[1] * sy, p[2] * 0.5], mv(x, y, Math.sqrt(Math.max(0.01, 1.06 - x * x)) + z), bd); const bl = 1 - pulse(t, 0.3, 0.013) - pulse(t, 0.72, 0.013); A.push(...fc(-0.38, 3.35, 0.15, 1, Math.max(0.12, bl), '#2a1a2a'), ...fc(0.38, 3.35, 0.15, 1, Math.max(0.12, bl), '#2a1a2a'), ...fc(-0.62, 3.02, 0.17, 1, 0.7, '#ff9aa8'), ...fc(0.62, 3.02, 0.17, 1, 0.7, '#ff9aa8'), ...fc(0, 2.9, 0.24, 1, 0.75 + 0.2 * Math.abs(tw), '#8a2a3a'), ...fc(0, 2.8, 0.13, 1, 0.6, '#ff7a8a', 0.06), ...fc(-0.33, 3.41, 0.05, 1, bl > 0.5 ? 1 : 0.1, '#ffffff', 0.08), ...fc(0.43, 3.41, 0.05, 1, bl > 0.5 ? 1 : 0.1, '#ffffff', 0.08)); shade3(c, A, k, 0.34, 0, [-0.7, 0.85, 0.2], '#7a2a1a', 5); draw3(c, A, k, {spec: 0.22, amb: 0.52, dark: '#2a2a4a', l: [0.6, 0.65, 0.7]});
    const pj = cam3(k); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const u = mod(t * 8 + i / 4 + (s > 0 ? 0 : 0.5)), p = pj([s * 2.4, 5.4 + 0.5 * (s > 0 ? tw : -tw), 0.7]), a = -1.57 + s * (0.3 + i * 0.35), d = 60 + u * 60; L(c, [[p[0] + d * Math.cos(a), p[1] + d * Math.sin(a)], [p[0] + (d + 26) * Math.cos(a), p[1] + (d + 26) * Math.sin(a)]], al('#ffffff', 1 - u), 7); } grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
