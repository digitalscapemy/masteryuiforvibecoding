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
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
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
/** Bayang mesh pada lantai y = g, lembut. */
const shade3 = (c: C2, m: Face[], k: Cam, a = 0.35, g = 0, l: V3 = [-0.5, 0.9, 0.7], col = '#1a1030', blur = 3) => soft(c, (o) => { const pr = cam3(k); o.fillStyle = col; o.beginPath(); for (const f of m) { const s = f.p.map((p) => { const u = (p[1] - g) / l[1]; return pr([p[0] - l[0] * u, g, p[2] - l[2] * u]); }); let ar = 0; s.forEach((p, i) => { const b = s[(i + 1) % s.length]; ar += p[0] * b[1] - b[0] * p[1]; }); if (ar < 0) s.reverse(); s.forEach((p, i) => (i ? o.lineTo(p[0], p[1]) : o.moveTo(p[0], p[1]))); o.closePath(); } o.fill(); }, blur, 4, 'source-over', a);

/** mesin penolak token bintang; rak menolak, token jatuh */
const TK = lathe([[0.43, 0], [0.43, 0.1], [0.34, 0.12], [0, 0.11]], 18, (i, j) => (j === 2 ? '#ffd24a' : j === 0 ? (i % 2 ? '#d9931e' : '#f2b83a') : '#ffe9a0')), TS: Face[] = arr(10, (i) => { const r = (j: number) => (j % 2 ? 0.1 : 0.24), a = (i * TAU) / 10, b = a + TAU / 10; return {p: [[0, 0.14, 0], [r(i) * Math.cos(a), 0.135, r(i) * Math.sin(a)], [r(i + 1) * Math.cos(b), 0.135, r(i + 1) * Math.sin(b)]], c: '#fff6d0', s: 0.8} as Face; }), TOK = [...TK, ...TS];
export const C0863TokenPusher: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#120a2c'); for (let i = 0; i < 12; i++) { const o = 0.5 + 0.5 * wave(t, 2, i / 6); c.fillStyle = lg(c, 0, 0, 0, 560, `0 ${i % 2 ? '#ff4fa0' : '#4fc8ff'} ${(0.16 + 0.3 * o).toFixed(3)},1 #120a2c 0`); c.fillRect(i * 160 + 8, 0, 144, 560); } soft(c, (o) => { for (let i = 0; i < 12; i++) E(o, i * 160 + 80, 40, 60, 24, i % 2 ? '#ff4fa0' : '#4fc8ff'); }, 4, 6, 'lighter', 0.8);
    const k: Cam = {x: 960, y: 690, s: 128, rx: 0.62, d: 15}, u = mod(t * 4), n = Math.floor(t * 4 + 1e-9), push = 0.5 - 0.5 * Math.cos(TAU * u), P0 = 0.92, pz = -2.5 + push * P0, adv = sm(0.06, 0.5, u) * P0, o3 = {spec: 0.9, amb: 0.5, dark: '#5a2a08', l: [-0.35, 0.8, 0.7] as V3}; const J = (s: number, q: number) => { const r = mulberry32(((mod(s, 2) + 3) * 97 + q * 13) | 0); return [r() - 0.5, r() - 0.5, r()]; };
    draw3(c, box(0, -0.6, 0.6, 11, 0.6, 5.6, ['#1f7a52', '#1f7a52', '#14583a', '#14583a', '#2f9a68']), k, {spec: 0.05, amb: 0.6}); const fr = cam3(k); for (let i = 0; i < 26; i++) { const p = fr([-5.3 + i * 0.424, -0.3, 3.42]), o = 0.5 + 0.5 * wave(t, 8, i / 4); E(c, p[0], p[1], 34, 34, rg(c, p[0], p[1], 34, `0 #ffe08a ${(0.8 * o).toFixed(3)},1 #ffb03a 0`)); E(c, p[0], p[1], 9, 9, mix('#a8681e', '#fffbe0', o)); }
    draw3(c, box(0, 0, pz - 2.4, 10.2, 0.75, 4.8, ['#c62f6a', '#c62f6a', '#8a1f4a', '#8a1f4a', '#e8508a']), k, {spec: 0.2, amb: 0.6, dark: '#3a0a2a'}); const A: Face[] = [], S: Face[] = []; for (let r = -1; r < 7; r++) { const z = -1.32 + r * P0 - P0 + adv, id = r - n; for (let i = 0; i < 11; i++) { const [a, b, q] = J(id, i); const x = (i - 5) * 0.91 + a * 0.16 + (mod(id, 2) ? 0.3 : 0), zz = z + b * 0.14; if (zz < pz + 0.3 || x > 5.1 || x < -5.1) continue; let y = 0, tl = 0; if (zz > 3.35) { const f = (zz - 3.35) / 0.7; tl = Math.min(1.5, f * 2.4); y = -f * f * 5; } if (y < -3.4) continue; const m = tf(TOK, rx(tl), ry(q * 6), mv(x, y, zz)); A.push(...m); if (!tl) S.push(...m); if (q > 0.72 && zz < 2.9) { const m2 = tf(TOK, rx(0.16 * (a > 0 ? 1 : -1)), ry(q * 9), mv(x + 0.3, 0.14, zz + 0.2)); A.push(...m2); S.push(...m2); } } }
    for (let r = 0; r < 4; r++) for (let i = 0; i < 10; i++) { const [a, b, q] = J(r + 7, i + 20), zz = pz - 0.55 - r * 0.9 + b * 0.16; A.push(...tf(TOK, ry(q * 6), mv((i - 4.5) * 0.98 + a * 0.2, 0.75, zz))); } for (let j = 0; j < 3; j++) { const f = mod(t * 4 + j / 3), x = [-2.6, 1.4, 3.1][j]; if (f < 0.55) { const g = f / 0.55; A.push(...tf(TOK, rx(1.57 * (1 - sm(0.8, 1, g)) + 0.01), ry(g * 5), mv(x, 0.75 + (1 - g * g) * 4.2, pz - 0.4))); } } shade3(c, S, k, 0.4, 0, [-0.4, 0.9, -0.2], '#06281a', 2); draw3(c, A, k, o3);
    for (let i = 0; i < 12; i++) { const r = mulberry32(i + 50), p = fr([-4.6 + r() * 9.2, 0.2, -1 + r() * 4]), a = pulse(t, r(), 0.025); if (a > 0.05) P(c, star(p[0], p[1], 64 * a, 5 * a, 4), al('#fffbe0', a)); } c.fillStyle = lg(c, 0, 0, 0, 400, '0 #120a2c 0.55,1 #120a2c 0'); c.fillRect(0, 0, W, 400); vig(c, 0.45, '#06031a'); grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
