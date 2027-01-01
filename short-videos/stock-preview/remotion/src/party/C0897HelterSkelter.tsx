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
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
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

/** menara gelongsor spiral; tikar meluncur turun berputar */
const TWR: Face[] = [...lathe(arr(13, (j) => [1.55 - j * 0.066, j * 0.46]), 24, (i, j) => (mod(i + j * 1.0, 8) < 4 ? '#e8413c' : '#fff6ea')), ...lathe([[0.78, 5.5], [1.12, 5.6], [1.12, 5.75], [0.8, 5.75]], 16, (i, j) => (j === 1 ? '#ffc93a' : '#f2e2c8')), ...lathe([[0.62, 5.75], [0.62, 6.5]], 12, (i) => (i % 2 ? '#8fd8f0' : '#dff6ff')), ...lathe([[0.95, 6.45], [0.5, 7.0], [0.06, 7.7], [0, 7.7]], 16, (i) => (i % 2 ? '#3f8fd8' : '#fff6ea')), ...tf(ball(0.13, 6, () => '#ffc93a'), mv(0, 7.8, 0)), ...arr(12, (i) => tf(box(0, 5.75, 1.05, 0.06, 0.42, 0.06, '#fff6ea'), ry((i * TAU) / 12))).flat()], SP = (u: number, r0: number): V3 => { const a = u * TAU * 2.6 + 0.9, y = 5.1 - u * 4.9, q = 1.6 - (y / 5.5) * 0.72 + r0; return [q * Math.cos(a), y, q * Math.sin(a)]; }, SLD: Face[] = (() => { const o: Face[] = [], n = 118; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, e = a > 0.93 ? (a - 0.93) * 6 : 0, f = (u: number, r: number, h: number): V3 => { const p = SP(u, r); return [p[0], p[1] + h + e * 0, p[2]]; }; o.push({p: [f(a, 0.04, 0), f(b, 0.04, 0), f(b, 0.72, 0), f(a, 0.72, 0)], c: i % 6 < 3 ? '#ffd75e' : '#ffc12e'}, {p: [f(a, 0.72, -0.14), f(b, 0.72, -0.14), f(b, 0.72, 0.3), f(a, 0.72, 0.3)], c: i % 8 < 4 ? '#2fa8b8' : '#3fc0cc'}); } return o; })();
export const C0897HelterSkelter: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #8fd0f2,0.6 #fbe3d0,0.62 #5fb8d8,0.8 #3f98c4,0.81 #f2d6a0,1 #e0b878')); for (let i = 0; i < 5; i++) { const x = mod(i * 520 + 60 + t * 2600, 2600) - 320, y = 110 + (i * 83) % 260, s = 0.7 + (i % 3) * 0.25; for (const [a, b, q] of [[-90, 20, 54], [-30, -6, 74], [50, 4, 64], [110, 24, 46]]) L(c, arr(9, (j) => [x + a * s + q * s * Math.cos(j * 0.698), y + b * s + q * s * 0.62 * Math.sin(j * 0.698)]), '', 0, true, '#fffaf6'); L(c, [[x - 140 * s, y + 40 * s], [x + 156 * s, y + 40 * s], [x + 120 * s, y + 60 * s], [x - 110 * s, y + 60 * s]], '', 0, true, '#e6eef6'); } const r = mulberry32(5); for (let i = 0; i < 60; i++) { const y = 684 + r() * 170, x = mod(r() * W + t * (i % 2 ? 1 : -1) * (W + 200), W + 200) - 100, w = 30 + r() * 90 * ((y - 640) / 200); L(c, [[x, y], [x + w, y - 4], [x + w * 1.5, y], [x + w, y + 5]], '', 0, true, al('#ffffff', 0.35)); } P(c, 'M0 872L240 858L520 880L820 860L1160 884L1480 862L1920 880V910L1400 890L900 904L400 890L0 908Z', '#ffffffcc'); for (let i = 0; i < 90; i++) { const x = r() * W, y = 900 + r() * 180, s = 20 + r() * 60; L(c, [[x, y], [x + s, y - 9], [x + s * 1.7, y + 7]], '', 0, true, al(i % 2 ? '#fff0c8' : '#c99a5a', 0.3)); }
    const k: Cam = {x: 690, y: 960, s: 112, rx: 0.16, ry: 0.06 * wave(t, 1) + 0.3, d: 22}, A: Face[] = [...TWR, ...SLD], KM = ['#e8413c', '#8f5fd8', '#3fb58a', '#ff8a3c', '#3f8fd8']; for (let i = 0; i < 5; i++) { const u = mod(t * 2 + i / 5), p = SP(Math.min(0.999, 0.02 + u * 0.97), 0.38), q = SP(Math.min(0.9999, 0.035 + u * 0.97), 0.38), yaw = Math.atan2(p[2] - q[2], q[0] - p[0]), sc = sm(0, 0.03, u) * (1 - sm(0.97, 1, u)); A.push(...tf([...box(0, 0.03, 0, 0.72, 0.07, 0.44, KM[i]), ...tf(ball(0.24, 5, (a, j) => (j === 2 ? '#ffffff' : KM[(i + 2) % 5])), mv(-0.02, 0.32, 0))], (v) => [v[0] * sc, v[1] * sc, v[2] * sc], rz(-0.28), ry(yaw), mv(...p))); } A.push(...tf([...box(0, 0, 0, 1.5, 0.16, 0.9, '#8f5fd8')], ry(-0.6), mv(1.4, 0, 2.3)), ...[-3.4, 4.6, 5.9].flatMap((x, i) => tf([...lathe([[0.05, 0], [0.05, 1.5]], 6, () => '#fff6ea'), ...lathe([[0.95, 1.25], [0.5, 1.6], [0, 1.75]], 8, (j) => (j % 2 ? ['#ff8fae', '#3fc0cc', '#ffc12e'][i] : '#fff6ea'))], rz(0.14), mv(x, 0, 1.6 - i * 0.8)))); shade3(c, A, k, 0.3, 0, [-0.55, 0.85, 0.15], '#7a4a1a', 2); draw3(c, A, k, {spec: 0.05, amb: 0.58, dark: '#4a2050', l: [-0.6, 0.65, 0.7]}); const tp = cam3(k)([0, 7.9, 0]), f = 9 * wave(t, 4); P(c, `M${tp[0]} ${tp[1]}v-70L${tp[0] + 66} ${tp[1] - 54 + f}L${tp[0]} ${tp[1] - 34}`, '#e8413c', '#5a2a3a', 4); grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
