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
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** bot angsa masuk terowong hati; bot terapung ke dalam, hati berlapis */
const HT = 'M0 300C-330 60 -300 -230 -130 -230C-50 -230 0 -170 0 -110C0 -170 50 -230 130 -230C300 -230 330 60 0 300Z', HK = ['#ffe3e6', '#ffc9d2', '#ffa8ba', '#fb869f', '#f0607f', '#d9405f', '#b82a49', '#8f1c38', '#6a1029'];
const swan = (c: C2, s: number, dir: number) => { c.scale(s * dir, s); const pl = (d: string, k: string) => { at(c, 5, 9, 0, 1, 1, () => P(c, d, '#3a061a44')); P(c, d, k); }; pl('M-150 6C-170 -60 -120 -96 -60 -84C-90 -60 -70 -34 -40 -30H60C76 -70 96 -110 80 -156C70 -190 100 -222 136 -206C160 -194 160 -170 156 -158C150 -176 126 -178 126 -152C134 -90 150 -40 130 6Q0 50 -150 6Z', '#ffffff'); pl('M-136 -6C-150 -50 -110 -84 -50 -76C-70 -56 -56 -36 -30 -28C10 -20 30 -14 40 2C-20 30 -100 24 -136 -6Z', '#ffe9ee'); pl('M-116 -12C-120 -44 -90 -64 -50 -60C-62 -44 -40 -24 -6 -14C-40 14 -90 10 -116 -12Z', '#ffd3dd'); P(c, 'M154 -180L196 -168L156 -156Z', '#ff9a3c'); E(c, 134, -184, 6, 6, '#2a0a1a'); pl('M-46 -44H44V-16H-46Z', '#d9405f'); P(c, 'M-30 -52C-44 -62 -40 -76 -30 -76C-25 -76 -22 -72 -22 -69C-22 -72 -19 -76 -14 -76C-4 -76 0 -62 -14 -52L-22 -46Z', '#f0607f'); };
export const C0893SwanBoatTunnel: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#fff3e6'); const n = HK.length, CX = 960, CY = 430; E(c, CX, 470, 260, 260, '#ffe08a'); for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12 + (TAU / 12) * t; P(c, `M${CX} 470L${CX + 520 * Math.cos(a)} ${470 + 520 * Math.sin(a)}L${CX + 520 * Math.cos(a + 0.24)} ${470 + 520 * Math.sin(a + 0.24)}Z`, '#ffe9b0'); }
    const wv = (y: number, a: number, p: number, k: string, v: number) => { let d = `M-40 1120V${y}`; for (let x = -40; x <= 1960; x += 20) d += `L${x} ${(y + a * Math.sin(TAU * (x / 480 - t * v + p))).toFixed(1)}`; at(c, 0, -7, 0, 1, 1, () => P(c, d + 'V1120Z', '#3a061a3a')); P(c, d + 'V1120Z', k); }; const WK = ['#9fd8e8', '#7cc4dc', '#5aaccc', '#3f92b8', '#2c789f', '#1f6088', '#164a6e', '#0f3858', '#0a2a46'];
    for (let i = 0; i < n; i++) { const z = 0.62 * Math.pow(1.285, i), br = 1 + 0.018 * wave(t, 2, -i * 0.09), y = 640 + i * 46 + i * i * 1.6; if (i > 0) { const p = new Path2D(); p.rect(-60, -60, W + 120, H + 200); p.addPath(new Path2D(HT), new DOMMatrix([z * br, 0, 0, z * br, CX + 6 * wave(t, 1, i * 0.11) * i * 0.4, CY - 10 + i * 2])); c.save(); c.translate(0, 12 + i * 2); c.globalAlpha = 0.28; c.fillStyle = '#3a061a'; c.fill(p, 'evenodd'); c.restore(); c.fillStyle = HK[i]; c.fill(p, 'evenodd'); c.save(); c.clip(p, 'evenodd'); const r = mulberry32(i * 5); for (let j = 0; j < 16; j++) { const a = r() * TAU, d = z * (270 + r() * 90), x = CX + d * Math.cos(a), yy = CY + d * 0.86 * Math.sin(a), s = (0.03 + r() * 0.045) * z; at(c, x, yy, (r() - 0.5) * 0.8 + 0.1 * wave(t, 2, r()), s, s, () => P(c, HT, mix(HK[i], j % 2 ? '#ffffff' : '#3a061a', 0.16))); } c.restore(); } wv(y, 9 + i * 1.6, i * 0.23, WK[i], i % 2 ? 2 : -2); if (i === 2 || i === 5) { const big = i === 5, u = mod(t + (big ? 0 : 0.5)), x = big ? lerp(-260, 2180, u) : lerp(1560, 360, u), s = big ? 1.28 : 0.56, yy = y + 26 * s + (9 + i) * Math.sin(TAU * (x / 480 - t * (i % 2 ? 2 : -2) + i * 0.23)); c.save(); if (!big) { c.beginPath(); c.rect(CX - 330, 0, 660, H); c.clip(); } at(c, x, yy, 0.05 * wave(t, 4), 1, 1, () => swan(c, s, big ? 1 : -1)); c.restore(); wv(y + 24 * s, 7 + i, i * 0.23 + 0.4, mix(WK[i], '#ffffff', 0.12), i % 2 ? -1 : 1); } } grain(c, 0.09);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
