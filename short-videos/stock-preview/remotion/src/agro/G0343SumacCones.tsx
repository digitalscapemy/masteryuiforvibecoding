import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

export const G0343SumacCones: React.FC = () => {
  const t = useT();
  const D = useMemo(() => { const r = mulberry32(48); return {d: R(2300).map(() => [r() * TAU, Math.pow(r(), 0.6), r(), r(), Math.floor(r() * 3)]), g: R(2000).map(() => [r() * W, r() * H, r()]), c: R(3).map(() => R(210).map(() => [r(), r() * 2 - 1, r()]))}; }, []);
  const CN = [[1180, 500, 1.02, -0.2, 0], [1470, 400, 1.24, 0.04, 0.36], [1740, 540, 0.95, 0.26, 0.68]];
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createLinearGradient(0, 0, W, H); b.addColorStop(0, '#efdfc3'); b.addColorStop(0.6, '#e9cfae'); b.addColorStop(1, '#dcb892'); g.fillStyle = b; g.fillRect(0, 0, W, H); for (const [x, y, k] of D.g) { g.fillStyle = k > 0.5 ? 'rgba(255,250,236,.4)' : 'rgba(176,130,88,.2)'; g.fillRect(x, y, 2 + k * 3, 2 + k * 3); } g.lineCap = 'round';
    const lf = (x: number, y: number, a: number, L: number, ph: number) => { g.save(); g.translate(x, y); g.rotate(a + wave(t, 1, ph) * 0.04); g.strokeStyle = '#8a5a4a'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(14, -L / 2, 0, -L); g.stroke(); for (let i = 0; i < 9; i++) for (const m of i === 8 ? [0] : [-1, 1]) { g.save(); g.translate(5, -L * (0.14 + i * 0.1)); g.rotate(m * 1.05); const l = 120 - Math.abs(i - 3) * 9; for (let q = 0; q < 9; q++) { g.strokeStyle = ['rgba(126,154,112,.7)', 'rgba(156,178,130,.7)', 'rgba(98,130,96,.7)'][(q + i) % 3]; g.lineWidth = 9; const o = (q - 4) * 3.4; g.beginPath(); g.moveTo(o * 0.3, -8); g.quadraticCurveTo(o * 1.5, -l * 0.5, o * 0.2, -l + Math.abs(q - 4) * 5); g.stroke(); } g.restore(); } g.restore(); };
    lf(1180, 1000, -0.75, 520, 0.1); lf(1420, 1010, -0.34, 520, 0.3); lf(1640, 1000, 0.5, 540, 0.5); lf(1800, 980, 0.9, 480, 0.8);
    CN.forEach(([x, y, s, a]) => { g.strokeStyle = '#7a4a3c'; g.lineWidth = 17 * s; g.beginPath(); g.moveTo(1480, 1110); g.quadraticCurveTo((x + 1480) / 2, y + 480 * s, x - Math.sin(a) * 200 * s, y + 210 * s); g.stroke(); });
    const puff = (front: boolean) => { for (const [an, q, k, z, w] of D.d) { if ((k > 0.5) !== front) continue; const [x, y, s, , ph] = CN[w], u = fr(t + ph + k * 0.02), o = ss(0, 0.03, u) * (1 - ss(0.35, 0.95, u)); if (o <= 0.01) continue; const e = 1 - Math.pow(1 - Math.min(1, u * 1.4), 3), R0 = (70 + 390 * q * e) * s, X = x + Math.cos(an) * R0 + Math.sin(u * 7 + z * 9) * 26 * u, Y = y + Math.sin(an) * R0 * 0.86 + u * u * 190 * (0.4 + z), sz = (4 + z * 13) * (0.7 + e * 1.4); g.fillStyle = ['rgba(184,24,52,', 'rgba(214,58,74,', 'rgba(146,14,44,', 'rgba(232,112,104,'][Math.floor(z * 4)] + (o * (0.2 + 0.34 * (1 - q * 0.5))).toFixed(3) + ')'; g.beginPath(); g.arc(X, Y, sz, 0, TAU); g.fill(); } };
    puff(false); CN.forEach(([x, y, s, a, ph], n) => { const u = fr(t + ph), rc = Math.exp(-u * 16) * Math.sin(u * 90) * 0.05; g.save(); g.translate(x, y); g.rotate(a + rc + wave(t, 1, ph) * 0.02); g.scale(s, s); const B = [...D.c[n]].sort((p, q) => q[0] - p[0]); for (const [v, h, k] of B) { const V = v, wd = 92 * Math.pow(Math.sin(Math.PI * (0.1 + V * 0.84)), 0.7) * (0.55 + V * 0.62), X = h * wd * Math.sqrt(1 - 0) , Y = -230 + V * 440, sz = 14 + k * 8, lt = Math.max(0, 0.66 - h * 0.5 - V * 0.2); g.fillStyle = 'rgba(70,4,22,.5)'; g.beginPath(); g.arc(X + 4, Y + 6, sz, 0, TAU); g.fill(); g.fillStyle = mix('#7a0f2c', k > 0.5 ? '#e0434c' : '#c92440', lt + 0.1); g.beginPath(); g.arc(X, Y, sz, 0, TAU); g.fill(); g.strokeStyle = `rgba(255,186,170,${0.5 * lt})`; g.lineWidth = 2; for (let j = 0; j < 4; j++) { const q = -2.4 + j * 0.45; g.beginPath(); g.moveTo(X + Math.cos(q) * sz * 0.4, Y + Math.sin(q) * sz * 0.4); g.lineTo(X + Math.cos(q) * sz * 0.95, Y + Math.sin(q) * sz * 0.95); g.stroke(); } } g.restore(); }); puff(true);
    for (let i = 0; i < 900; i++) { const [an, q, k, z] = D.d[i], x = 1480 + Math.cos(an) * q * 480, y = 1016 + Math.sin(an) * q * 38; g.fillStyle = ['rgba(184,24,52,.5)', 'rgba(146,14,44,.5)', 'rgba(224,90,90,.5)'][Math.floor(z * 3)]; g.beginPath(); g.arc(x, y, 2 + k * 6, 0, TAU); g.fill(); }
  };
  return <Cv draw={draw} />;
};
