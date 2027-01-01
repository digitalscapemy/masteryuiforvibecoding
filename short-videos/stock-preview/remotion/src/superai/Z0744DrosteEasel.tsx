import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** kanvas di dalam kanvas tanpa henti | zum tak terhingga */
const N = (n: number) => Array.from({length: n}, (_, i) => i);

const S0: React.FC = () => {
  const t = useT();
const SC = 0.3, FX = 1000, FY = 400, room = <g><rect width={W} height={H} fill="#f2937c" /><path d={N(17).map((i) => `M${i * 120 + 20} 0V800`).join('')} stroke="#ee8269" strokeWidth={26} /><rect y={800} width={W} height={280} fill="#1f6f78" /><rect y={786} width={W} height={22} fill="#fff3e0" />{N(11).map((i) => <path key={i} d={`M${960 + (i - 5) * 180} 808L${960 + (i - 5) * 330} 1080`} stroke="#195c64" strokeWidth={7} />)}
  <rect x={110} y={130} width={330} height={400} rx={12} fill="#fff3e0" /><rect x={134} y={154} width={282} height={352} fill="#8fd8e0" /><circle cx={330} cy={240} r={44} fill="#ffe08a" /><path d="M134 506V420Q220 360 300 410T416 390V506Z" fill="#4fa88a" /><path d="M275 154V506M134 330H416" stroke="#fff3e0" strokeWidth={14} />
  <path d="M1560 800V640H1800V800Z" fill="#8a4a3a" /><rect x={1540} y={620} width={280} height={30} rx={8} fill="#b5654a" />{N(5).map((i) => <path key={i} d={`M${1640 + i * 18} 560L${1610 + i * 30} 430`} stroke="#ffd98a" strokeWidth={11} strokeLinecap="round" />)}{N(5).map((i) => <ellipse key={i} cx={1608 + i * 30} cy={418} rx={12} ry={24} fill={['#e8313a', '#35c6ea', '#ffd21f', '#4fa88a', '#8f5bd0'][i]} transform={`rotate(${-12 + i * 6} ${1608 + i * 30} 418)`} />)}<path d="M1622 540H1728L1714 622H1636Z" fill="#35a0b0" /><g transform="translate(260 820)"><path d="M-60 0L-76 -120H76L60 0Z" fill="#ffd98a" />{N(7).map((i) => <path key={i} d="M0 0Q40 -90 6 -190Q-40 -100 0 0Z" fill={i % 2 ? '#2f8f6a' : '#55b58a'} transform={`translate(0 -116) rotate(${-66 + i * 22})`} />)}</g>
  <path d={`M${FX} ${FY - 260}L${FX - 300} 1000M${FX} ${FY - 260}L${FX + 300} 1000`} stroke="#8a4a3a" strokeWidth={30} strokeLinecap="round" /><rect x={FX - 360} y={FY + W * SC * 0.28125 + 14} width={720} height={30} rx={8} fill="#b5654a" /><rect x={FX - W * SC / 2 - 26} y={FY - H * SC / 2 - 26} width={W * SC + 52} height={H * SC + 52} rx={8} fill="#1a2a30" opacity={0.22} transform="translate(12 16)" /><rect x={FX - W * SC / 2 - 24} y={FY - H * SC / 2 - 24} width={W * SC + 48} height={H * SC + 48} rx={6} fill="#ffd98a" /><rect x={FX - W * SC / 2 - 10} y={FY - H * SC / 2 - 10} width={W * SC + 20} height={H * SC + 20} fill="#fff3e0" /></g>;
const tx = FX - W * SC / 2, ty = FY - H * SC / 2, fx = tx / (1 - SC), fy = ty / (1 - SC), q = t * 2, z = (1 / SC) ** (q - Math.floor(q));
return <g transform={`translate(${fx} ${fy}) scale(${z}) translate(${-fx} ${-fy})`}>{N(6).map((i) => { const s = SC ** i; return <g key={i} transform={`translate(${fx * (1 - s)} ${fy * (1 - s)}) scale(${s})`}>{room}</g>; })}</g>;
};

export const Z0744DrosteEasel: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
