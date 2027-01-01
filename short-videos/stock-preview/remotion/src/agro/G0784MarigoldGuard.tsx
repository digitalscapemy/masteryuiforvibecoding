import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Corak tekstil: grid sengkang marigold (kelopak berlapis bernafas) dan tomato; gelang aroma mengembang. */
export const G0784MarigoldGuard: React.FC = () => {
  const t = useT();
  const SX = 320, SY = 270, K = '#1f4a2c';
  const Ma = (x: number, y: number, k: number) => { const b = 1 + 0.06 * wave(t, 2, k); return <g key={`m${x}-${y}`} transform={`translate(${x} ${y})`}>{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <g key={a} transform={`rotate(${a + 22})`}><path d="M0 -70L-12 -112L0 -150L12 -112Z" fill="#3f8a3c" stroke={K} strokeWidth={5} strokeLinejoin="round" /></g>)}<g transform={`scale(${b}) rotate(${7 * wave(t, 1, k)})`}>{[[92, 16, '#f2701a'], [72, 14, '#ff8f1f'], [52, 12, '#ffb02c'], [32, 9, '#ffcf4a']].map(([q, n, c], j) => <g key={j}>{R(+n, (i) => <path key={i} d={`M0 0C${-(+q) * 0.34} ${-(+q) * 0.6} ${-(+q) * 0.3} ${-(+q)} ${-(+q) * 0.1} ${-(+q) * 0.96}Q0 ${-(+q) * 1.1} ${+q * 0.1} ${-(+q) * 0.96}C${+q * 0.3} ${-(+q)} ${+q * 0.34} ${-(+q) * 0.6} 0 0Z`} fill={c as string} stroke="#a83c0c" strokeWidth={3} transform={`rotate(${(i * 360) / +n + j * 11})`} />)}</g>)}<circle r={13} fill="#a83c0c" /><circle r={6} fill="#ffcf4a" /></g></g>; };
  const To = (x: number, y: number, k: number) => <g key={`t${x}-${y}`} transform={`translate(${x} ${y}) rotate(${5 * wave(t, 1, k)})`}>{[35, 125, 215, 305].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 -50C-30 -70 -54 -64 -50 -90C-40 -104 -24 -96 -20 -110C-16 -134 16 -134 20 -110C24 -96 40 -104 50 -90C54 -64 30 -70 0 -50Z" fill="#5fae48" stroke={K} strokeWidth={5} strokeLinejoin="round" /><path d="M0 -54V-120M0 -80l-26 -10M0 -80l26 -10" stroke="#c9f09a" strokeWidth={4} strokeLinecap="round" /></g>)}<circle r={64} fill="#e0301f" stroke={K} strokeWidth={6} /><path d="M-40 -22Q-28 -46 0 -50" stroke="#ff9a8a" strokeWidth={10} fill="none" strokeLinecap="round" />{R(5, (i) => <path key={i} d="M0 0C-12 -14 -10 -34 0 -46C10 -34 12 -14 0 0Z" fill="#3f8a3c" stroke={K} strokeWidth={4} transform={`rotate(${i * 72 + 12})`} />)}<circle r={8} fill="#c9f09a" stroke={K} strokeWidth={3} /></g>;
  const N1: [number, number, boolean, number][] = []; R(6, (j) => R(8, (i) => { N1.push([i * SX - 80, j * SY - 120, (i + j) % 2 === 0, ((i * 3 + j * 2) % 8) / 8]); }));
  return (
    <Sv bg="#f7e6b8">
      <rect width={W} height={H} fill="#f7e6b8" />{R(30, (i) => R(17, (j) => <path key={`${i}-${j}`} d={`M${i * 66 + (j % 2) * 33} ${j * 66 - 9}l9 9l-9 9l-9 -9z`} fill={(i + j) % 3 ? '#e8c67a' : '#8fbf5a'} />))}
      {N1.filter((n) => n[2]).map(([x, y, , k]) => <g key={`r${x}-${y}`}>{[0, 1, 2].map((i) => { const u = fr(t * 2 + i / 3 + k); return <circle key={i} cx={x} cy={y} r={120 + 130 * u} fill="none" stroke={i % 2 ? '#f2701a' : '#ffb02c'} strokeWidth={13 * (1 - u) + 3} strokeDasharray="2 21" strokeLinecap="round" opacity={hp(u)} />; })}</g>)}
      {N1.map(([x, y, m, k]) => m ? Ma(x, y, k) : To(x, y, k))}
    </Sv>
  );
};
