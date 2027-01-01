import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

/** gaun rangka dawai berputar dan kain beralun | putar, kembang */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const bgc = (c: CanvasRenderingContext2D, cols: string[], r?: number[]) => { const g = r ? c.createRadialGradient(r[0], r[1], 0, r[0], r[1], r[2]) : c.createLinearGradient(0, 0, 0, H); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const glc = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, al(col, a)); g.addColorStop(0.35, al(col, a * 0.42)); g.addColorStop(0.7, al(col, a * 0.1)); g.addColorStop(1, al(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const bal = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) => { if (r < 0.3) return; const g = c.createRadialGradient(x - r * 0.32, y - r * 0.38, r * 0.05, x, y, r * 1.02); g.addColorStop(0, sh(col, 0.75)); g.addColorStop(0.3, sh(col, 0.16)); g.addColorStop(0.75, sh(col, -0.22)); g.addColorStop(1, sh(col, -0.55)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
/** Kamera 3D: putar Y, condong X, perspektif. Pulang [x, y, kedalaman, skala]. y ke atas. */
type Cam = {ry?: number; rx?: number; x?: number; y?: number; s?: number; d?: number};
const V3 = (p: number[], k: Cam) => { const a = k.ry ?? 0, b = k.rx ?? 0.4, x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z0 = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1] * Math.cos(b) - z0 * Math.sin(b), z = p[1] * Math.sin(b) + z0 * Math.cos(b), d = k.d ?? 1400, f = d / Math.max(80, d - z), s = (k.s ?? 1) * f; return [(k.x ?? W / 2) + x * s, (k.y ?? H / 2) - y * s, z, s]; };
const ln = (c: CanvasRenderingContext2D, p: number[][], col: string, w = 2, z = false) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); p.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); if (z) c.closePath(); c.stroke(); };

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#2a1638', '#4a2352', '#7a3a66', '#2c1436']); glc(c, 1260, 430, 700, '#ff9fc4', 0.35); c.save(); c.translate(1260, 985); c.scale(1, 0.2); glc(c, 0, 0, 560, '#ffb0cf', 0.5); c.restore(); c.strokeStyle = al('#ffc9de', 0.35); [380, 470, 560].forEach((r) => { c.lineWidth = 3; c.beginPath(); c.ellipse(1260, 985, r, r * 0.2, 0, 0, TAU); c.stroke(); });
const k: Cam = {ry: TAU * t, rx: 0.16, x: 1260, y: 985, s: 0.97, d: 2200}, w = TAU * t, PF = [[0, 372], [0.16, 330], [0.34, 262], [0.5, 176], [0.58, 108], [0.64, 78], [0.7, 82], [0.8, 112], [0.88, 118], [0.94, 84], [1, 62]], rad = (v: number) => { for (let i = 0; i < PF.length - 1; i++) if (v <= PF[i + 1][0]) return mix(PF[i][1], PF[i + 1][1], ss(PF[i][0], PF[i + 1][0], v)); return 62; };
const f = (u: number, v: number) => { const a = u * TAU, e = (1 - ss(0, 0.62, v)) ** 1.4, r = rad(v) * (1 + e * (0.14 * Math.sin(a * 8 + 2.2 * (1 - v) - w * 2) + 0.05 * Math.sin(a * 3 + w)) + e * 0.06), y = v * 800 + e * 26 * Math.sin(a * 5 - w * 3) + (v > 0.9 ? 20 * Math.cos(a * 2) * ss(0.9, 1, v) : 0); return [Math.cos(a) * r, y, Math.sin(a) * r * (v > 0.55 ? 0.78 : mix(1, 0.78, ss(0.3, 0.55, v)))]; };
const NU = 72, NV = 44, G = N(NV + 1).map((j) => N(NU).map((i) => V3(f(i / NU, j / NV), k))), sg: any[] = []; for (let j = 0; j <= NV; j++) for (let i = 0; i < NU; i++) { const a = G[j][i], b = G[j][(i + 1) % NU]; if (j % 1 === 0) sg.push([(a[2] + b[2]) / 2, a, b, j / NV, j % 4 === 0]); if (j < NV && i % 2 === 0) sg.push([(a[2] + G[j + 1][i][2]) / 2, a, G[j + 1][i], j / NV, i % 6 === 0]); } sg.sort((a, b) => a[0] - b[0]);
const st = V3([0, 830, 0], k); ln(c, [[1260, 990], [1260, st[1] + 20]], al('#ffd9e8', 0.4), 8); for (const [z, a, b, v, m] of sg) { const d = ss(-380, 380, z), pu = pulse(mod(v - t * 2), 0.5, 0.05); ln(c, [a, b], al(cm(cm('#b06bff', '#ff8fb8', v), '#fff3e0', pu * 0.9), 0.1 + 0.6 * d * d + pu * 0.3), (m ? 2.8 : 1.3) * (0.7 + 0.5 * d)); }
bal(c, 1260, st[1] - 6, 26, '#ffd9e8'); ln(c, [[1260, 990], [1180, 1030]], '#ffd9e8', 9); ln(c, [[1260, 990], [1340, 1030]], '#ffd9e8', 9); N(36).forEach((i) => { const u = mod(t * 2 + i / 36), a = i * 2.4 + t * TAU, r = 330 + (i % 5) * 46, p = [1260 + Math.cos(a) * r, 960 - u * 620 + Math.sin(a) * r * 0.16]; glc(c, p[0], p[1], 15, '#ffe3ef', 0.8 * Math.sin(Math.PI * u)); });
};

export const Z0748WireGown: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
