import {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

const r0 = mulberry32(3), NS = Array.from({length: 3}, () => Array.from({length: 10}, () => [1 + Math.floor(r0() * 11), r0(), 0.3 + r0() * 0.7])), GR = Array.from({length: 2600}, () => [r0() * 1920, r0() * 1080, r0(), r0()]);
const draw = (c: any, t: number) => {
c.fillStyle = '#fcfaf3'; c.fillRect(0, 0, W, H); const CD = [[150, 130, 520, 380, [60, 120, 225], 0.02, 0], [720, 130, 470, 380, [225, 60, 130], 0.14, 1], [150, 560, 1040, 380, [245, 180, 40], 0.26, 2]] as any[];
const edge = (x: number, y: number, w: number, h: number, g: number, n: number, j: number) => { const P: number[][] = [], M = 132; for (let i = 0; i < M; i++) { const a = i / M, cs = Math.cos(TAU * a), sn = Math.sin(TAU * a), sq = 1 / Math.pow(Math.abs(cs) ** 7 + Math.abs(sn) ** 7, 1 / 7), r = lerp(Math.min(w, h) * 0.04 / Math.max(w, h) * 2, 1, g) ; let q = 0; for (const [f, p, m] of NS[n]) q += Math.sin(TAU * (a * f + p + j * 0.13)) * m / f * 1.4; const wb = 1 + (0.03 + 0.1 * (1 - g)) * q * (1 + j * 0.05); P.push([x + w / 2 + cs * lerp(1, sq, g) * r * wb * w / 2, y + h / 2 + sn * lerp(1, sq, g) * r * wb * h / 2]); } return P; };
for (const [x, y, w, h, A, d, n] of CD) { const g = hold(t, d, d + 0.34, 0.78 + n * 0.02, 0.96), al = Math.min(1, g * 5), e = 1 - (1 - g) ** 2; if (g <= 0) continue; const B2 = CD[(n + 1) % 3][4]; c.globalAlpha = al; for (let j = 0; j < 7; j++) { const P = edge(x, y, w, h, e * (1 - j * 0.012), n, j); c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = `rgba(${A},.085)`; c.fill(); if (j === 0) { c.save(); c.clip(); for (let b = 0; b < 5; b++) { const bx2 = x + w * mod(0.15 + b * 0.37) + 50 * wave(t, 1, b / 5), by = y + h * mod(0.3 + b * 0.53) + 40 * wave(t, 1, b / 5 + 0.3), R = (150 + b * 40) * e, rg = c.createRadialGradient(bx2, by, 0, bx2, by, R); const K = b % 2 ? B2 : A; rg.addColorStop(0, `rgba(${K},.34)`); rg.addColorStop(0.7, `rgba(${K},.14)`); rg.addColorStop(1, `rgba(${K},0)`); c.fillStyle = rg; c.fillRect(x - 40, y - 40, w + 80, h + 80); } c.restore(); c.strokeStyle = `rgba(${A.map((v: number) => Math.round(v * 0.72))},.5)`; c.lineWidth = 4.5; c.stroke(); } }
const q = seg(g, 0.72, 1); c.globalAlpha = q; c.fillStyle = '#fffdf6'; if (n === 0) { c.beginPath(); c.moveTo(x + 50, y + 320); c.lineTo(x + 180, y + 150); c.lineTo(x + 270, y + 250); c.lineTo(x + 350, y + 180); c.lineTo(x + 470, y + 320); c.fill(); c.beginPath(); c.arc(x + 400, y + 96, 36, 0, TAU); c.fill(); } if (n === 1) { c.beginPath(); c.arc(x + 110, y + 110, 52, 0, TAU); c.fill(); rr(c, x + 190, y + 80, 210, 22, 11); c.fill(); rr(c, x + 190, y + 120, 130, 16, 8); c.fill(); for (let i = 0; i < 4; i++) { rr(c, x + 58, y + 210 + i * 34, [350, 300, 330, 210][i], 15, 7); c.fill(); } } if (n === 2) for (let i = 0; i < 9; i++) { const bh = 60 + 190 * (0.5 + 0.5 * Math.sin(TAU * (t * 2 + i * 0.13))); rr(c, x + 80 + i * 102, y + 320 - bh, 60, bh, 16); c.fill(); } c.globalAlpha = 1; }
for (const [x, y, a, b] of GR) { c.fillStyle = a > 0.5 ? 'rgba(255,255,255,.35)' : 'rgba(110,90,60,.09)'; c.fillRect(x, y, 1.5 + b * 2.5, 1.5 + b * 1.5); }
};
const Canvas = ({t}: {t: number}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true}) as any; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

export const U0344WashPaintedUI = () => { const t = (useT() + 0.68) % 1; return <><Canvas t={t} /></>; };
