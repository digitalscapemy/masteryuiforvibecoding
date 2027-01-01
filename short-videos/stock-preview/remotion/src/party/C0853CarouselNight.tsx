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
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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

/** karusel penuh bercahaya; berputar penuh */
const leg = (x: number, z: number, a: number, k: string): Face[] => tf(box(0, -0.42, 0, 0.09, 0.42, 0.09, k), rz(a), mv(x, 0, z)); const HR = (k: string, sd: string): Face[] => [...tf(ball(0.25, 6, () => k), (p) => [p[0] * 1.7, p[1], p[2] * 0.85]), ...tf(lathe([[0.15, 0], [0.09, 0.5]], 8, () => k), rz(-0.55), mv(0.3, 0.05, 0)), ...tf(ball(0.11, 5, () => k), (p) => [p[0] * 1.7, p[1], p[2]], rz(-0.5), mv(0.66, 0.46, 0)), ...leg(0.3, 0.1, 0.7, k), ...leg(0.25, -0.1, 0.3, k), ...leg(-0.3, 0.1, -0.6, k), ...leg(-0.25, -0.1, -0.2, k), ...box(0, 0.16, 0, 0.3, 0.1, 0.32, sd), ...tf(box(0, -0.4, 0, 0.1, 0.42, 0.08, '#e0942e'), rz(-0.5), mv(-0.4, 0.06, 0))]; const HZ = [HR('#fff6e6', '#d8323e'), HR('#f0c9a0', '#2f8fb8'), HR('#e6ecf5', '#8f5fd8'), HR('#ffd9e0', '#e8b23a')];
const NS = 24, RF: Face[] = [...lathe([[3.35, 0], [2.3, 0.75], [1.2, 1.25], [0.22, 1.9]], NS * 2, (i) => (Math.floor(i / 2) % 2 ? '#d8323e' : '#fff0d4')), ...lathe([[3.35, -0.55], [3.35, 0]], NS * 2, (i) => (Math.floor(i / 2) % 2 ? '#e8b23a' : '#b3202e')), ...lathe([[0, 1.85], [0.24, 1.9], [0.12, 2.15], [0.06, 2.5], [0, 2.6]], 12, () => '#f2c14e')];
export const C0853CarouselNight: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #070b24,0.6 #1b2356,0.78 #4a2f66,1 #120d2a')); const r = mulberry32(4); for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * 560; E(c, x, y, 1.5, 1.5, al('#ffffff', 0.25 + 0.5 * (0.5 + 0.5 * wave(t, 2, r())))); } soft(c, (o) => { for (let i = 0; i < 46; i++) { const x = r() * W, y = 640 + r() * 130, q = 14 + r() * 30; E(o, x, y, q, q, al(['#ffb84a', '#ff5f8f', '#5fc8ff', '#ffe09a'][i % 4], 0.25 + 0.35 * (0.5 + 0.5 * wave(t, 1 + (i % 3), r())))); } }, 1.6, 5, 'lighter'); c.fillStyle = lg(c, 0, 770, 0, H, '0 #2a1d48,1 #0d0a20'); c.fillRect(0, 770, W, 310);
    const k: Cam = {x: 1270, y: 880, s: 118, rx: 0.17, d: 16}, pr = cam3(k), R = ry(-TAU * t), A: Face[] = []; soft(c, (o) => { E(o, 1270, 905, 640, 120, '#ffae4a'); }, 9, 8, 'lighter', 0.4); A.push(...lathe([[3.5, 0], [3.5, 0.3], [3.3, 0.42], [0, 0.42]], 48, (i, j) => (j === 2 ? (i % 4 < 2 ? '#c98a4a' : '#b87a3c') : j === 0 ? (i % 2 ? '#d8323e' : '#e8b23a') : '#fff0d4')).map((f) => ({...f, p: f.p.map(R)}))); A.push(...tf(lathe([[0.85, 0.42], [0.85, 3.9]], 16, (i) => (i % 2 ? '#fff0d4' : '#e8b23a')), R)); draw3(c, A, k, {spec: 0.1, amb: 0.62, dark: '#3a1030', l: [-0.3, 0.4, 0.9]});
    type It = {z: number; f: () => void}; const I: It[] = []; for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12, rr = i % 2 ? 2.75 : 2.1, y = 1.75 + 0.42 * wave(t, 3, (i % 4) / 4), m = tf(HZ[i % 4], ry(-Math.PI / 2 - a), mv(rr * Math.cos(a), y, rr * Math.sin(a)), R), c0 = R([rr * Math.cos(a), 0, rr * Math.sin(a)]), p0 = pr([c0[0], 0.42, c0[2]]), p1 = pr([c0[0], 4, c0[2]]); I.push({z: p0[2], f: () => { B(c, p0[0] - 4, p1[1], 8, p0[1] - p1[1], 2, lg(c, p0[0] - 4, 0, p0[0] + 4, 0, '0 #8a5a14,0.4 #fff2b8,1 #8a5a14')); draw3(c, m, k, {spec: 0.2, amb: 0.58, dark: '#4a1a3a', l: [-0.2, 0.6, 0.8]}); }}); } I.sort((a, b) => a.z - b.z).forEach((q) => q.f());
    draw3(c, tf(RF, R, mv(0, 4.2, 0)), k, {spec: 0.15, amb: 0.6, dark: '#3a1030', l: [-0.4, 0.5, 0.8]}); const lit: number[][] = []; for (let i = 0; i < 48; i++) { const a = (i * TAU) / 48 - TAU * t, on = 0.35 + 0.65 * (0.5 + 0.5 * wave(t, 6, i / 4)); for (const [q, y] of [[3.4, 3.66], [3.4, 4.2], [3.55, 0.3]]) { const p = pr([q * Math.cos(a), y, q * Math.sin(a)]); if (p[2] > -0.4) lit.push([p[0], p[1], on]); } } for (let i = 0; i < 8; i++) for (let j = 1; j < 6; j++) { const a = (i * TAU) / 8 - TAU * t, u = j / 6, q = lerp(3.3, 0.3, u), y = 4.24 + 1.85 * Math.pow(u, 0.86), p = pr([q * Math.cos(a), y, q * Math.sin(a)]); if (Math.sin(a) > -0.1) lit.push([p[0], p[1], 0.5 + 0.5 * wave(t, 6, j / 5)]); }
    c.globalCompositeOperation = 'lighter'; lit.forEach(([x, y, o]) => { E(c, x, y, 26, 26, rg(c, x, y, 26, `0 #ffc86a ${(0.75 * o).toFixed(3)},1 #ff9a3a 0`)); }); c.globalCompositeOperation = 'source-over'; lit.forEach(([x, y, o]) => E(c, x, y, 5.5, 5.5, mix('#d98a3a', '#fffbe6', o))); soft(c, (o) => E(o, 1270, 560, 620, 430, rg(o, 1270, 560, 620, '0 #ffb35a 0.5,1 #ffb35a 0')), 0, 8, 'lighter', 0.5); vig(c, 0.45, '#050516'); grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
