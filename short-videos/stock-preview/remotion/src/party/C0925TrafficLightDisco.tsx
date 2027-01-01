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
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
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

/** lampu isyarat menari; membengkok, lampu bertukar ikut rentak */

export const C0925TrafficLightDisco: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #0c1030,0.6 #2a2560,0.74 #4f3478')); const r = mulberry32(8); for (let l = 0; l < 3; l++) { let x = -30; while (x < W) { const w = 70 + r() * 110, h = (160 + r() * 330) * (1 - l * 0.16), k = ['#1d1f4f', '#171a42', '#101232'][l], b = 800; c.fillStyle = k; c.fillRect(x, b - h, w, h); for (let j = 0; j < h / 34 - 1; j++) for (let i = 0; i < w / 26 - 1; i++) { const q = r(); if (q > 0.55) { c.fillStyle = al(['#ffd88a', '#8fc8ff', '#ff9ac8'][Math.floor(q * 97) % 3], 0.35 + 0.45 * (0.5 + 0.5 * wave(t, 1 + Math.floor(q * 31) % 3, q * 7))); c.fillRect(x + 10 + i * 26, b - h + 14 + j * 34, 12, 17); } } x += w + 6; } } c.fillStyle = lg(c, 0, 800, 0, H, '0 #2a2a52,1 #14142e'); c.fillRect(0, 800, W, 280); for (let i = 0; i < 9; i++) L(c, [[300 + i * 190, 830], [360 + i * 190, 830], [330 + i * 220 - 60, 1080], [200 + i * 220 - 60, 1080]], '', 0, true, '#ffffff26');
    const bt = t * 8 + 0.35, st = Math.floor(bt + 1e-9) % 4, ph = mod(bt), th = sm(0, 0.16, ph) * Math.exp(-Math.max(0, ph - 0.16) * 5), ev = sm(0, 0.1, ph) * (1 - sm(0.88, 1, ph)), act = [0, 1, 2, 1][st], KL = ['#ff3b4a', '#ffc62e', '#2fe08a'], on = (i: number) => (i === act ? 0.08 + (0.47 + 0.45 * th) * ev : 0.08), X = 640, GY = 940; const bend = (v: number) => 96 * wave(t, 4) * Math.sin(v * 1.5) * v + 30 * wave(t, 2, 0.1) * v, px = (v: number) => X + bend(v), py = (v: number) => GY - v * 720 - 20 * th * 0; soft(c, (o) => { const k = KL[act]; E(o, px(0.75), py(0.72), 480, 480, rg(o, px(0.75), py(0.72), 480, `0 ${k} ${((0.42 + 0.3 * th) * ev).toFixed(3)},1 ${k} 0`)); E(o, X, 990, 620, 90, rg(o, X, 990, 620, `0 ${k} ${((0.4 + 0.25 * th) * ev).toFixed(3)},1 ${k} 0`)); }, 0, 8, 'lighter'); for (let i = 0; i < 3; i++) { const a = -0.9 + i * 0.9 + 0.5 * wave(t, 1, i / 3); c.save(); c.globalCompositeOperation = 'lighter'; const q = (b: number, R: number) => `${px(0.9) + R * Math.sin(b)} ${py(0.9) - R * Math.cos(b)}`; P(c, `M${px(0.9)} ${py(0.9)}L${q(a - 0.09, 1100)}L${q(a + 0.09, 1100)}Z`, rg(c, px(0.9), py(0.9), 1000, `0 ${KL[(i + st) % 3]} ${(0.34 * ev).toFixed(3)},1 ${KL[(i + st) % 3]} 0`)); c.restore(); }
    E(c, X, GY + 8, 150, 20, '#05061888'); for (const s of [-1, 1]) { const u = Math.max(0, s * wave(t, 4)) * 30; at(c, X + s * 52, GY - u, 0, 1, 1, () => P(c, `M${-34} 4Q-36 -26 0 -26Q${s * 46} -24 ${s * 58} -2Q${s * 58} 8 ${s * 44} 8H${-s * 24}Q-34 8 -34 4Z`, '#ffd24a', '#14142e', 6)); P(c, `M${px(0.1)} ${py(0.1)}Q${X + s * 46} ${GY - 60} ${X + s * 50} ${GY - 22 - u}`, null, '#5a6288', 22); } L(c, arr(16, (i) => [px(0.08 + i * 0.03), py(0.08 + i * 0.03)]), '#2f3560', 44); L(c, arr(16, (i) => [px(0.08 + i * 0.03) - 7, py(0.08 + i * 0.03)]), '#7a84b0', 15); const sl = 24, hw = (v: number) => 112, E1 = arr(sl + 1, (i) => { const v = 0.46 + (i / sl) * 0.56; return [px(v), py(v)]; }); for (const s of [-1, 1]) { const v = 0.72, a = wave(t, 4, s > 0 ? 0 : 0.5), x0 = px(v) + s * 104, y0 = py(v), hx = x0 + s * (150 + 20 * a), hy = y0 - 60 - 120 * a; P(c, `M${x0} ${y0}Q${x0 + s * 120} ${y0 + 50 - 40 * a} ${hx} ${hy}`, null, '#14142e', 26); P(c, `M${x0} ${y0}Q${x0 + s * 120} ${y0 + 50 - 40 * a} ${hx} ${hy}`, null, '#5a6288', 14); E(c, hx, hy, 29, 29, '#ffffff', '#14142e', 7); L(c, [[hx, hy - 20], [hx + s * 7, hy - 52]], '#14142e', 21); L(c, [[hx, hy - 20], [hx + s * 7, hy - 52]], '#ffffff', 9); }
    const body = (ex: number, k: string | CanvasGradient) => { c.beginPath(); E1.forEach((p) => c.lineTo(p[0] - hw(0) - ex, p[1])); c.quadraticCurveTo(E1[sl][0], E1[sl][1] - 60 - ex * 2, E1[sl][0] + hw(0) + ex, E1[sl][1]); [...E1].reverse().forEach((p) => c.lineTo(p[0] + hw(0) + ex, p[1])); c.quadraticCurveTo(E1[0][0], E1[0][1] + 40 + ex, E1[0][0] - hw(0) - ex, E1[0][1]); c.closePath(); c.fillStyle = k; c.fill(); }; body(13, '#14142e'); body(0, lg(c, X - 150, 0, X + 190, 0, '0 #5a66a0,0.3 #3a4278,1 #232850')); for (let i = 0; i < 3; i++) { const v = 0.93 - i * 0.185, x = px(v), y = py(v), k = KL[i], o = on(i); P(c, `M${x - 92} ${y + 8}C${x - 96} ${y - 100} ${x + 96} ${y - 100} ${x + 92} ${y + 8}L${x + 74} ${y}C${x + 70} ${y - 72} ${x - 70} ${y - 72} ${x - 74} ${y}Z`, '#14142e'); E(c, x, y + 6, 71, 71, '#14142e'); E(c, x, y + 6, 62 + 3 * o * th, 62 + 3 * o * th, rg(c, x, y + 6, 66, `0 ${mix(mix(k, '#0c0c20', 0.72), mix(k, '#ffffff', 0.72), o)},0.55 ${mix(mix(k, '#0c0c20', 0.74), k, o)},1 ${mix(mix(k, '#0c0c20', 0.84), mix(k, '#0c0c20', 0.2), o)}`, x - 12, y - 8)); const w = o > 0.3; for (const s of [-1, 1]) { if (i === act) P(c, `M${x + s * 23 - 10} ${y}Q${x + s * 23} ${y - 17} ${x + s * 23 + 10} ${y}`, null, '#14142e', 7); else E(c, x + s * 23, y, 7, 7, '#14142e'); } P(c, w ? `M${x - 17} ${y + 20}Q${x} ${y + 46} ${x + 17} ${y + 20}Z` : `M${x - 11} ${y + 26}H${x + 11}`, w ? '#14142e' : null, '#14142e', 6); }
    for (let i = 0; i < 26; i++) { const q = mulberry32(i + 5), x = q() * W, y = 850 + q() * 210, w = 30 + q() * 90; E(c, x, y, w, 5 + q() * 5, al(KL[(i + st) % 3], (0.1 + 0.24 * th) * ev * (1 - Math.abs(x - X) / 1500))); } for (let i = 0; i < 16; i++) { const q = mulberry32(i + 90), u = mod(q() + t * 2), x = q() * W, a = Math.sin(u * Math.PI); P(c, star(x, 800 - u * 700, 17 * a, 5 * a, 4), al(KL[i % 3], 0.8)); } grain(c, 0.045); vig(c, 0.3, '#05061a');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
