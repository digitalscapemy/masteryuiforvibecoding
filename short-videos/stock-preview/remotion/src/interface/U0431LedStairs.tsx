// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** tangga dengan skrin pada setiap anak | air terjun titik mengalir turun tangga | lobi gelap | depan | matriks titik | biru, hitam | atas */
export const U0431LedStairs: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#04060f'); g.addColorStop(0.45, '#071027'); g.addColorStop(1, '#03040a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const N = 9, drops = A(100, (i) => { const r = mulberry32(i + 2); return [r(), r(), 2 + Math.floor(r() * 3), r()]; });
    for (let s = 0; s < N; s++) {
      const k = s / N, y = 330 + 620 * Math.pow(k, 1.25), y2 = 330 + 620 * Math.pow((s + 1) / N, 1.25), hw = 400 + 470 * Math.pow(k, 1.1), hw2 = 400 + 470 * Math.pow((s + 1) / N, 1.1), rh = (y2 - y) * 0.68;
      c.fillStyle = '#0a1228'; c.fillRect(960 - hw, y, hw * 2, rh);
      const nx = 84, ny = 7, px = hw * 2 / nx, py = rh / ny;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const u = i / nx, v = (s + j / ny) / N; let b = 0.2 + 0.18 * Math.sin(TAU * (u * 3 + t)) * Math.sin(TAU * (v * 2 - t));
        for (const [dx, dp, sp, a] of drops) { const d = Math.abs(u - dx - 0.006 * Math.sin(v * 30 + a * 9)); if (d < 0.016) { const q = fr(t * sp + dp - v); b += Math.exp(-q * 5) * (1 - d / 0.016); } }
        b = Math.min(1, b); c.fillStyle = `rgb(${Math.round(20 + 200 * b * b)},${Math.round(60 + 180 * b)},${Math.round(130 + 125 * b)})`; c.globalAlpha = 0.15 + 0.85 * b; c.beginPath(); c.arc(960 - hw + (i + 0.5) * px, y + (j + 0.5) * py, Math.min(px, py) * (0.28 + 0.24 * b), 0, TAU); c.fill();
      }
      c.globalAlpha = 1; c.beginPath(); c.moveTo(960 - hw, y + rh); c.lineTo(960 + hw, y + rh); c.lineTo(960 + hw2, y2); c.lineTo(960 - hw2, y2); c.closePath(); const q = c.createLinearGradient(0, y + rh, 0, y2); q.addColorStop(0, '#2b5fb8'); q.addColorStop(1, '#0c1a38'); c.fillStyle = q; c.fill(); c.fillStyle = '#6db4ff'; c.globalAlpha = 0.6; c.fillRect(960 - hw2, y2 - 3, hw2 * 2, 3); c.globalAlpha = 1;
    }
  });
  return (
    <AbsoluteFill style={{background: '#04060f'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="wl" h c="#0b1430,#050914" /><LG id="wr" h c="#050914,#0b1430" /><LG id="fl" c="#1c4f9f88,#04060f00" /></defs>
        <path d="M0 0H560V330L90 950V1080H0Z" fill="url(#wr)" /><path d="M1920 0H1360V330L1830 950V1080H1920Z" fill="url(#wl)" /><path d="M560 200L60 860M1360 200L1860 860" stroke="#8fb9ff" strokeWidth={9} opacity={0.7} />{A(8, (i) => <path key={i} d={`M${552 - i * 66} ${212 + i * 87}V${340 + i * 88}M${1368 + i * 66} ${212 + i * 87}V${340 + i * 88}`} stroke="#5f86cc" strokeWidth={4} opacity={0.5} />)}
        <rect x={560} y={120} width={800} height={210} fill="#081128" /><rect x={560} y={322} width={800} height={8} fill="#6db4ff" opacity={0.7} /><rect y={950} width={W} height={130} fill="url(#fl)" />
      </svg>
    </AbsoluteFill>
  );
};
