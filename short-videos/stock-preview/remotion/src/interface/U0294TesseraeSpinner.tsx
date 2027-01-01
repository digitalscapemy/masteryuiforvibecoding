import {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];

const r0 = mulberry32(77), TI: any[] = []; for (let y = 0; y < 48; y++) for (let x = 0; x < 84; x++) { const px = x * 23.4 + 6 + (r0() - 0.5) * 3, py = y * 23.4 + 4 + (r0() - 0.5) * 3, d = Math.hypot(px - 960, py - 540); if (d > 228 && d < 452) { r0(); continue; } TI.push([px, py, d < 228 ? 1 : 0, r0(), (r0() - 0.5) * 0.16, d]); }
const RI: any[] = []; for (let k = 0; k < 9; k++) { const r = 240 + k * 24.5, n = Math.round(TAU * r / 25); for (let i = 0; i < n; i++) RI.push([r, i / n + (k % 2) * 0.5 / n, k, r0(), (r0() - 0.5) * 0.12, TAU * r / n]); }
const draw = (c: any, t: number) => {
c.fillStyle = '#1b2f33'; c.fillRect(0, 0, W, H); const tile = (x: number, y: number, a: number, w: number, h: number, A: number[], l: number) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = `rgb(${A.map((v) => Math.round(cl(v * l, 0, 255))).join(',')})`; c.fillRect(-w / 2, -h / 2, w, h); c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(-w / 2, -h / 2, w, 2.4); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(-w / 2, h / 2 - 2.4, w, 2.4); c.restore(); };
const B0 = ['#e9e1cc', '#ddd2b8', '#f2ecdb', '#d2c6a9'].map(hx), B1 = ['#1f5f66', '#2a7178', '#174e56', '#35858a'].map(hx), G = ['#8c6a22', '#a88230', '#73561a'].map(hx), G2 = hx('#ffe08a'), Tq = ['#137a7d', '#1b9a98', '#0f5f66'].map(hx), T2 = hx('#9df5e6');
for (const [x, y, k, r, a, d] of TI) tile(x, y, a, 21, 21, (k ? B1 : B0)[Math.floor(r * 4)], (0.94 + r * 0.1) * (k ? 1 : 0.86 + 0.16 * Math.exp(-(((d - 480) / 240) ** 2))) + 0.05 * wave(t, 1, r + x / 1900));
for (const [r, a, k, q, j, w] of RI) { const ph = mod(t * 3 - a), L = Math.exp(-ph * 4.2) * (1 - Math.exp(-(1 - ph) * 0 - ph * 90)) + 0.12 * (0.5 + 0.5 * Math.sin(TAU * (t * 2 + q))), p = pol(960, 540, r, a), edge = k === 0 || k === 8, wavy = Math.abs(k - 4 - 2.4 * Math.sin(TAU * a * 12)) < 1.1, A = edge ? [20, 40, 46] : wavy ? G[Math.floor(q * 3)] : Tq[Math.floor(q * 3)], Z = wavy ? G2 : T2, m = A.map((v, i) => lerp(v, Z[i], edge ? L * 0.25 : L)); tile(p[0], p[1], TAU * a + Math.PI / 2 + j, w - 2.4, 22, m, 0.95 + q * 0.1); }
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0294TesseraeSpinner = () => { const t = useT(); return <><Canvas t={t} /></>; };
