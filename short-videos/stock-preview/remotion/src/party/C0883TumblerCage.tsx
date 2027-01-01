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
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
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
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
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

/** sangkar bola cabutan bertuah; berputar, bola berguling */
const KB = ['#e8413c', '#f5bb38', '#3f8fd8', '#3fb58a', '#8f5fd8', '#ff8a4a', '#f4f0e6'], BP = (() => { const r = mulberry32(13); return arr(26, (i) => ({a: r() * TAU, q: 0.5 + r() * 0.45, w: 1 + Math.floor(r() * 2), x: (r() - 0.5) * 2.1, p: r(), k: KB[i % 7], s: Math.floor(r() * 3) + 2})); })();
export const C0883TumblerCage: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #123a3a,0.6 #1f6a62,1 #0b2628')); soft(c, (o) => { const r = mulberry32(8); for (let i = 0; i < 40; i++) { const q = 20 + r() * 50; E(o, r() * W, r() * 800, q, q, al(['#ffd27a', '#8ff0d8', '#ffffff'][i % 3], 0.1 + 0.22 * (0.5 + 0.5 * wave(t, 1, r())))); } }, 1.8, 5, 'lighter'); c.fillStyle = lg(c, 0, 860, 0, H, '0 #e8c48a,0.1 #b9854a,1 #5a3418'); c.fillRect(0, 880, W, 200); const k: Cam = {x: 1230, y: 470, s: 158, rx: 0.16, ry: -0.42, d: 13}, R = 1.95, rot = TAU * t * 2, G: Face[] = []; shadow(c, 1250, 950, 480, 60, 0.55, '#1a0c04');
    const wire = (pts: V3[], w: number, cl: boolean) => tube(pts, w, 5, (i, j) => (j < 2 ? '#ffe9a8' : j === 2 ? '#e0a83a' : '#a8701e'), cl); for (let i = 0; i < 14; i++) { const a = (i * TAU) / 14 + rot; G.push(...wire(arr(19, (j) => { const b = -Math.PI / 2 + 0.14 + ((Math.PI - 0.28) * j) / 18; return [R * 1.08 * Math.sin(b), R * Math.cos(b) * Math.cos(a), R * Math.cos(b) * Math.sin(a)] as V3; }), 0.028, false)); } for (const x of [-1.3, -0.5, 0.5, 1.3]) { const q = R * Math.sqrt(1 - (x / (R * 1.08)) ** 2); G.push(...wire(arr(34, (i) => [x, q * Math.cos((i * TAU) / 34 + rot), q * Math.sin((i * TAU) / 34 + rot)] as V3), 0.032, true)); } for (const s of [-1, 1]) { G.push(...tf(lathe([[0, 0], [0.34, 0], [0.34, 0.1], [0.12, 0.14], [0.12, 0.62], [0, 0.62]], 16, (i) => (i % 2 ? '#e0a83a' : '#ffd97a')), rz((-s * Math.PI) / 2), mv(s * 2.02, 0, 0))); } const BF: Face[] = [];
    // bola: kebanyakan di dasar, dibawa naik oleh putaran dan jatuh
    BP.forEach((b, i) => { const u = mod(t * b.s + b.p), lift = u < 0.62 ? u / 0.62 : 1, a0 = -1.9 - (1 - b.q) * 0.6, top = a0 + lift * (2.5 + b.q * 0.5), q = R * 0.8 * b.q * Math.sqrt(Math.max(0.1, 1 - (b.x / 2.2) ** 2)); let y = q * Math.sin(top), z = q * Math.cos(top); if (u >= 0.62) { const f = (u - 0.62) / 0.38, ye = q * Math.sin(a0), ze = q * Math.cos(a0); y = lerp(y, ye, f * f); z = lerp(z, ze, f) + 0.1 * Math.sin(f * 9) * (1 - f); } BF.push(...tf(ball(0.27, 7, (g, j) => (j === 3 ? '#ffffff' : b.k)), rx(u * 9 + i), rz(u * 5), mv(b.x, y, z))); });
    const ST: Face[] = []; for (const s of [-1, 1]) { const x = s * 2.45; ST.push(...tube([[x, 0.1, 0], [x, -1.4, 0.55], [x, -2.9, 1.15]], 0.085, 8, (i, j) => (j < 3 ? '#ffe9a8' : '#c98a2a')), ...tube([[x, 0.1, 0], [x, -1.4, -0.55], [x, -2.9, -1.15]], 0.085, 8, (i, j) => (j < 3 ? '#ffe9a8' : '#c98a2a')), ...tube([[x, -2.9, -1.4], [x, -2.9, 1.4]], 0.1, 8, () => '#e0a83a')); } ST.push(...tube([[-2.45, -2.9, 1.15], [2.45, -2.9, 1.15]], 0.07, 8, () => '#c98a2a')); const hd = tf([...tube([[0, 0, 0], [0.35, 0, 0], [0.35, 0.9, 0]], 0.07, 8, () => '#e0a83a'), ...tf(ball(0.17, 7, () => '#8a2a2a'), (p) => [p[0] * 1.9, p[1], p[2]], mv(0.6, 0.92, 0))], rx(rot), mv(2.6, 0, 0)); const all = [...G, ...BF, ...ST, ...hd]; soft(c, (o) => draw3(o, G, k, {amb: 0.9}), 6, 6, 'lighter', 0.25); draw3(c, all, k, {spec: 0.9, amb: 0.46, dark: '#2a1408', l: [-0.5, 0.7, 0.75]});
    const r = mulberry32(4); for (let i = 0; i < 10; i++) { const x = 940 + r() * 580, y = 190 + r() * 560, a = pulse(t, r(), 0.03); if (a > 0.05) P(c, star(x, y, 60 * a, 4.5 * a, 4), al('#fffbe0', a)); } vig(c, 0.45, '#041416', 1150, 500); grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
