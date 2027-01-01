import {useLayoutEffect, useRef} from 'react';
import {H, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const ramp = (c: string[], k: number) => { const u = cl(k) * (c.length - 1), i = Math.min(c.length - 2, Math.floor(u)); return mix(c[i], c[i + 1], u - i); };

const HX: number[][] = []; for (let r = -9; r <= 9; r++) for (let q = -14; q <= 14; q++) { const x = (q + (mod(r, 2)) / 2) * 138, y = r * 119.5; HX.push([x, y, Math.hypot(x, y), Math.atan2(y, x) / TAU]); }
const draw = (c: any, t: number) => {
const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#140b2a'); g.addColorStop(1, '#0a0716'); c.fillStyle = g; c.fillRect(0, 0, W, H); const hex = (x: number, y: number, r: number) => { c.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; c.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } c.closePath(); };
for (const [dx, dy, d, a] of HX) { const x = 960 + dx, y = 540 + dy, ph = mod(a + d / 620 - t * 3), k = Math.exp(-(((ph - 0.12) / 0.13) ** 2)) + 0.5 * Math.exp(-(((mod(ph + 0.5) - 0.12) / 0.1) ** 2)), K = Math.min(1, k), col = ramp(['#7a3cff', '#d64bd0', '#ff7a4a', '#ffc247'], cl(1 - d / 1050 + 0.12 * wave(t, 1, a))), A = hx(col), r = 70 * (0.94 - 0.1 * K);
c.fillStyle = 'rgba(0,0,0,.45)'; hex(x + 4, y + 12, r); c.fill(); const lg = c.createLinearGradient(x, y - r, x, y + r); const b0 = [36, 26, 66], mixc = (q: number, s: number) => `rgb(${b0.map((v, i) => Math.round(Math.min(255, lerp(v * s, A[i] * s + 20 * q, q)))).join(',')})`; lg.addColorStop(0, mixc(K, 1.15)); lg.addColorStop(1, mixc(K, 0.62)); c.fillStyle = lg; hex(x, y - 6 * K, r); c.fill(); c.lineWidth = 2.5; c.strokeStyle = `rgba(${A.join(',')},${0.16 + 0.8 * K})`; c.stroke();
if (K > 0.05) { c.fillStyle = `rgba(255,255,255,${0.75 * K})`; hex(x, y - 6 * K, r * 0.2 * K + 2); c.fill(); c.strokeStyle = `rgba(255,255,255,${0.35 * K})`; c.lineWidth = 3; hex(x, y - 6 * K, r * 0.62); c.stroke(); } }
const v = c.createRadialGradient(960, 540, 380, 960, 540, 1120); v.addColorStop(0, 'rgba(6,3,16,0)'); v.addColorStop(1, 'rgba(6,3,16,.8)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0278HexCellLoader = () => { const t = useT(); return <><Canvas t={t} /></>; };
