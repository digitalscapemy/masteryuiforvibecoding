import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** bola boling dipandu penghadang empuk ke pin | bola lantun, pin jatuh */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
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

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#fff1c9', '#ffdf96', '#ffc96a']); glc(c, 700, 180, 760, '#ffffff', 0.7); const k: Cam = {ry: 0.5, rx: 0.5, x: 760, y: 610, s: 1, d: 1900}, q = (p: number[][], col: string) => { const P = p.map((v) => V3(v, k)); c.fillStyle = col; c.beginPath(); P.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))); c.closePath(); c.fill(); };
q([[-340, -40, -1200], [340, -40, -1200], [340, -40, 820], [-340, -40, 820]], '#e8913f'); N(11).forEach((i) => q([[-210 + i * 38.2, 0, -1100], [-210 + (i + 1) * 38.2 + 1, 0, -1100], [-210 + (i + 1) * 38.2 + 1, 0, 800], [-210 + i * 38.2, 0, 800]], i % 2 ? '#f7d9a6' : '#f0c98c')); N(7).forEach((i) => { const x = (i - 3) * 50, z = 260 + Math.abs(i - 3) * 46; q([[x - 11, 1, z + 40], [x, 1, z - 20], [x + 11, 1, z + 40]], '#e8604c'); });
const u = mod(t * 1), go = Math.min(1, u / 0.6), z = mix(760, -860, go ** 0.95), bx = 128 * Math.sin(go * Math.PI * 3.5) * 1, hit = ss(0.56, 0.6, u), al1 = 1 - ss(0.66, 0.72, u), ap = ss(0.0, 0.03, u), wob = (s: number, zz: number) => 20 * Math.exp(-(((zz - z) / 130) ** 2)) * Math.max(0, s * bx / 128 - 0.55) * 2.2 * al1;
const items: [number, () => void][] = []; for (const s of [-1, 1]) for (let i = 0; i < 27; i++) { const zz = 790 - i * 70, x = s * (252 + wob(s, zz)); items.push([V3([x, 36, zz], k)[2], () => { const p = V3([x, 34, zz], k); bal(c, p[0], p[1], 50 * p[3], i % 4 < 2 ? '#4f93e8' : '#ffffff'); }]); }
const pin = (x: number, zz: number, i: number) => { const d = hit * (1 - ss(0.86, 0.97, u)), a = d * (1.35 + 0.3 * Math.sin(i * 3)) * (i % 2 ? 1 : -1), fly = d > 0 && u < 0.86 ? Math.sin(Math.min(1, (u - 0.56) / 0.2) * Math.PI) * (50 + (i * 37) % 70) : 0, rs = u > 0.86 ? (1 - ss(0.86, 0.97, u)) * 420 : 0; items.push([V3([x, 40, zz], k)[2] + 1, () => { [[0, 24, 26], [0, 50, 31], [0, 78, 27], [0, 102, 18], [0, 122, 15], [0, 144, 20]].forEach(([, h, r], j) => { const X = x + Math.sin(a) * h + d * (i % 3 - 1) * 60, Y = Math.cos(a) * h + fly + rs + (u > 0.72 && u < 0.86 ? 0 : 0), p = V3([X, Math.max(r as number * 0.9, Y), zz - d * 60], k); bal(c, p[0], p[1], (r as number) * p[3], j === 3 || j === 4 ? '#f0503f' : '#fffaf2'); }); }]); }; let n = 0; for (let r = 3; r >= 0; r--) for (let j = 0; j <= r; j++) pin((j - r / 2) * 88, -860 - r * 74, n++);
items.push([V3([bx, 50, z], k)[2] + 30, () => { const p = V3([bx, 62, z], k), s = V3([bx, 0, z], k); c.globalAlpha = al1 * ap; c.save(); c.translate(s[0], s[1]); c.scale(1, 0.45); glc(c, 0, 0, 92 * p[3], '#5a2a08', 0.7); c.restore(); bal(c, p[0], p[1], 64 * p[3], '#7a4fd8'); N(3).forEach((i) => { const a = go * 30 + i * 0.6, v = [Math.sin(i * 2.1) * 0.35, Math.cos(a), Math.sin(a)]; if (v[2] > 0 || v[1] > 0.3) { c.fillStyle = '#2f1a66'; c.beginPath(); c.arc(p[0] + v[0] * 60 * p[3], p[1] - v[1] * 48 * p[3], 8 * p[3], 0, TAU); c.fill(); } }); c.globalAlpha = 1; }]);
items.sort((a, b) => a[0] - b[0]).forEach((i) => i[1]()); const P0 = V3([0, 110, -950], k); N(18).forEach((i) => { const v = (u - 0.57) / 0.26; if (v < 0 || v > 1) return; const a = i * 2.4, r = v * (150 + (i * 53) % 130); c.save(); c.translate(P0[0] + Math.cos(a) * r, P0[1] + Math.sin(a) * r * 0.8 + 120 * v * v); c.rotate(a + v * 7); c.fillStyle = ['#ff6b57', '#4f93e8', '#58c98a', '#ffffff'][i % 4]; c.globalAlpha = 1 - v; c.beginPath(); N(10).forEach((j) => { const b = (j / 10) * TAU, rr = j % 2 ? 9 : 21; c.lineTo(Math.cos(b) * rr, Math.sin(b) * rr); }); c.fill(); c.restore(); }); c.globalAlpha = 1;
};

export const Z0753BumperLane: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
