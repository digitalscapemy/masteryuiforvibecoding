// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

const PAL = (v) => { const S = [[18, 6, 43], [78, 18, 120], [176, 38, 122], [240, 96, 52], [255, 184, 54], [255, 250, 210]], x = Math.min(0.999, Math.max(0, v)) * 5, i = Math.floor(x), f = x - i; return S[i].map((a, k) => Math.round(a + (S[i + 1][k] - a) * f)); };

/** rak dilihat kamera haba | gumpalan panas bergerak naik | bilik | depan | peta haba canvas | ungu, kuning | kanan */
export const U0537ThermalRack: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const cw = 10, nx = 192, ny = 108, im = c.createImageData(nx, ny), HS = A(9, (i) => { const r = mulberry32(i + 4); return [22 + Math.floor(i % 3) * 32 + r() * 14 + 2, 30 + r() * 60, 5 + r() * 9, r(), 0.45 + r() * 0.4]; });
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { let v = 0.1 + 0.05 * Math.sin(x * 0.05 + TAU * t) + 0.05 * (1 - y / ny); const rk = [18, 50, 82].findIndex((a) => x >= a && x < a + 28 && y > 16 && y < 98); if (rk >= 0) { const lx = x - [18, 50, 82][rk], ly = (y - 17) % 9; v = ly === 8 || lx < 1 || lx > 26 ? 0.2 : 0.36 + 0.06 * Math.sin(TAU * (t * 2 + Math.floor((y - 17) / 9) * 0.31 + rk * 0.4)); } for (const [hx4, hy, r, p, a] of HS) { const k = a * (0.55 + 0.45 * Math.sin(TAU * (t + p))), d = (x - hx4) ** 2 + ((y - hy) * 1.25) ** 2; v += k * Math.exp(-d / (r * r)) * (rk >= 0 ? 1 : 0.4); } if (y < 30 + 0) { for (const a of [32, 64, 96]) { const dx = x - a - 4 * Math.sin(y * 0.18 + TAU * t * 2 + a); v += 0.28 * Math.exp(-dx * dx / 60) * Math.max(0, y / 18 * (y < 18 ? 1 : 0)) * (0.7 + 0.3 * Math.sin(y * 0.5 + TAU * t * 4)); } } if (y >= 98) v = 0.14 + 0.22 * Math.max(0, 1 - (y - 98) / 9) * (x > 16 && x < 112 ? 1 : 0.1); const P = PAL(v), o = (y * nx + x) * 4; im.data[o] = P[0]; im.data[o + 1] = P[1]; im.data[o + 2] = P[2]; im.data[o + 3] = 255; }
    const oc = document.createElement('canvas'); oc.width = nx; oc.height = ny; oc.getContext('2d')!.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(oc, 0, 0, W, H);
  });
  return (
    <AbsoluteFill style={{background: '#12062b'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sc" c="#fffad2,#ffb836,#f06034,#b0267a,#4e1278,#12062b" /></defs>
        {A(54, (i) => <path key={i} d={`M0 ${i * 20}H1920`} stroke="#000" strokeWidth={2} opacity={0.12} />)}<g fill="none" stroke="#fff" strokeWidth={5} opacity={0.85}><path d="M60 130V60H130M60 950V1020H130M1860 130V60H1790M1860 950V1020H1790" /></g>
        <g transform={`translate(${640 + 260 * wave(t, 1)} ${540 + 190 * wave(t, 2, 0.1)})`} stroke="#fff" strokeWidth={5} fill="none"><circle r={30} /><path d="M-60 0H-16M60 0H16M0 -60V-16M0 60V16" /></g>
        <rect x={1700} y={300} width={44} height={480} rx={10} fill="url(#sc)" stroke="#fff" strokeWidth={4} /><path d={`M1690 ${540 - 190 * wave(t, 1, 0.1)}l-30 -16v32Z`} fill="#fff" />{A(7, (i) => <rect key={i} x={1756} y={298 + i * 79} width={i % 3 ? 18 : 34} height={5} fill="#fff" />)}
      </svg>
    </AbsoluteFill>
  );
};
