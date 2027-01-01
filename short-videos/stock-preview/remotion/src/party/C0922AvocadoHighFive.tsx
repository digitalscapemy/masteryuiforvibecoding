import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** dua belah avokado berlaga; melompat dan berlaga, biji berpusing */
const AV = 'M0 -250C64 -250 92 -190 104 -130C118 -66 170 -20 170 70C170 170 96 230 0 230C-96 230 -170 170 -170 70C-170 -20 -118 -66 -104 -130C-92 -190 -64 -250 0 -250Z';
export const C0922AvocadoHighFive: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#ffc9d3'); for (let j = 0; j < 8; j++) for (let i = 0; i < 14; i++) { const x = i * 150 + (j % 2) * 75, y = j * 142 + 20 - mod(t * 284, 284) + 0; for (const o of [0, 1136]) { if ((i + j) % 2) E(c, x, y + o, 11, 11, '#ffdbe2'); else P(c, `M${x} ${y + o + 15}C${x - 30} ${y + o - 8} ${x - 20} ${y + o - 26} ${x} ${y + o - 12}C${x + 20} ${y + o - 26} ${x + 30} ${y + o - 8} ${x} ${y + o + 15}Z`, '#ffb5c3'); } } P(c, 'M0 900Q960 840 1920 900V1080H0Z', '#ff9fb2'); const u = mod(t * 3), jmp = Math.sin(clamp((u - 0.16) / 0.5) * Math.PI), cr = u < 0.16 ? Math.sin((u / 0.16) * Math.PI) * 0.12 : u > 0.66 ? Math.exp(-(u - 0.66) * 16) * 0.16 * Math.cos((u - 0.66) * 34) : -0.05 * jmp, hit = u - 0.41, near = sm(0.16, 0.41, u) * (1 - sm(0.47, 0.72, u));
    const av = (s: number, pit: boolean) => { const X = 960 - s * lerp(430, 300, near), Y = 880 - jmp * 190; E(c, X, 890, 170 - jmp * 70, 22 - jmp * 8, '#e8708a66'); at(c, X, Y, s * (0.1 * near - 0.03 * wave(t, 3)), s * (1 + cr), 1 - cr, () => { for (const q of [-1, 1]) { const kn = jmp * 30; P(c, `M${q * 60} -36Q${q * (76 + kn)} ${-10 + kn * 0.2} ${q * (64 - kn * 0.3)} ${2 - kn * 0.4}`, null, '#3f6a2f', 17); E(c, q * (64 - kn * 0.3) + 12, 2 - kn * 0.4, 30, 14, '#3f6a2f'); } const am = near * (u < 0.47 ? 1 : 1 - sm(0.47, 0.7, u)); const hx = lerp(210, 250, am), hy = lerp(-180, -400, am); P(c, `M130 -230Q${200} ${lerp(-180, -270, am)} ${hx} ${hy}`, null, '#3f6a2f', 19); E(c, hx + 6, hy - 6, 29, 31, '#3f6a2f'); for (let i = 0; i < 3; i++) L(c, [[hx - 8 + i * 14, hy - 20], [hx - 14 + i * 18, hy - 48]], '#3f6a2f', 13); P(c, `M-130 -220Q-210 ${-200 + 90 * jmp * -1} -224 ${-110 - 150 * jmp}`, null, '#3f6a2f', 19); E(c, -224, -110 - 150 * jmp, 25, 25, '#3f6a2f'); c.translate(0, -230); P(c, AV, '#3f6a2f'); at(c, 0, 4, 0, 0.9, 0.915, () => P(c, AV, '#8fbf4a')); at(c, 0, 8, 0, 0.8, 0.83, () => P(c, AV, '#e9f2a0')); P(c, 'M-118 60C-120 10 -96 -20 -80 -60', null, '#ffffff99', 13); if (pit) { E(c, 0, 82, 86, 88, '#6a3f22'); E(c, 0, 82, 80, 82, rg(c, 0, 82, 86, '0 #c98a54,0.6 #9a5f34,1 #7a4626', -26, 54)); E(c, -28, 46, 20, 13, '#ffffff77', undefined, 0, -0.6); } else { E(c, 0, 82, 84, 86, '#b9cf68'); E(c, 0, 88, 76, 76, '#d3e184'); } const ey = -86, happy = u > 0.36 && u < 0.6, bl = 1 - pulse(t, 0.02, 0.01); for (const q of [-1, 1]) { if (happy) P(c, `M${q * 36 - 15} ${ey + 4}Q${q * 36} ${ey - 20} ${q * 36 + 15} ${ey + 4}`, null, '#2f2a1a', 8); else { E(c, q * 36, ey, 12, 14 * bl + 1, '#2f2a1a'); E(c, q * 36 + 4, ey - 5, 4.5, 4.5, '#fff'); } E(c, q * 62, ey + 24, 17, 11, '#ff9a8acc'); } P(c, `M-20 ${ey + 20}Q0 ${ey + (happy ? 62 : 44)} 20 ${ey + 20}Z`, '#a8364a'); if (happy) E(c, 0, ey + 38, 9, 6, '#ff8a9a'); }); }; av(1, true); av(-1, false); if (hit > 0 && hit < 0.2) { const g = hit / 0.2, y = 880 - 190 - 400; P(c, star(960, y, 120 * (0.5 + g * 0.5) * (1 - g * 0.3), 50 * (1 - g), 10), al('#fffbe0', 1 - g)); for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12, d = 80 + g * 150; if (i % 2) L(c, [[960 + d * Math.cos(a), y + d * Math.sin(a)], [960 + (d + 50 * (1 - g)) * Math.cos(a), y + (d + 50 * (1 - g)) * Math.sin(a)]], '#ffffff', 13 * (1 - g) + 0.1); else at(c, 960 + d * Math.cos(a), y + d * Math.sin(a), g * 3, 1 - g, 1 - g, () => P(c, 'M0 20C-38 -10 -26 -34 0 -16C26 -34 38 -10 0 20Z', '#ff5f7f')); } } grain(c, 0.04);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
