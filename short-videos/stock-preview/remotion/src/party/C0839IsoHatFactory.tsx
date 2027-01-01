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
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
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

/** kilang mini topi parti; kon bergerak atas konveyor, mesin menekan pompom */
const cone = (k: string, k2: string): Face[] => lathe(arr(8, (j) => [0.42 * (1 - j / 7), (0.95 * j) / 7]), 20, (i, j) => (j % 2 ? k : k2)), HC = [['#ff7a3d', '#fff3dc'], ['#ffc93a', '#ff5f8f'], ['#5f8fff', '#fff3dc'], ['#ff5f8f', '#ffc93a']], CN = HC.map(([a, b]) => cone(a, b)), BL = HC.map(([, b]) => tf(ball(0.15, 6, () => mix(b, '#ffffff', 0.2)), mv(0, 0.98, 0))), GR = (r: number): Face[] => lathe([[0, -0.1], [r, -0.1], [r, 0.1], [0, 0.1]], 24, (i, j) => (j === 1 && i % 2 ? '#c96a2a' : '#ffb35a')).map((f) => f);
export const C0839IsoHatFactory: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #d9f3ee,1 #9fd6cf')); const k: Cam = {x: 1020, y: 640, s: 118, rx: 0.615, ry: -TAU / 8, d: 70}, st = mod(t * 4), n = Math.floor(t * 4 + 1e-9), mvt = sm(0.5, 1, st), GP = 1.5, px = -5.6 + 4 * GP, G: Face[][] = arr(7, () => []), o3 = {spec: 0.12, amb: 0.56, dark: '#123a4a', l: [-0.35, 0.9, 0.75] as V3};
    G[0].push(...box(0, -0.35, 0, 12.4, 0.35, 5.4, ['#4fb3a6', '#4fb3a6', '#3b9a8e', '#3b9a8e', '#7fd0c4'])); G[2].push(...box(0, 0, 0.6, 11.6, 0.5, 1.5, ['#2b5f68', '#2b5f68', '#234e58', '#234e58', '#35505c'])); for (let i = 0; i < 24; i++) { const x = -5.8 + mod(i * 0.5 - (n + mvt) * GP * -1, 12) * 0.966; G[2].push({p: [[x, 0.505, -0.1], [x + 0.22, 0.505, -0.1], [x + 0.22, 0.505, 1.3], [x, 0.505, 1.3]], c: '#4a6b78'}); } for (let i = 0; i < 8; i++) G[2].push(...tf(lathe([[0, 0], [0.17, 0], [0.17, 0.08], [0, 0.08]], 12, (q, j) => (j === 1 ? '#8aa3ad' : q % 3 ? '#c5d6dc' : '#4a6b78')), rx(Math.PI / 2), rz(-TAU * t * 8), mv(-5.2 + i * 1.5, 0.25, 1.4)));
    const press = sm(0.06, 0.2, st) * (1 - sm(0.28, 0.42, st)); for (let i = -1; i < 9; i++) { const x = -5.6 + i * GP + mvt * GP, id = mod(i - n, 4); if (x < -5.7 || x > 5.75) continue; const sq = i === 4 ? 1 - press * 0.07 : 1, a = Math.min(1, Math.min(x + 5.7, 5.75 - x) * 3), A = G[i < 4 ? 3 : i === 4 ? 4 : 6]; A.push(...tf(CN[id], (p) => [p[0] * a, p[1] * sq * a, p[2] * a], ry(i === 2 ? st * TAU : 0), mv(x, 0.51, 0.6))); if (i > 4 || (i === 4 && st > 0.18)) A.push(...tf(BL[id], (p) => [p[0] * a, p[1] * sq * a, p[2] * a], mv(x, 0.51, 0.6))); }
    // mesin tekan pompom di x=0.4, mesin cat di x=-2.6
    for (const z of [-0.75, 1.75]) G[z < 0 ? 3 : 5].push(...box(px, 0, z, 0.5, 3.3, 0.35, ['#ff8a4a', '#ff8a4a', '#e06a2c', '#e06a2c', '#ffb07a'])); G[5].push(...box(px, 3.1, 0.5, 1.1, 0.7, 3.1, ['#ff8a4a', '#ff8a4a', '#e06a2c', '#e06a2c', '#ffb07a'])); const hy = lerp(2.5, 1.62, press); G[4].push(...box(px, hy + 0.2, 0.6, 0.18, 3.1 - hy - 0.2, 0.18, '#dfe8ec'), ...box(px, hy, 0.6, 0.7, 0.24, 0.7, ['#35505c', '#35505c', '#2a414b', '#2a414b', '#4a6b78'])); if (st < 0.18 || st > 0.6) G[4].push(...tf(ball(0.15, 6, () => '#fff3dc'), (p) => [p[0], p[1] + hy - 0.16, p[2]], mv(px, 0, 0.6)));
    const qx = -5.6 + 2 * GP; G[1].push(...box(qx, 0, -1.2, 1.5, 2.1, 1.2, ['#5f8fff', '#5f8fff', '#4a74db', '#4a74db', '#8fb0ff']), ...box(qx, 1.5, -0.35, 0.3, 0.24, 0.9, '#35505c'), ...tf(lathe([[0, -0.3], [0.2, -0.3], [0.2, 0.3], [0, 0.3]], 14, (i) => (i % 4 < 2 ? '#ff5f8f' : '#ffc93a')), ry(st * TAU), mv(qx, 1.2, 0.0))); [0, 1, 2].forEach((i) => G[1].push(...box(qx - 0.45 + i * 0.45, 2.1, -1.2, 0.22, 0.12 + 0.1 * Math.max(0, wave(t, 8, i / 3)), 0.22, ['#ffc93a', '#ff5f8f', '#5fe0b0'][i])));
    const mc = [...tf(GR(0.75), rx(Math.PI / 2), rz(TAU * t), mv(3.1, 1.5, -1.25)), ...tf(GR(0.48), rx(Math.PI / 2), rz(-TAU * t * 1.5 + 0.1), mv(4.25, 1.05, -1.25)), ...box(3.6, 0, -1.9, 2.6, 2.5, 1.1, ['#35768a', '#35768a', '#2b6173', '#2b6173', '#5098ac']), ...box(4.4, 2.5, -1.9, 0.5, 1.2, 0.5, ['#ff8a4a', '#ff8a4a', '#e06a2c', '#e06a2c', '#7a2f10'])]; G[1].push(...mc);
    soft(c, (o) => { const p = cam3(k); L(o, [[-6.3, 0, -2.7], [6.3, 0, -2.7], [6.3, 0, 2.7], [-6.3, 0, 2.7]].map((v) => { const q = p(v as V3); return [q[0] + 10, q[1] + 90]; }), '', 0, true, '#1f5f5c'); }, 7, 6, 'source-over', 0.3); draw3(c, G[0], k, o3); shade3(c, [...G[1], ...G[2], ...G[5]], k, 0.28, 0, [-0.4, 0.95, 0.3], '#0f3f44', 2); G.slice(1).forEach((m) => draw3(c, m, k, o3));
    const ch = cam3(k)([4.4, 3.8, -1.9]), K = ['#ff7a3d', '#ffc93a', '#5f8fff', '#ff5f8f', '#ffffff']; const r = mulberry32(9); for (let i = 0; i < 26; i++) { const u = mod(r() + t * 2), a = Math.sin(u * Math.PI), s = (7 + r() * 9) * a; at(c, ch[0] + (r() - 0.5) * 240 * u + 20 * wave(t, 2, r()), ch[1] - Math.sin(u * 2.2) * 250, u * 9 + r() * 6, s, s * 0.6, () => { c.fillStyle = K[i % 5]; c.fillRect(-1, -1, 2, 2); }); } grain(c, 0.035);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
