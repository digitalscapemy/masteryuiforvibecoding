import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** satu garis lingkaran menebal membentuk kucing | garis berputar, ekor */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

const draw0 = (c: CanvasRenderingContext2D, t: number) => {
c.fillStyle = '#f7efdf'; c.fillRect(0, 0, W, H); const CX = 960, CY = 540, tl = 0.5 + 0.5 * wave(t, 2), bl = pulse(mod(t * 2), 0.6, 0.025), ear = 6 * wave(t, 3);
const E = (x: number, y: number, a: number, b: number, cx: number, cy: number) => 1 - Math.hypot((x - cx) / a, (y - cy) / b), tri = (x: number, y: number, ax: number, ay: number, bx: number, by: number, dx: number, dy: number) => { const s = (p: number, q: number, u: number, v: number) => ((u - p) * (y - q) - (v - q) * (x - p)) / Math.hypot(u - p, v - q); return Math.min(s(ax, ay, bx, by), s(bx, by, dx, dy), s(dx, dy, ax, ay)) / 30; };
const tail = N(13).map((i) => { const u = i / 12; return [CX + 170 + 190 * Math.sin(u * 2.6) + 40 * (tl - 0.5) * u, CY + 360 - 330 * u + 50 * (tl - 0.5) * u * u]; });
const lum = (x: number, y: number) => { let m = Math.max(E(x, y, 158, 132, CX, CY - 150), E(x, y, 190, 290, CX, CY + 190), tri(x, y, CX - 150, CY - 190, CX - 128 - ear, CY - 350, CX - 30, CY - 262), tri(x, y, CX + 30, CY - 262, CX + 128 + ear, CY - 350, CX + 150, CY - 190)) * 6; for (const p of tail) m = Math.max(m, (34 - Math.hypot(x - p[0], y - p[1])) / 10); let v = Math.min(1, Math.max(0, m)); if (v > 0) { v *= 0.82 + 0.18 * Math.sin(x / 26 + y / 19); for (const s of [-1, 1]) { const e = Math.hypot((x - CX - s * 62) / 34, (y - CY + 158) / (30 * (1 - bl * 0.95) + 1)); if (e < 1) v = Math.hypot((x - CX - s * 62) / 11, (y - CY + 158) / 24) < 1 ? 1 : 0.05; } if (Math.hypot((x - CX) / 17, (y - CY + 104) / 11) < 1) v = 0.1; if (E(x, y, 78, 150, CX, CY + 150) > 0) v *= 0.42; } return v; };
const pit = 11.5, rot = -TAU * t, NT = 52; c.fillStyle = '#1d2f63'; let L: number[][] = [], Q: number[][] = [];
for (let a = 3; a < NT * TAU; ) { const r = (pit * a) / TAU, x = CX + Math.cos(a + rot) * r, y = CY + Math.sin(a + rot) * r, v = lum(x, y), h = 0.8 + v * 4.6, nx = Math.cos(a + rot), ny = Math.sin(a + rot); L.push([x + nx * h, y + ny * h]); Q.push([x - nx * h, y - ny * h]); a += Math.min(0.2, 5 / Math.max(8, r)); if (L.length > 300) { c.beginPath(); L.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); Q.reverse().forEach((p) => c.lineTo(p[0], p[1])); c.fill(); Q.reverse(); L = [L[L.length - 1]]; Q = [Q[Q.length - 1]]; } }
};

export const Z0713SpiralLineCat: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
