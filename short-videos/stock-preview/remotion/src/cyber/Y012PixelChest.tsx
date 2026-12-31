import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {H, mulberry32, W} from '../lib';

const G = 10, N = 100;
const r = mulberry32(9);
const BR = Array.from({length: 170}, () => [Math.floor(r() * 24) * 8, Math.floor(r() * 10) * 8, Math.floor(r() * 3)]);
const BITS = Array.from({length: 44}, () => ({x: 64 + r() * 38, dx: (r() - 0.5) * 70, p: r(), s: r() > 0.6 ? 3 : 2, c: Math.floor(r() * 4), h: 40 + r() * 34}));
const R: React.FC<{x: number; y: number; w: number; h: number; f: string; o?: number}> = ({x, y, w, h, f, o}) => <rect x={x} y={y} width={w} height={h} fill={f} opacity={o} />;

/** Peti harta data gaya pixel art: penutup terbuka, bit emas dan biru memancut keluar, kemudian tertutup. */
export const Y012PixelChest: React.FC = () => {
  const q = Math.floor((useCurrentFrame() + 5) / 6) % N, t = q / N;
  const ph = q < 14 ? 0 : q < 20 ? 1 : q < 24 ? 2 : q < 78 ? 3 : q < 82 ? 2 : q < 87 ? 1 : 0;
  const fl = q % 4, open = ph === 3;
  const lid = [[58, 0], [56, 4], [51, 9], [45, 14]][ph];
  const torch = (x: number, k: number) => { const f = (fl + k) % 4; return <g><R x={x - 9} y={26} w={24} h={30} f="#ff9d3b" o={0.1} /><R x={x - 5} y={30} w={16} h={22} f="#ff9d3b" o={0.14} /><R x={x} y={50} w={6} h={16} f="#7a4a2a" /><R x={x + 4} y={50} w={2} h={16} f="#4a2a1a" /><R x={x - 1} y={48} w={8} h={3} f="#b8a08a" /><R x={x} y={40 - (f % 2)} w={6} h={8 + (f % 2)} f="#ff7a2b" /><R x={x + 1 + (f > 1 ? 1 : 0)} y={36 - f} w={3} h={8 + f} f="#ffb43b" /><R x={x + 2} y={43} w={2} h={5} f="#fff0a0" /></g>; };
  return (
    <AbsoluteFill style={{background: '#160f2e'}}>
      <svg viewBox="0 0 192 108" width={W} height={H} shapeRendering="crispEdges">
        <R x={0} y={0} w={192} h={108} f="#1c1440" />
        {BR.map(([x, y, c], i) => <g key={i}><R x={x + ((y / 8) % 2) * 4} y={y} w={8} h={8} f={['#251b52', '#2b2060', '#211749'][c]} /><R x={x + ((y / 8) % 2) * 4} y={y + 7} w={8} h={1} f="#150e33" /><R x={x + ((y / 8) % 2) * 4 + 7} y={y} w={1} h={8} f="#150e33" /></g>)}
        {[8, 164].map((x) => <g key={x}><R x={x} y={0} w={20} h={84} f="#3a2c78" /><R x={x} y={0} w={4} h={84} f="#5442a0" /><R x={x + 16} y={0} w={4} h={84} f="#251b52" />{[14, 34, 54, 74].map((y) => <R key={y} x={x} y={y} w={20} h={1} f="#1c1440" />)}<R x={x - 3} y={80} w={26} h={6} f="#5442a0" /><R x={x - 3} y={85} w={26} h={1} f="#251b52" /></g>)}
        {torch(40, 0)}{torch(146, 2)}
        <R x={0} y={86} w={192} h={22} f="#3b2a5e" /><R x={0} y={86} w={192} h={2} f="#6a4f98" />
        {Array.from({length: 16}, (_, i) => <g key={i}><R x={i * 12 + (i % 2) * 3} y={92 + (i % 3) * 5} w={7} h={1} f="#55407e" /><R x={i * 12} y={88} w={1} h={5} f="#2a1c48" /></g>)}
        {/* sinar */}
        {open && <><path d="M62 62L38 6H132L108 62Z" fill="#ffd95a" opacity={0.16 + (fl % 2) * 0.03} /><path d="M70 62L58 14H112L100 62Z" fill="#fff0a0" opacity={0.2} /></>}
        <R x={50} y={88} w={72} h={3} f="#1a1033" o={0.6} />
        {/* penutup belakang */}
        {ph > 0 && <R x={59} y={62 - lid[1]} w={52} h={lid[1] + 4} f="#3a1c10" />}
        {ph > 0 && <R x={61} y={64 - lid[1] + 2} w={48} h={lid[1]} f={open ? '#ffcf4a' : '#5a2d16'} />}
        {/* longgok syiling data */}
        {open && Array.from({length: 13}, (_, i) => <R key={i} x={62 + i * 3.6 - ((i * 3.6) % 1)} y={60 - ((i * 5) % 4)} w={4} h={6} f={['#ffe27a', '#5fe0ff', '#ffb43b', '#ff6fb0'][i % 4]} />)}
        {/* penutup */}
        <g><R x={58} y={lid[0]} w={54} h={ph === 3 ? 6 : 12} f="#8a4a22" /><R x={58} y={lid[0]} w={54} h={2} f="#c47a3a" /><R x={60} y={lid[0] - 2} w={50} h={2} f="#a85e2c" />{[58, 82, 108].map((x) => <R key={x} x={x} y={lid[0] - 2} w={x === 82 ? 6 : 4} h={ph === 3 ? 8 : 14} f="#e0b04a" />)}</g>
        {/* badan */}
        <R x={58} y={66} w={54} h={24} f="#8a4a22" /><R x={58} y={66} w={54} h={2} f="#5a2d16" /><R x={58} y={74} w={54} h={1} f="#5a2d16" /><R x={58} y={82} w={54} h={1} f="#5a2d16" /><R x={58} y={68} w={54} h={1} f="#b56c33" />
        {[58, 108].map((x) => <g key={x}><R x={x} y={66} w={4} h={24} f="#e0b04a" /><R x={x + 3} y={66} w={1} h={24} f="#a8782a" /></g>)}<R x={58} y={88} w={54} h={2} f="#a8782a" />
        <R x={80} y={64} w={10} h={12} f="#e0b04a" /><R x={81} y={65} w={8} h={1} f="#fff0a0" /><R x={84} y={68} w={2} h={3} f="#2a1408" /><R x={83} y={70} w={4} h={2} f="#2a1408" />
        {BITS.map((b, i) => { const k = (((t - 0.22 - b.p * 0.24) % 1) + 1) % 1 / 0.3; if (k >= 1) return null; const x = Math.round(b.x + b.dx * k), y = Math.round(60 - b.h * (1 - (1 - k * 1.25) ** 2 * 1) - 0); return y < 86 && <g key={i}><R x={x} y={y} w={b.s} h={b.s} f={['#ffe27a', '#5fe0ff', '#9dff7a', '#ff6fb0'][b.c]} /><R x={x} y={y} w={1} h={1} f="#fff" /></g>; })}
        {Array.from({length: 12}, (_, i) => { const y = 100 - ((i * 23 + q * (1 + (i % 2))) % 100); return <R key={i} x={(i * 47) % 192} y={y} w={1} h={1} f="#a58bff" o={0.7} />; })}
      </svg>
    </AbsoluteFill>
  );
};
