import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pointillism kanvas: pokok maple dan pantulan dari ribuan titik sapuan, daun gugur membentuk riak. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
type D = [number, number, number, number, string, number];
const DOT: D[] = (() => { const r = mulberry32(44), o: D[] = [], pick = (c: string[]) => c[Math.floor(r() * c.length)]; for (let i = 0; i < 2600; i++) { const y = r() * 560; o.push([r() * W, y, 9 + r() * 9, 4 + r() * 3, pick(y < 200 ? ['#7fb2d0', '#95c3d8', '#a9cfdf', '#8dbbd6'] : y < 380 ? ['#b7d8e0', '#d5e4df', '#c3dcde', '#f0e3cf'] : ['#f4e0c0', '#f7d5ae', '#e9dccb', '#f3c9a8']), r()]); }
  for (let i = 0; i < 1100; i++) { const x = r() * W; o.push([x, 490 + r() * 90 - 20 * Math.sin(x / 160), 8 + r() * 7, 6, pick(['#7d9a8c', '#a67f62', '#c98d55', '#8c8f7a', '#b36a4c']), r()]); }
  const T = [[170, 330, 190, 0], [520, 400, 130, 1], [1290, 390, 140, 2], [1560, 300, 210, 0], [1830, 380, 170, 1], [-20, 420, 130, 2], [1060, 440, 80, 1]], P = [['#d8402c', '#b32a26', '#ee6a3a', '#f58f4a', '#8a1f28'], ['#f2a531', '#f8c64a', '#d97f24', '#ffe08a', '#b5601e'], ['#e0662c', '#c44a24', '#f6903c', '#f9b65a', '#933522']];
  for (const [x, y, R, k] of T) { for (let i = 0; i < 90; i++) o.push([x + (r() - 0.5) * R * 0.13, y + R * 0.3 + r() * (590 - y - R * 0.3), 7, 9, pick(['#4b342f', '#6d4a3c', '#3a2a2c']), 2]); for (let i = 0; i < R * 6.5; i++) { const a = r() * TAU, q = Math.sqrt(r()) * R * (0.86 + 0.14 * Math.sin(a * 5)), dx = Math.cos(a) * q, dy = Math.sin(a) * q * 0.9, l = (-dx - dy) / R; o.push([x + dx, y + dy, 7 + r() * 8, 5 + r() * 3, l > 0.5 ? pick(P[k].slice(2, 4)) : l > -0.3 ? pick(P[k].slice(0, 4)) : pick([P[k][1], P[k][4]]), 3 + r()]); } }
  for (let i = 0; i < 1500; i++) { const x = r() * W, y = 572 + r() * 66; o.push([x, y, 9 + r() * 8, 4, pick(y < 600 ? ['#8fb45a', '#a9c66c', '#c8cf7a', '#7d9c4e'] : ['#6c8f4a', '#87a556', '#b98a42', '#5c7c44']), r()]); } return o; })();

export const P0023AutumnPond: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#c9dbe0'}}>
      <Cv d={(c) => {
        const st = (x: number, y: number, a: number, b: number, g: number) => { c.beginPath(); c.ellipse(x, y, a, b, g, 0, TAU); c.fill(); };
        c.fillStyle = '#c7d9db'; c.fillRect(0, 0, W, 640); c.fillStyle = '#6f9097'; c.fillRect(0, 634, W, 446);
        for (const [x, y, a, b, col, k] of DOT) { c.fillStyle = col; const s = k >= 3 ? 4 * Math.sin(TAU * (t + k + x / 900)) : 0; st(x + s, y, a * 1.12, b * 1.05, k >= 3 ? k * 6 : 0.1 * Math.sin(x)); }
        c.save(); c.beginPath(); c.rect(0, 634, W, 446); c.clip(); for (let i = 0; i < DOT.length; i++) { const [x, y, a, b, col] = DOT[i], Y = 634 + (634 - y) * 0.82; if (Y > 1090) continue; const d = (Y - 634) / 446; c.globalAlpha = 0.72 - 0.2 * d; c.fillStyle = col; st(x + (3 + 12 * d) * Math.sin(TAU * (2 * t - Y / 46) + Math.sin(x / 90)), Y, a * (1 + d * 0.9), b * 0.6, 0); } c.globalAlpha = 1;
        const r = mulberry32(8); for (let i = 0; i < 420; i++) { const y = 640 + r() * 440, x = r() * W; c.fillStyle = r() > 0.5 ? '#e4f1f0' : '#3d5d6c'; c.globalAlpha = 0.16 + 0.16 * Math.sin(TAU * (2 * t + r())); st(x, y, 14 + (y - 640) * 0.06, 2.4, 0); } c.globalAlpha = 1; c.restore();
        for (let i = 0; i < 15; i++) { const p = fr(i * 0.618 + t), x0 = 120 + ((i * 397) % 1700), ly = 690 + ((i * 131) % 340), f = cl(p / 0.55), x = x0 + 70 * Math.sin(f * 9 + i) * (1 - f * 0.4), y = lp(260, ly, f), col = ['#e2452e', '#f5a33a', '#f8ce55', '#c03026'][i % 4];
          if (p > 0.55) { const k = (p - 0.55) / 0.45; c.strokeStyle = '#f4fbf6'; for (let j = 0; j < 3; j++) { const q = cl(k * 1.5 - j * 0.16); if (q > 0 && q < 1) { c.globalAlpha = (1 - q) * 0.8; c.lineWidth = 4; c.setLineDash([11, 7]); c.beginPath(); c.ellipse(x, y, 16 + q * 120, 5 + q * 32, 0, 0, TAU); c.stroke(); } } c.setLineDash([]); }
          c.globalAlpha = Math.min(1, p * 12, (1 - p) * 8); c.fillStyle = col; c.save(); c.translate(x, y); c.rotate(f < 1 ? f * 12 + i : i); c.scale(1, p > 0.55 ? 0.45 : 0.4 + 0.6 * Math.abs(Math.sin(f * 10 + i))); for (let j = 0; j < 5; j++) { const a = -Math.PI / 2 + (j - 2) * 0.85; c.beginPath(); c.ellipse(Math.cos(a) * 11, Math.sin(a) * 11, 13, 5.5, a, 0, TAU); c.fill(); } c.restore(); c.globalAlpha = 1; }
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect x={783} y={352} width={7} height={238} fill="#fffdf4" /><path d={flagD(118, 68, t, 2, 11)} transform="translate(790 354)" fill="#c6302a" />{A(34, (i) => <circle key={i} cx={802 + (i * 29) % 90} cy={368 + (i * 17) % 42 + 5 * wave(t, 2, -i * 0.05)} r={4.5} fill={i % 2 ? '#f0684a' : '#8f1f26'} opacity={0.75} />)}<ellipse cx={787} cy={591} rx={15} ry={4} fill="#3b4a30" /><circle cx={880} cy={592} r={9} fill="#fff" />
      </svg>
    </AbsoluteFill>
  );
};
