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
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
/** Ubah kedudukan mesh; fungsi dijalankan dari kiri ke kanan. */
const tf = (m: Face[], ...fs: ((p: V3) => V3)[]): Face[] => m.map((q) => ({...q, p: q.p.map((v) => fs.reduce((a, f) => f(a), v))}));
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

/** simpulan dawai emas tiga daun; berputar penuh */
const KN = (() => { const N = 330, o: V3[][] = [[], [], []]; const p = (u: number): V3 => [Math.sin(u) + 2 * Math.sin(2 * u), Math.cos(u) - 2 * Math.cos(2 * u), -Math.sin(3 * u) * 1.1]; const nz = (v: V3): V3 => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l]; }, cr = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; const tg = (i: number): V3 => { const a = p((i / N) * TAU - 0.005), b = p((i / N) * TAU + 0.005); return nz([b[0] - a[0], b[1] - a[1], b[2] - a[2]]); }, dt = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], fr: V3[] = [nz(cr(tg(0), [0, 0, 1]))]; for (let i = 1; i <= N; i++) { const T = tg(i), q = fr[i - 1], k = dt(q, T); fr.push(nz([q[0] - T[0] * k, q[1] - T[1] * k, q[2] - T[2] * k])); } const miss = Math.atan2(dt(fr[N], cr(tg(0), fr[0])), dt(fr[N], fr[0])); for (let i = 0; i < N; i++) { const u = (i / N) * TAU, a = p(u), T = tg(i), N1 = fr[i], B1 = cr(T, N1); for (let s = 0; s < 3; s++) { const q = u * 11 - (miss * i) / N + (s * TAU) / 3, c0 = 0.22 * Math.cos(q), s0 = 0.22 * Math.sin(q); o[s].push([a[0] + N1[0] * c0 + B1[0] * s0, a[1] + N1[1] * c0 + B1[1] * s0, a[2] + N1[2] * c0 + B1[2] * s0]); } } return o; })();
export const C0962GoldWireKnot: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, rg(c, 960, 520, 1150, '0 #1f6a4a,0.5 #0f4030,1 #041812')); for (let i = 0; i < 7; i++) E(c, 960, 540, 470 + i * 110, 470 + i * 110, null, al('#d9b45a', 0.1 - i * 0.012), 2); const K: Cam = {x: 960, y: 540, s: 124, rx: 0.22 + 0.1 * wave(t, 1), ry: TAU * t, d: 15}, GC = ['#f2c14e', '#e0a22e', '#ffd978'], m = KN.flatMap((p, s) => tf(tube(p.map((v) => [v[0], v[2], -v[1]] as V3), 0.2, 11, () => GC[s], true), rx(Math.PI / 2))); soft(c, (o) => { const q = cam3(K); o.fillStyle = '#01100a'; for (const p of KN[0]) { const v = q(p); E(o, v[0] + 46, v[1] + 76, 44, 44, '#01100a'); } }, 8, 6, 'source-over', 0.5); draw3(c, m, K, {amb: 0.3, spec: 1.0, dark: '#3a1c04', l: [-0.5, 0.8, 0.8]}); c.globalCompositeOperation = 'lighter'; const pj = cam3(K); for (let i = 0; i < 26; i++) { const r = mulberry32(i + 6), v = pj(KN[i % 3][Math.floor(r() * 330)]), a = pulse(t, r(), 0.035) * (v[2] > 0 ? 1 : 0.2), q = 46 * a; if (a > 0.05) { E(c, v[0], v[1], q, q, rg(c, v[0], v[1], q, '0 #ffe9a0 0.7,1 #ffc84a 0')); P(c, star(v[0], v[1], q * 1.1, 3, 4), '#fffbe8'); } } for (let i = 0; i < 110; i++) { const r = mulberry32(i + 90), u = mod(r() + t), x = r() * W, y = H + 20 - u * (H + 40), a = Math.sin(u * Math.PI) * (0.3 + 0.7 * pulse(t, r(), 0.1)); E(c, x + 30 * Math.sin(u * 6 + i), y, 2.4, 2.4, al('#ffdf8a', a)); } c.globalCompositeOperation = 'source-over'; grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
