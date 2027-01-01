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
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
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
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** rantaian bola felt warna pada tali; bola bergolek dan beratur macam ulat, jarum menarik tali */
const KK = ['#e4473f', '#f6b93b', '#2f7fd1', '#f7efe0', '#38a67c', '#f08ab0'], FZ = (() => { const r = mulberry32(8); return arr(6, () => arr(330, () => ({a: r() * TAU, q: Math.sqrt(r()), l: 6 + r() * 12, b: r() * TAU, v: r()}))); })();
const WD = bake((c) => { full(c, lg(c, 0, 0, 0, 560, '0 #f2dcc0,1 #e7c49a')); full(c, rg(c, 480, 160, 900, '0 #fff6e6 0.9,1 #fff6e6 0')); const r = mulberry32(3); c.save(); c.beginPath(); c.rect(0, 560, W, 520); c.clip(); for (let i = 0; i < 6; i++) { const y = 560 + i * i * 9 + i * 48, h = 60 + i * 19; c.fillStyle = mix('#a86a3a', '#c48650', r()); c.fillRect(0, y, W, h + 4); for (let j = 0; j < 12; j++) P(c, `M0 ${y + r() * h}C500 ${y + r() * h} 1300 ${y + r() * h} 1920 ${y + r() * h}`, null, '#5f361955', 1.5 + r() * 2); c.fillStyle = '#4a2810aa'; c.fillRect(0, y, W, 3); } c.restore(); c.fillStyle = lg(c, 0, 560, 0, 640, '0 #4a2810 0.35,1 #4a2810 0'); c.fillRect(0, 560, W, 80); });
const felt = (c: C2, x: number, y: number, R: number, k: string, set: typeof FZ[0], rot: number) => { E(c, x, y, R, R, rg(c, x, y, R * 1.05, `0 ${mix(k, '#ffffff', 0.25)},0.55 ${k},1 ${mix(k, '#2a1020', 0.45)}`, x - R * 0.35, y - R * 0.4)); c.lineWidth = 1.7; for (const s of set) { const a = s.a + rot, q = s.q * R * 1.02, lx = Math.cos(a) * q, ly = Math.sin(a) * q, lit = clamp(0.55 - (lx + ly * 1.2) / (R * 2.6)); c.strokeStyle = al(mix(mix(k, '#2a1020', 0.5), mix(k, '#ffffff', 0.6), lit + (s.v - 0.5) * 0.4), 0.55); c.beginPath(); c.moveTo(x + lx, y + ly); c.quadraticCurveTo(x + lx + Math.cos(s.b) * s.l * 0.6, y + ly + Math.sin(s.b) * s.l * 0.6, x + lx + Math.cos(s.b + 0.9) * s.l, y + ly + Math.sin(s.b + 0.9) * s.l); c.stroke(); } };
export const C0823FeltBallGarland: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    WD(c); const T = Math.floor(t * 120 + 1e-6) / 120, n = 13, gap = 136, sh = T * 2 * gap * 3, ps = (i: number) => { const x = 1560 - i * gap * 0.93, u = x / 560, hum = Math.max(0, Math.sin(TAU * (u - T * 4))); return {x: x + 26 * Math.sin(TAU * (u - T * 4) + 1.2), y: 800 - 92 * hum, h: hum}; }; const pts = arr(n, ps), jit = mulberry32(Math.floor(T * 120) % 120);
    pts.forEach((p) => shadow(c, p.x + 20, 872, 92 - p.h * 20, 20, 0.45 - p.h * 0.2, '#2a1206')); const nd = {x: 1712 + 20 * wave(T, 4), y: 790 + 24 * wave(T, 4, 0.3)};
    c.beginPath(); c.moveTo(nd.x, nd.y); pts.forEach((p) => c.lineTo(p.x, p.y)); c.strokeStyle = '#fff4dc'; c.lineWidth = 6; c.stroke();
    pts.forEach((p, i) => felt(c, p.x + jit() * 2, p.y + jit() * 2, 63, KK[i % 6], FZ[i % 6], i * 1.3 + Math.round(sh / 30) * 0 + (p.x / 90)));
    shadow(c, nd.x + 90, 880, 120, 12, 0.3, '#2a1206'); at(c, nd.x, nd.y, -0.12 + 0.05 * wave(T, 4, 0.1), 1, 1, () => { P(c, 'M0 -9L170 -2L190 0L170 3L0 9Q-16 0 0 -9Z', lg(c, 0, -9, 0, 9, '0 #ffffff,0.45 #c5ccd2,1 #7d868e')); E(c, 12, 0, 13, 3.6, '#5d3a1e'); });
    [[190, 700, 1, 46], [330, 680, 2, 38], [1800, 980, 0, 74]].forEach(([x, y, k, R], i) => { shadow(c, x + 14, y + R * 0.95, R * 1.3, R * 0.28, 0.4, '#2a1206'); felt(c, x, y, R, KK[k + 1], FZ[i], i); });
    grain(c, 0.06); vig(c, 0.25, '#3a1c0a');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
