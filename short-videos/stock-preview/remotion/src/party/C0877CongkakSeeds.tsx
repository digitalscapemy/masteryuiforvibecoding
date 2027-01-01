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

/** papan congkak kayu dengan biji; biji melompat lubang ke lubang */
const PITS: V3[] = [...arr(7, (i) => [(i - 3) * 1.18, 0, 0.72] as V3), [4.95, 0, 0], ...arr(7, (i) => [(3 - i) * 1.18, 0, -0.72] as V3), [-4.95, 0, 0]], RP = (i: number) => (i === 7 || i === 15 ? 0.66 : 0.46), SD = tf(ball(0.155, 5, (i, j) => (j === 2 ? '#fff3df' : i % 3 ? '#f2d9b8' : '#e8c08a')), (p) => [p[0], p[1] * 0.62, p[2] * 0.78]);
export const C0877CongkakSeeds: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #e9c99a,0.45 #d8a870,1 #8f5a30')); soft(c, (o) => { o.fillStyle = '#6a8f5a'; o.fillRect(0, 0, W, 300); const r = mulberry32(7); for (let i = 0; i < 70; i++) E(o, r() * W, r() * 300, 40 + r() * 70, 30 + r() * 50, al(['#a8c878', '#f2e8a8', '#3f6a3f'][i % 3], 0.5)); for (let i = 0; i < 5; i++) { o.fillStyle = '#5a3418'; o.fillRect(i * 430 + 60, 0, 46, 330); } o.fillRect(0, 290, W, 40); }, 6, 6); c.fillStyle = lg(c, 0, 320, 0, H, '0 #b87c48,1 #7a4820'); c.fillRect(0, 326, W, 754); for (let i = 0; i < 12; i++) { const y = 326 + i * 20 + i * i * 4.4; L(c, [[0, y], [W, y]], '#4a260e66', 4); } const r0 = mulberry32(3); for (let i = 0; i < 40; i++) P(c, `M0 ${340 + r0() * 740}C640 ${340 + r0() * 740} 1280 ${340 + r0() * 740} 1920 ${340 + r0() * 740}`, null, '#4a260e18', 3);
    const k: Cam = {x: 960, y: 720, s: 142, rx: 0.78, ry: 0.12 * wave(t, 1), d: 17}, pj = cam3(k), L1: V3 = [-0.5, 0.9, 0.45]; const OUT = (f: number, y: number): V3[] => arr(64, (i) => { const a = (i * TAU) / 64, x = Math.cos(a), z = Math.sin(a); return [Math.sign(x) * Math.pow(Math.abs(x), 0.62) * 5.9 * f + (Math.abs(x) > 0.9 ? Math.sign(x) * 0.35 * f : 0), y, Math.sign(z) * Math.pow(Math.abs(z), 0.72) * 1.55 * f] as V3; }); const a0 = OUT(0.9, -0.62), a1 = OUT(1, 0), side: Face[] = a0.map((p, i) => ({p: [p, a0[(i + 1) % 64], a1[(i + 1) % 64], a1[i]], c: i % 4 < 2 ? '#8a4a1e' : '#a05a28', s: 0.3})); shade3(c, [...side, {p: a1, c: '#000000'}], k, 0.5, -0.62, L1, '#2a1004', 4); draw3(c, side, k, {spec: 0.4, amb: 0.45, l: [-0.4, 0.6, 0.8], dark: '#2a0e04'});
    const top = a1.map((p) => pj(p)); L(c, top, '#e8a860', 5, true, lg(c, 200, 400, 1700, 1000, '0 #e0964e,0.4 #c87a38,1 #8f4e20')); c.save(); c.beginPath(); top.forEach((p) => c.lineTo(p[0], p[1])); c.clip(); for (let i = 0; i < 26; i++) { const a = pj([-6.5, 0, -1.7 + i * 0.13]), b = pj([6.5, 0, -1.66 + i * 0.13]), m = pj([0, 0, -1.7 + i * 0.13 + 0.1 * Math.sin(i)]); P(c, `M${a[0]} ${a[1]}Q${m[0]} ${m[1]} ${b[0]} ${b[1]}`, null, '#5a2a0e2e', 3.5); } c.restore(); PITS.forEach((p, i) => { const R = RP(i), ring = (q: number, y: number) => arr(30, (j) => pj([p[0] + q * Math.cos((j * TAU) / 30), y, p[2] + q * Math.sin((j * TAU) / 30)])), e = ring(R, 0), m = pj([p[0], -0.2, p[2]]); L(c, ring(R + 0.07, 0), '', 0, true, '#e8a860'); L(c, e, '#4a200a', 3, true, rg(c, m[0], m[1] + 14, R * 190, '0 #a8622c,0.55 #7a3e18,1 #3a1606')); }); for (let i = 0; i < 12; i++) { const p = pj([-3.55 + i * 0.645, 0, 0]); P(c, star(p[0], p[1], 17, 7, 4), '#f2c88a'); }
    // biji: 16 langkah serentak, setiap lubang hantar satu ke lubang berikut
    const A: Face[] = [], S: Face[] = [], st = t * 16, n = Math.floor(st + 1e-9), f = st - n; PITS.forEach((p, i) => { const R = RP(i), m = i === 7 || i === 15 ? 9 : 4, r = mulberry32(i * 7 + 3); for (let j = 0; j < m; j++) { const a = j * 2.4 + i, q = Math.sqrt(j / m) * R * 0.72; const pu = mod(i - n, 16) === 0 ? 1 : 0; void pu; A.push(...tf(SD, rz(r() * 0.5), ry(r() * 6), mv(p[0] + q * Math.cos(a), -0.13 + 0.05 * (j % 3), p[2] + q * Math.sin(a) * 0.9))); } }); for (let w = 0; w < 4; w++) { const i = mod(n + w * 4, 16), a = PITS[i], b = PITS[(i + 1) % 16], e = sm(0.05, 0.8, f), h = Math.sin(e * Math.PI) * 1.25, m = tf(SD, rz(e * 6), ry(w), mv(lerp(a[0], b[0], e), 0.06 + h, lerp(a[2], b[2], e))); A.push(...m); S.push(...m); } shade3(c, S, k, 0.4, 0, L1, '#2a1004', 2); draw3(c, A, k, {spec: 0.5, amb: 0.52, dark: '#4a2208', l: [-0.5, 0.8, 0.6]}); soft(c, (o) => { for (let i = 0; i < 5; i++) { const x = i * 430 - 200 + 40 * wave(t, 1); P(o, `M${x} 320H${x + 150}L${x + 420} 1080H${x + 180}Z`, '#fff0c0'); } }, 6, 8, 'lighter', 0.1); grain(c, 0.05); vig(c, 0.3, '#2a1004');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
