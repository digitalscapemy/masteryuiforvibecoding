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
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Lukis f pada resolusi rendah + kabur, kemudian besarkan: glow / bayang / fokus lembut yang murah. */
const soft = (c: C2, f: (o: C2) => void, blur = 3, q = 4, op: GlobalCompositeOperation = 'source-over', a = 1) => {
  const o = document.createElement('canvas'); o.width = W / q; o.height = H / q; const x = o.getContext('2d', {willReadFrequently: true})!; x.scale(1 / q, 1 / q); x.lineCap = x.lineJoin = 'round'; f(x);
  c.save(); c.globalCompositeOperation = op; c.globalAlpha = a; c.imageSmoothingQuality = 'high';
  if (blur) { const b = document.createElement('canvas'); b.width = o.width; b.height = o.height; const y = b.getContext('2d', {willReadFrequently: true})!; y.filter = `blur(${blur}px)`; y.drawImage(o, 0, 0); c.drawImage(b, 0, 0, W, H); } else c.drawImage(o, 0, 0, W, H);
  c.restore();
};
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };
type Cam = {x: number; y: number; s: number; rx: number; ry?: number; d?: number};
const cam3 = (k: Cam) => { const a = ry(k.ry ?? 0), b = rx(k.rx), d = k.d ?? 12; return (p: V3): V3 => { const q = b(a(p)), f = d / (d - q[2]); return [k.x + q[0] * k.s * f, k.y - q[1] * k.s * f, q[2]]; }; };

/** menara buaian terbang; buaian berpusar mengembang */
const SK = bake((c) => { full(c, lg(c, 0, 0, 0, H, '0 #2b1a55,0.3 #7a2f78,0.55 #e0555a,0.75 #ff9a4a,0.92 #ffd37a')); soft(c, (o) => { const r = mulberry32(17); for (let i = 0; i < 70; i++) { const y = 60 + r() * 760, x = r() * W, w = 160 + r() * 420; E(o, x, y, w, 8 + r() * 24, al(y < 330 ? ['#5a2a78', '#c8507a'][i % 2] : ['#ff8a5a', '#ffd08a', '#b8406a'][i % 3], 0.35)); } }, 4, 6); });
export const C0856SwingTower: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    SK(c); E(c, 1240, 860, 360, 360, rg(c, 1240, 860, 360, '0 #fff6c8,0.3 #ffe08a 0.9,0.32 #ffc05a 0.5,1 #ff9a4a 0')); const k: Cam = {x: 1240, y: 900, s: 100, rx: -0.16, d: 22}, pr = cam3(k), ink = '#1c0f33', R = TAU * t, lean = 0.68 + 0.07 * wave(t, 1), top = 6.3 + 0.35 * wave(t, 1, 0.2); const ring = (r: number, y: number) => arr(49, (i) => pr([r * Math.cos((i * TAU) / 48), y, r * Math.sin((i * TAU) / 48)]));
    type S = {z: number; p: number[]; q: number[]; d: number}; const ST: S[] = []; for (const [n, r, l, o] of [[18, 2.55, 3.2, 0], [12, 1.75, 2.4, 0.13]] as const) for (let i = 0; i < n; i++) { const a = (i * TAU) / n + R * 1 + o, sw = lean + 0.025 * wave(t, 3, i / n), e = r + l * Math.sin(sw), y = top - 0.1 - l * Math.cos(sw); ST.push({p: pr([r * Math.cos(a), top - 0.1, r * Math.sin(a)]), q: pr([e * Math.cos(a + 0.06), y, e * Math.sin(a + 0.06)]), z: Math.sin(a), d: a}); } const chair = (s: S) => { const f = 20 / (22 - s.q[2]); L(c, [s.p, [s.q[0] - 7 * f, s.q[1]]], ink, 2); L(c, [s.p, [s.q[0] + 7 * f, s.q[1]]], ink, 2); const a = Math.atan2(s.q[1] - s.p[1], s.q[0] - s.p[0]) - Math.PI / 2; at(c, s.q[0], s.q[1], a, f, f, () => { P(c, 'M-13 -6H13V22H18V28H-18V22H-13Z', ink); L(c, [[-13, 8], [13, 8]], ink, 4); P(c, 'M-18 28L-15 44M18 28L15 44', null, ink, 3); }); };
    ST.sort((a, b) => a.z - b.z); ST.filter((s) => s.z < 0).forEach(chair); const b = pr([0, 0, 0]), h = pr([0, top, 0]); P(c, `M${b[0] - 60} 930L${b[0] - 30} ${h[1]}H${b[0] + 30}L${b[0] + 60} 930Z`, ink); for (let i = 0; i < 12; i++) { const u = i / 12, y = lerp(900, h[1] + 40, u), w = lerp(56, 32, u); L(c, [[b[0] - w, y], [b[0] + w, y - 30]], '#e0555a77', 4); }
    const c1 = ring(2.9, top + 0.1), c2 = ring(0.4, top + 1.15); P(c, 'M' + c1.map((p) => `${p[0]} ${p[1]}`).join('L') + 'Z', ink); L(c, [c1[24], c2[24], c2[0], c1[0]], ink, 0, true, ink); for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12 + R; if (Math.sin(a) < 0) continue; const p = pr([2.9 * Math.cos(a), top + 0.1, 2.9 * Math.sin(a)]), q = pr([0.4 * Math.cos(a), top + 1.15, 0.4 * Math.sin(a)]), p2 = pr([2.9 * Math.cos(a + 0.26), top + 0.1, 2.9 * Math.sin(a + 0.26)]); L(c, [p, q, p2], ink, 0, true, '#8f3a6a'); } const tp = pr([0, top + 1.2, 0]); L(c, [[tp[0], tp[1]], [tp[0], tp[1] - 86]], ink, 6); const fw = 9 * wave(t, 4); P(c, `M${tp[0]} ${tp[1] - 86}Q${tp[0] + 34} ${tp[1] - 92 + fw} ${tp[0] + 70} ${tp[1] - 72 - fw}Q${tp[0] + 34} ${tp[1] - 62 + fw} ${tp[0]} ${tp[1] - 52}Z`, '#e0555a');
    for (let i = 0; i < 48; i++) { const a = (i * TAU) / 48 + R; if (Math.sin(a) < 0) continue; const p = pr([2.92 * Math.cos(a), top + 0.02, 2.92 * Math.sin(a)]), o = 0.5 + 0.5 * wave(t, 8, i / 4); E(c, p[0], p[1], 20, 20, rg(c, p[0], p[1], 20, `0 #ffe9a8 ${(0.9 * o).toFixed(3)},1 #ffb35a 0`)); E(c, p[0], p[1], 4, 4, '#fff6d8'); } ST.filter((s) => s.z >= 0).forEach(chair);
    const r = mulberry32(3); let g = 'M0 1080V960'; for (let i = 0; i <= 48; i++) g += `L${i * 40} ${930 - r() * 26 - (i % 9 === 4 ? 30 : 0)}`; P(c, g + 'V1080Z', ink); [[120, 60], [330, 84], [1680, 76], [1830, 58]].forEach(([x, s]) => { P(c, `M${x - s} 940L${x - s * 0.8} ${940 - s * 0.9}L${x} ${940 - s * 1.9}L${x + s * 0.8} ${940 - s * 0.9}L${x + s} 940Z`, ink); P(c, `M${x} ${940 - s * 1.9}V${940 - s * 2.5}l26 9l-26 9`, null, ink, 3); }); for (let i = 0; i < 30; i++) { const x = i * 66 + 20, y = 905 + 16 * Math.sin(i), o = 0.4 + 0.6 * (0.5 + 0.5 * wave(t, 2, i * 0.37)); E(c, x, y, 5, 5, al('#ffd98a', o)); } grain(c, 0.07); vig(c, 0.3, '#14082a');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
