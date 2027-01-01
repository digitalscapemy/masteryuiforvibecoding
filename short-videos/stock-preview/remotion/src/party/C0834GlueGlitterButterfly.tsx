import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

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
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const ramp = (cs: string[], u: number) => { const k = mod(u) * cs.length, i = Math.floor(k) % cs.length; return mix(cs[i], cs[(i + 1) % cs.length], k - Math.floor(k)); };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** gliter dicurah atas bentuk gam kupu-kupu; butiran jatuh melekat, lebihan ditiup */
const WG = 'M0 -40C40 -170 190 -300 300 -250C390 -205 350 -60 220 -10C300 20 320 130 240 190C160 240 50 160 0 30Z', GL = (() => { const r = mulberry32(88); return arr(9500, () => ({x: -560 + r() * 1120, y: -420 + r() * 800, d: r(), h: r(), g: r(), s: 3.4 + r() * 6})); })(); let IN: boolean[] | null = null;
export const C0834GlueGlitterButterfly: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#0d0d14'); full(c, rg(c, 700, 480, 900, '0 #2a2a3c,1 #08080d')); const X = 700, Y = 560, PA = new Path2D(WG), PB = new Path2D(); PB.addPath(PA, new DOMMatrix([-1, 0, 0, 1, 0, 0])); const body = new Path2D('M-15 -70Q0 -110 15 -70L12 170Q0 210 -12 170Z');
    if (!IN) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); IN = GL.map((g) => c.isPointInPath(PA, g.x, g.y) || c.isPointInPath(PB, g.x, g.y) || c.isPointInPath(body, g.x, g.y)); c.restore(); }
    const u = mod(t + 0.62), tilt = -0.12; at(c, X, Y, tilt, 1.12, 1.12, () => { c.fillStyle = '#ffffff16'; c.fill(PA); c.fill(PB); c.fill(body); c.strokeStyle = '#ffffff3a'; c.lineWidth = 7; c.stroke(PA); c.stroke(PB); for (const s of [-1, 1]) { P(c, `M0 -84Q${s * 30} -190 ${s * 90} -214`, null, '#ffffff3a', 7); E(c, s * 90, -214, 9, 9, '#ffffff3a'); } });
    c.save(); c.translate(X, Y); c.rotate(tilt); c.scale(1.12, 1.12); GL.forEach((g, i) => { const ins = IN![i]; if (!ins && g.d > 0.3) return; const ld = 0.02 + g.d * 0.42, v = (u - ld) / 0.07; if (v < 0) return; const fall = clamp(v), bl = ins ? clamp((u - 0.9 - g.g * 0.03) / 0.07) : clamp((u - 0.5 - g.g * 0.1) / 0.12); if (bl >= 1) return; const x = g.x + bl * bl * (900 + g.h * 500), y = g.y - (1 - fall) * (1 - fall) * 240 - bl * (60 + 240 * g.h) + Math.sin(bl * 9 + g.h * 6) * 26 * bl, tw = pulse(t * 1, mod(g.h * 3.1 + (g.x + g.y) / 1400), 0.045), hue = mod(g.x / 700 + g.y / 500 + g.h * 0.35 + t), k = ramp(['#ff5fb0', '#ffd24a', '#5fffd0', '#4aa8ff', '#b46bff'], hue); const s = g.s * (1 + (1 - fall) * 1.6) * (1 - bl * 0.4); c.fillStyle = tw > 0.5 ? '#ffffff' : mix(mix(k, '#14101f', 0.35 * g.g), '#ffffff', tw * 0.9); c.globalAlpha = fall * (1 - bl * 0.7); c.fillRect(x - s / 2, y - s / 2, s, s * (0.6 + 0.6 * g.g)); if (ins && tw > 0.93 && g.g > 0.8 && bl === 0) P(c, star(x, y, 22 + 18 * g.h, 2, 4), '#ffffff'); }); c.restore(); c.globalAlpha = 1;
    vig(c, 0.45); grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
