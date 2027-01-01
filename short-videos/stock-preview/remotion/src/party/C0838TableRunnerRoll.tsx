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
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

/** gulungan alas meja corak berbunga digelek atas meja panjang; bergolek membuka corak */
const PT = (z: number, x: number) => { const a = mod(z * 1.1), b = Math.abs(x); return Math.abs(x) > 0.86 ? '#f2b33d' : Math.abs(a - 0.5) * 1.6 + b * 1.1 < 0.36 ? '#fff6e2' : Math.abs(a - 0.5) * 1.6 + b * 1.1 < 0.6 ? '#f2b33d' : Math.abs(Math.abs(a - 0.5) * 1.6 + b * 1.1 - 0.86) < 0.07 ? '#7f97d6' : '#2c3c8a'; };
export const C0838TableRunnerRoll: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, 430, '0 #3b2a3f,1 #8a5a50')); soft(c, (o) => { const r = mulberry32(4); for (let i = 0; i < 40; i++) { const q = 14 + r() * 34; E(o, r() * W, r() * 330, q, q, al(i % 3 ? '#ffc979' : '#ffe9c4', 0.16 + 0.3 * (0.5 + 0.5 * wave(t, 1, r())))); } }, 1.5, 5, 'lighter');
    const k: Cam = {x: 960, y: 700, s: 190, rx: 0.5, d: 11}, pr = cam3(k), q = (a: V3[], f: string) => { const s = a.map(pr); L(c, s, f, 1, true, f); }, Z0 = 4.4, Z1 = -12; for (let i = 0; i < 9; i++) { const x = -4.5 + i, kk = mix('#9a6238', '#b87a48', (i * 0.37) % 1); const s = [[x, 0, Z0], [x + 1, 0, Z0], [x + 1, 0, Z1], [x, 0, Z1]].map((v) => pr(v as V3)); L(c, s, '#4a2810', 2, true, lg(c, 0, 300, 0, H, `0 ${mix(kk, '#d9a06a', 0.4)},1 ${mix(kk, '#4a2410', 0.25)}`)); for (let j = 0; j < 4; j++) L(c, [pr([x + 0.16 + j * 0.22, 0, Z0]), pr([x + 0.2 + j * 0.2, 0, Z1])], '#4a281033', 2.4); }
    const v = mod(t + 0.5), u = sm(0.06, 0.44, v) * (1 - sm(0.58, 0.96, v)), zr = lerp(3.0, -8.6, u), R = lerp(0.72, 0.3, u), HX = 1.0, dz = 0.09, nx = 23; const z00 = 4.3; soft(c, (o) => { const s = [[-HX, 0, z00], [HX + 0.12, 0, z00], [HX + 0.12, 0, zr], [-HX, 0, zr]].map((v) => pr(v as V3)); L(o, s.map((p) => [p[0] + 8, p[1] + 10]), '#2a1206', 0, true, '#2a1206'); }, 3, 5, 'source-over', 0.5);
    for (let z = z00; z > zr; z -= dz) { const zb = Math.max(zr, z - dz); for (let i = 0; i < nx; i++) { const a = -1 + (2 * i) / nx, b = -1 + (2 * (i + 1)) / nx; q([[a * HX, 0.01, z], [b * HX, 0.01, z], [b * HX, 0.01, zb], [a * HX, 0.01, zb]], mix(PT(z, (a + b) / 2), '#1a1030', i % 2 ? 0.05 : 0)); } }
    const roll: Face[] = []; for (let s = 0; s < 28; s++) { const a = (s * TAU) / 28, b = ((s + 1) * TAU) / 28; for (let i = 0; i < nx; i++) { const x0 = -HX + (2 * HX * i) / nx, x1 = -HX + (2 * HX * (i + 1)) / nx; roll.push({p: [[x0, R + R * Math.sin(a), zr + R * Math.cos(a)], [x1, R + R * Math.sin(a), zr + R * Math.cos(a)], [x1, R + R * Math.sin(b), zr + R * Math.cos(b)], [x0, R + R * Math.sin(b), zr + R * Math.cos(b)]], c: PT(zr - a * R * 1.0, (x0 + x1) / HX / 2)}); } } const end = (s: number): Face[] => arr(28, (i) => { const a = (i * TAU) / 28, b = ((i + 1) * TAU) / 28; return {p: [[s * HX, R, zr], [s * HX, R + R * Math.sin(a), zr + R * Math.cos(a)], [s * HX, R + R * Math.sin(b), zr + R * Math.cos(b)]], c: '#e9ddc8'} as Face; });
    const items = [-7.4, -4.4, -1.6, 1.0].flatMap((z) => [-1, 1].flatMap((s) => [{z, s, w: 0}])); const plate = lathe([[0, 0.03], [0.5, 0.03], [0.62, 0.07], [0.82, 0.13], [0.84, 0.11], [0.5, 0], [0, 0]], 36, (i, j) => (j === 2 ? '#f2b33d' : '#fffaf0')), nap = lathe([[0.26, 0.05], [0.2, 0.3], [0, 0.62]], 8, (i) => (i % 2 ? '#2c3c8a' : '#3f52ad'));
    [...items].sort((a, b) => a.z - b.z).forEach(({z, s}) => { const m = tf([...plate, ...nap], mv(s * 2.3, 0, z)); shade3(c, m, k, 0.35, 0, [-0.5, 0.9, 0.3], '#2a1206', 2); draw3(c, m, k, {spec: 0.35, amb: 0.5, dark: '#5a2a1a'}); [0.98, 1.1].forEach((o) => { const a = pr([s * (2.3 + o), 0.03, z - 0.55]), b = pr([s * (2.3 + o), 0.03, z + 0.55]); L(c, [a, b], '#f4ead2', 7 * (11 / (11 - a[2] * 0.0 + 3)) * (1 + (z + 7) * 0.09)); }); });
    shade3(c, roll, k, 0.5, 0, [-0.5, 0.9, 0.3], '#1a0a10', 3); draw3(c, [...roll, ...end(-1), ...end(1)], k, {spec: 0.05, amb: 0.45, dark: '#14102a'});
    c.globalCompositeOperation = 'lighter'; full(c, rg(c, 960, 250, 900, '0 #ffb35a 0.22,1 #ffb35a 0')); c.globalCompositeOperation = 'source-over'; grain(c, 0.05); vig(c, 0.35, '#1a0a10');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
