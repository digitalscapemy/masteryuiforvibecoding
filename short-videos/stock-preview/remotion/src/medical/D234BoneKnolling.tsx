import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Knolling: koleksi tulang tersusun kemas atas meja mustard, setiap satu berpusing dan melompat bergilir dengan bayang keras. */
const C = {a: '#fff6e0', b: '#e4d1a4', d: '#b79a63'};
const S = {stroke: C.d, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const B: ((sh: boolean) => React.ReactNode)[] = [
  () => <path d="M-26 -96C-50 -150 -92 -128 -74 -96C-104 -72 -70 -34 -34 -56L-20 60C-60 70 -70 116 -30 116C-14 136 20 132 26 108C66 112 66 70 30 58L16 -60C50 -34 88 -74 56 -96C76 -134 20 -146 -4 -108C-10 -100 -20 -92 -26 -96Z" />,
  () => <path d="M-62 -34C-62 -96 62 -96 62 -34C64 -12 52 4 40 10L108 26L104 44L50 50L16 58L8 112H-8L-16 58L-50 50L-104 44L-108 26L-40 10C-52 4 -64 -12 -62 -34ZM0 8a24 18 0 1 0 0.1 0Z" fillRule="evenodd" />, // vertebra lumbar
  () => <path d="M0 -44C36 -96 118 -78 118 -20C118 30 60 62 34 44C20 34 10 60 0 88C-10 60 -20 34 -34 44C-60 62 -118 30 -118 -20C-118 -78 -36 -96 0 -44ZM-66 -30a24 20 0 1 0 0.1 0ZM66 -30a24 20 0 1 0 0.1 0Z" fillRule="evenodd" />, // pelvis
  () => <path d="M-100 40C-120 -40 -40 -110 40 -92C90 -82 116 -50 112 -34C80 -58 20 -60 -14 -34C-46 -10 -52 26 -58 62C-66 80 -94 70 -100 40Z" />, // rusuk
  () => <path d="M-14 -110L70 -90C92 -80 80 -56 60 -60L26 -40C34 20 14 80 -10 112C-30 100 -52 20 -60 -50C-64 -84 -40 -112 -14 -110Z" />, // skapula
  () => <g>{[-84, -28, 28, 84].map((y, i) => <path key={i} d={`M-22 ${y - 24}C-34 ${y - 30} -34 ${y - 10} -16 ${y - 8}V${y + 8}C-34 ${y + 10} -34 ${y + 30} -18 ${y + 24}H18C34 ${y + 30} 34 ${y + 10} 16 ${y + 8}V${y - 8}C34 ${y - 10} 34 ${y - 30} 22 ${y - 24}Z`} />)}</g>, // ruas
  () => <path d="M0 -104L26 -58L84 -66L60 -14L92 34L34 36L0 96L-34 36L-92 34L-60 -14L-84 -66L-26 -58ZM0 -20a20 20 0 1 0 0.1 0Z" fillRule="evenodd" />, // vertebra atas
  () => <path d="M-34 -52C-10 -76 40 -64 50 -20C58 24 24 62 -12 56C-48 48 -58 -26 -34 -52Z" />, // patela
  () => <path d="M-110 -30C-124 -58 -84 -74 -72 -46C-30 -30 30 -56 74 -30C96 -60 130 -30 108 -6C124 26 82 40 68 14C24 -8 -26 18 -68 0C-88 28 -128 4 -110 -30Z" />, // klavikel
  () => <path d="M-78 -70H78C96 -10 60 20 40 30L30 104C20 116 6 104 8 84L0 30L-8 84C-6 104 -20 116 -30 104L-40 30C-60 20 -96 -10 -78 -70Z" />, // gigi geraham
];
const G = Array.from({length: 28}, (_, i) => ({x: 200 + (i % 7) * 253, y: 160 + Math.floor(i / 7) * 253, k: (i * 3 + Math.floor(i / 7) * 4) % 10, r: [0, 90, -35, 0, 45, 180, -90, 20][(i * 5) % 8]}));

export const D234BoneKnolling: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#e9a92b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7bf45" /><stop offset="1" stopColor="#d98d17" /></linearGradient>
          <linearGradient id="bo" gradientUnits="userSpaceOnUse" x1="-100" y1="-100" x2="100" y2="100"><stop offset="0" stopColor="#fffdf3" /><stop offset="0.55" stopColor="#f7e6bf" /><stop offset="1" stopColor="#d9bf88" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M${73.5 + i * 253} 0V1080`} stroke="#c67d10" strokeWidth={2} opacity={0.35} />)}{Array.from({length: 5}, (_, i) => <path key={i} d={`M0 ${33.5 + i * 253}H1920`} stroke="#c67d10" strokeWidth={2} opacity={0.35} />)}
        {G.map((g, i) => {
          const ph = ((i % 7) + Math.floor(i / 7) * 1.4) / 12, u = (((2 * t - ph) % 1) + 1) % 1, v = Math.min(1, u / 0.42), e = v * v * (3 - 2 * v), h = Math.sin(v * Math.PI);
          const rot = g.r + e * 180 * (i % 2 ? 1 : -1) + (Math.floor(2 * t - ph + 10) % 2) * 180, s = 0.86 * (1 + h * 0.16);
          return (
            <g key={i}>
              <g transform={`translate(${g.x + 12 + h * 34} ${g.y + 14 + h * 42}) rotate(${rot}) scale(${s})`} fill="#7a4503" opacity={0.42 - h * 0.14}>{B[g.k](true)}</g>
              <g transform={`translate(${g.x - h * 4} ${g.y - h * 16}) rotate(${rot}) scale(${s})`}><g fill="url(#bo)" {...S}>{B[g.k](false)}</g></g>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
