import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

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
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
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

/** gulungan tiket kosong; terburai dan mengalir */
const HW = 0.62, TL = 1.5;
export const C0865TicketRoll: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, W, H, '0 #fff1df,1 #f3c9a8')); c.fillStyle = rg(c, 480, 200, 1000, '0 #ffffff 0.8,1 #ffffff 0'); c.fillRect(0, 0, W, H); const k: Cam = {x: 800, y: 760, s: 160, rx: 0.46, ry: 0.5, d: 14}, R = 1.45, sh = t * TL * 6, path = (s: number): V3 => { if (s < 0) { const a = -s / R; return [-2.6 - R * Math.sin(a), R - R * Math.cos(a), 0]; } const x = -2.6 + s; return [x, 0.02 + 0.34 * Math.pow(Math.sin(clamp(s / 11) * Math.PI), 0.7) * (1 + Math.sin(TAU * (s / 2.4 - t * 2))) * 0.62, 0.18 * Math.sin(s * 0.7 + TAU * t)]; }; const A: Face[] = [];
    const colAt = (s: number, v: number) => { const q = mod(s - sh, TL) / TL, e = Math.abs(v); return q < 0.035 || q > 0.965 ? '#fff6e6' : e > 0.86 ? (mod(q * 14) < 0.5 ? '#c41f2e' : '#fff0d8') : e > 0.74 ? '#fff0d8' : q > 0.12 && q < 0.88 && e < 0.56 ? (q < 0.15 || q > 0.85 || e > 0.5 ? '#fff0d8' : e < 0.24 && q > 0.3 && q < 0.7 ? '#fff0d8' : '#e63a42') : '#d42a38'; };
    const st = 0.05; for (let s = -R * TAU * 0.98; s < 10.6; s += st) { const a = path(s), b = path(s + st * 1.05); for (let j = 0; j < 14; j++) { const v0 = -1 + j / 7, v1 = -1 + (j + 1) / 7; A.push({p: [[a[0], a[1], a[2] + v0 * HW], [b[0], b[1], b[2] + v0 * HW], [b[0], b[1], b[2] + v1 * HW], [a[0], a[1], a[2] + v1 * HW]], c: colAt(s, (v0 + v1) / 2), s: 0.25}); } }
    const side = (z: number): Face[] => { const o: Face[] = []; for (let q = 0; q < 11; q++) { const r0 = R - 0.02 - q * 0.088, r1 = r0 - 0.088; for (let i = 0; i < 40; i++) { const a = (i * TAU) / 40, b = ((i + 1) * TAU) / 40, f = (r: number, w: number): V3 => [-2.6 + r * Math.sin(w), R - r * Math.cos(w), z]; o.push({p: [f(r0, a), f(r0, b), f(r1, b), f(r1, a)], c: q > 8 ? '#c99a66' : q % 2 ? '#f6dcc4' : '#d9505a', s: 0.05}); } } return o; }; A.push(...side(HW * 0.99)); const core = tf(lathe([[0.48, -HW], [0.48, HW]], 24, () => '#a87848'), rx(Math.PI / 2), mv(-2.6, R, 0)); A.push(...core); const loose = (x: number, z: number, a: number): Face[] => { const o: Face[] = []; for (let i = 0; i < 15; i++) for (let j = 0; j < 8; j++) { const q0 = i / 15, q1 = (i + 1) / 15, v0 = -1 + j / 4, v1 = -1 + (j + 1) / 4; o.push({p: [[(q0 - 0.5) * TL, 0.03, v0 * HW], [(q1 - 0.5) * TL, 0.03, v0 * HW], [(q1 - 0.5) * TL, 0.03, v1 * HW], [(q0 - 0.5) * TL, 0.03, v1 * HW]], c: colAt(sh + ((q0 + q1) / 2) * TL, (v0 + v1) / 2), s: 0.1}); } return tf(o, ry(a), mv(x, 0, z)); }; A.push(...loose(-0.6, 2.5, 0.5), ...loose(1.6, 2.9, -0.35), ...loose(-3.2, 2.9, -0.2));
    shade3(c, A, k, 0.38, 0, [-0.5, 0.9, 0.35], '#7a2a14', 3); draw3(c, A, k, {amb: 0.5, dark: '#5a0a1a', l: [-0.45, 0.85, 0.6]}); grain(c, 0.045); vig(c, 0.2, '#7a2a14', 800, 500);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
