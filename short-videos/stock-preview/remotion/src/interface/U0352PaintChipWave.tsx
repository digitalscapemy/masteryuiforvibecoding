import {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const ramp = (c: string[], k: number) => { const u = cl(k) * (c.length - 1), i = Math.min(c.length - 2, Math.floor(u)); return mix(c[i], c[i + 1], u - i); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

const draw = (c: any, t: number) => {
c.fillStyle = '#efeae2'; c.fillRect(0, 0, W, H); const CW = 132, CH = 176, SP = ['#e8433f', '#f27a2c', '#f6b52b', '#e9d83c', '#7cc04b', '#2fa88a', '#2f8fd8', '#4a5fd0', '#8a4cc4', '#d8458f'];
for (let y = -1; y < 8; y++) for (let x = -1; x < 16; x++) { const cx = x * CW + (y % 2 ? 40 : 0) + 20, cy = y * CH * 0.86 + 20, w = Math.max(0, Math.sin(TAU * (t * 2 - x * 0.055 - y * 0.06))) ** 2, a = w * 0.85, L = w * 60, col = ramp(SP, cl((x + 1) / 16 + (y - 3) * 0.02)), shd = (y / 7 - 0.45) * -0.62;
c.fillStyle = `rgba(50,35,20,${0.2 - w * 0.08})`; c.beginPath(); rr(c, cx + 4 + L * 0.5, cy + 7 + L * 0.9, CW - 12, CH - 14, 10); c.fill(); const top = [cx + L * -0.05, cy - L * 0.15], wd = CW - 12, ht = (CH - 14), sk = a * 26, hh = ht * Math.cos(a), P = [[top[0], top[1]], [top[0] + wd, top[1]], [top[0] + wd + sk * 0.5, top[1] + hh - L * 0.25], [top[0] - sk * 0.5, top[1] + hh - L * 0.25]], mid = 0.72, M = (k: number, s: number) => [lerp(P[s ? 1 : 0][0], P[s ? 2 : 3][0], k), lerp(P[s ? 1 : 0][1], P[s ? 2 : 3][1], k)];
const q = (p: number[][], f: string) => { c.fillStyle = f; c.beginPath(); p.forEach((v, i) => i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1])); c.closePath(); c.fill(); }; q(P, '#fffdf8'); const C0 = sh(col, cl(shd, -0.45, 0.5)), g = c.createLinearGradient(0, top[1], 0, top[1] + hh); g.addColorStop(0, sh(C0, 0.06 + w * 0.2)); g.addColorStop(1, sh(C0, -0.05 - w * 0.1)); c.fillStyle = g; c.beginPath(); [M(0, 0), M(0, 1), M(mid, 1), M(mid, 0)].forEach((v, i) => i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1])); c.fill(); const t1 = M(0.81, 0), t2 = M(0.89, 0); c.fillStyle = '#8f867a'; c.fillRect(t1[0] + 12, t1[1], 56, 7); c.fillStyle = '#cfc7ba'; c.fillRect(t2[0] + 12, t2[1], 36, 5); c.strokeStyle = 'rgba(80,60,40,.14)'; c.lineWidth = 1.5; c.beginPath(); P.forEach((v, i) => i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1])); c.closePath(); c.stroke(); }
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0352PaintChipWave = () => { const t = useT(); return <><Canvas t={t} /></>; };
