import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** 2028 letupan pop art: sinar berdenyut, titik membesar. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const L = yr(0, -190, 220, 380, 96, 3).flat();
const cloud = (n: number, r: number, q: number) => 'M' + rep(n * 2 + 1, (i) => { const a = (i * Math.PI) / n, k = i % 2 ? r : r * q; return `${(Math.cos(a) * k * 1.72).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';

export const N0913HalftoneBurst: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#ffd51f'}}>
      <Cv d={(c) => {
c.fillStyle = '#ffd51f'; c.fillRect(0, 0, W, H); c.translate(960, 540);
for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU + (t * TAU) / 12; c.fillStyle = i % 2 ? '#ff3d3d' : '#ffd51f'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 1300, Math.sin(a) * 1300); c.lineTo(Math.cos(a + TAU / 24) * 1300, Math.sin(a + TAU / 24) * 1300); c.fill(); }
for (let j = -24; j <= 24; j++) for (let i = -42; i <= 42; i++) { const x = i * 24 + (j % 2) * 12, y = j * 24, d = Math.hypot(x / 1.5, y), r = cl((d - 330) / 42, 0, 11.5) * (0.85 + 0.15 * Math.sin(TAU * (t * 2 - d / 300))); if (r < 0.4) continue; c.fillStyle = 'rgba(20,20,60,.9)'; c.beginPath(); c.arc(x, y, r, 0, TAU); if (d > 360) c.fill(); }
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<g transform={`translate(960 540) scale(${1 + 0.035 * wave(t, 4)})`}><path d={cloud(15, 430, 0.76)} fill="#141432" transform="translate(16 20)" /><path d={cloud(15, 430, 0.76)} fill="#ffffff" stroke="#141432" strokeWidth={12} strokeLinejoin="round" /><path d={cloud(15, 372, 0.8)} fill="#27c6ff" stroke="#141432" strokeWidth={8} strokeLinejoin="round" />
<g fill="none" strokeLinejoin="round" strokeLinecap="round" transform={`rotate(${-4 + 1.5 * wave(t, 2, 0.1)}) scale(0.86)`}>{rep(12, (i) => <path key={i} d={dp(L)} stroke="#141432" strokeWidth={100} transform={`translate(${i * 2.4} ${i * 2.8})`} />)}<path d={dp(L)} stroke="#ff2e63" strokeWidth={80} /><path d={dp(L)} stroke="#ffffff" strokeWidth={12} transform="translate(-16 -18)" strokeDasharray="120 60 30 900" /></g></g>
{[[200, 200, 1], [1730, 250, 0.8], [1700, 880, 1.1], [230, 870, 0.8]].map(([x, y, s], i) => <path key={i} d="M0 -80L20 -24L78 -20L32 16L48 72L0 40L-48 72L-32 16L-78 -20L-20 -24Z" transform={`translate(${x} ${y}) rotate(${12 * wave(t, 2, i * 0.25)}) scale(${s * (1 + 0.14 * wave(t, 4, i * 0.25))})`} fill="#ffffff" stroke="#141432" strokeWidth={9} strokeLinejoin="round" />)}
      </svg>
    </AbsoluteFill>
  );
};
