import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const ns = (x: number, y: number) => { const h = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }, i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };

export const G0368PoppyField: React.FC = () => {
  const t = useT();
  const D = useMemo(() => { const r = mulberry32(35); return {s: R(1500).map(() => [r() * 2000 - 40, r() * 520, r(), r(), r()]), m: R(5200).map(() => { const v = Math.pow(r(), 0.62); return [r() * 2000 - 40, v, r(), r(), r()]; }).sort((a, b) => a[1] - b[1]), p: R(430).map(() => { const v = Math.pow(r(), 0.8); return [r() * 2000 - 40, v, r(), r(), r()]; }).sort((a, b) => a[1] - b[1])}; }, []);
  const draw = (g: CanvasRenderingContext2D) => {
    g.fillStyle = '#a9cfe8'; g.fillRect(0, 0, W, H); const dab = (x: number, y: number, l: number, w: number, a: number, c: string) => { const ca = Math.cos(a), sa = Math.sin(a); g.lineCap = 'round'; g.strokeStyle = mix(c, '#1c1c30', 0.28); g.lineWidth = w; g.beginPath(); g.moveTo(x + 1, y + 2.4); g.lineTo(x + ca * l + 1, y + sa * l + 2.4); g.stroke(); g.strokeStyle = c; g.lineWidth = w * 0.92; g.beginPath(); g.moveTo(x, y); g.lineTo(x + ca * l, y + sa * l); g.stroke(); g.strokeStyle = mix(c, '#ffffff', 0.34); g.lineWidth = w * 0.2; g.beginPath(); g.moveTo(x - sa * -w * 0.24, y - ca * w * 0.24); g.lineTo(x + ca * l * 0.9 + sa * w * 0.24, y + sa * l * 0.9 - ca * w * 0.24); g.stroke(); };
    for (const [x, y, a, b, c] of D.s) { const cl = ns(x / 330 + 3, y / 120 + 1) + Math.sin(TAU * (t + x / 2600)) * 0.07, w = cl > 0.52; dab(x, y, 26 + a * 34, 15 + b * 9, 0.14 + Math.sin(x / 200) * 0.3, w ? mix(['#ffffff', '#f6ecdc', '#e3e6f0', '#fdf3e0'][Math.floor(c * 4)], '#8fb4d8', Math.max(0, 0.66 - cl) * 1.6) : ['#6fb0de', '#8cc3e8', '#5b9fd6', '#a9d3ec'][Math.floor(c * 4)]); }
    const hl = (y0: number, a: number, k: number, cs: string[], n: number, sd: number) => { const r = mulberry32(sd); for (let i = 0; i < n; i++) { const x = r() * 1960 - 20, top = y0 + Math.sin(x / k + sd) * a; dab(x, top + r() * 70, 24 + r() * 30, 13 + r() * 7, Math.cos(x / k + sd) * a / k, cs[Math.floor(r() * cs.length)]); } }; hl(500, 34, 260, ['#6f93b0', '#86a8b8', '#5f86a8'], 260, 2); hl(546, 24, 190, ['#5f9a6a', '#86b46a', '#4a8560', '#a5c46e'], 330, 7); for (let i = 0; i < 9; i++) { const r = mulberry32(i + 60), x = 90 + i * 225; for (let q = 0; q < 26; q++) dab(x + (r() - 0.5) * 64, 556 - r() * 74, 12 + r() * 12, 13, r() * 3, ['#2f6b4a', '#4a8a50', '#20553f', '#7aa858'][Math.floor(r() * 4)]); }
    const wd = (x: number, v: number) => 0.5 + 0.5 * Math.sin(TAU * (t * 2 - x / 900 - v * 0.9)); for (const [x, v, a, b, c] of D.m) { const y = 590 + v * 520, s = 0.3 + v * 1.05, w = wd(x, v), an = -Math.PI / 2 + 0.16 + w * 0.62; dab(x, y, (34 + a * 40) * s, (7 + b * 6) * s + 2, an, mix(['#4f9a3c', '#7fbf4a', '#35803c', '#a5d05a', '#5f8f34', '#c9d66a'][Math.floor(c * 6)], '#f2f5a0', w * 0.26)); }
    for (const [x, v, a, b, c] of D.p) { const y = 600 + v * 470, s = (0.2 + v * 0.95) * (0.75 + a * 0.5), w = wd(x, v), h = 86 * s, X = x + Math.sin(0.16 + w * 0.62) * h, Y = y - Math.cos(0.16 + w * 0.5) * h; if (s > 0.4) dab(x, y, Math.hypot(X - x, Y - y), 4 * s, Math.atan2(Y - y, X - x), '#3f7a34'); const n = s > 0.5 ? 9 : 4; for (let i = 0; i < n; i++) { const e = (i / n) * TAU + b * 6, q = 15 * s; dab(X + Math.cos(e) * q, Y + Math.sin(e) * q * 0.7, 13 * s, 16 * s + 2, e + 1.3 + w * 0.3, ['#e0261c', '#f5452c', '#c4161c', '#ff6a3c', '#d91f2c'][(i + Math.floor(c * 5)) % 5]); } if (s > 0.42) { dab(X - 3 * s, Y + 1, 5 * s, 10 * s, 0.4, '#1c1420'); } }
    for (let i = 0; i < 26; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.137), x = -60 + u * 2040, y = 820 - (i * 67) % 380 + Math.sin(u * 11 + i) * 60, s = 0.7 + (i % 4) * 0.25; dab(x, y, 15 * s, 15 * s, u * 20 + i, ['#f5452c', '#e0261c', '#ff7a4c'][i % 3]); }
  };
  return <Cv draw={draw} />;
};
