import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {rnd, arr, F, Shuttle, Racket, Svg} from './bm';

const IT = (() => { const q = rnd(23), o: {x: number; y: number; k: number; r: number; s: number; c: number; p: number}[] = []; for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) o.push({x: i * 240 + (j % 2 ? 120 : 0) - 20 + (q() - 0.5) * 50, y: j * 240 + 50 + (q() - 0.5) * 46, k: (i * 2 + j * 3) % 7, r: q() * 360, s: 0.85 + q() * 0.35, c: Math.floor(q() * 5), p: q()}); return o; })();
export const P0560MemphisSquiggles: React.FC = () => {
  const t = useT(), C = ['#ff6f91', '#3fc8c0', '#ffc93c', '#7a6bff', '#ff9a4a'], K = '#17151f';
  return (
    <AbsoluteFill><Svg bg="#fff6ea">
      <defs><pattern id="st" width={22} height={22} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={10} height={22} fill={K} /></pattern><pattern id="dt" width={24} height={24} patternUnits="userSpaceOnUse"><circle cx={6} cy={6} r={4.5} fill={K} /><circle cx={18} cy={18} r={4.5} fill={K} /></pattern></defs><rect width={W} height={H} fill="#ffe9d6" /><path d="M0 0H700L380 1080H0Z" fill="#c9f2ec" /><path d="M1400 0H1920V1080H1120Z" fill="#ffd9e4" />
      {IT.map((i, n) => { const c = C[i.c], c2 = C[(i.c + 2) % 5], a = i.r + (i.p > 0.5 ? 1 : -1) * t * 360, w = i.r + 16 * wave(t, 1, i.p); return <g key={n} transform={`translate(${F(i.x)} ${F(i.y + 9 * wave(t, 2, i.p))}) scale(${i.s})`}>
        {i.k === 0 && <Shuttle x={-10} y={0} s={1.5} rot={w} tilt={0.3} spin={i.p * 6} line={3} pal={{ln: K, th: K, v2: '#f2e9f5', band: c, cork: c2}} />}
        {i.k === 1 && <g transform={`rotate(${w})`}><path d={'M-80 0' + arr(5, (k) => `L${-64 + k * 32} ${k % 2 ? 26 : -26}`).join('')} stroke={K} strokeWidth={22} fill="none" strokeLinejoin="round" transform="translate(5 6)" /><path d={'M-80 0' + arr(5, (k) => `L${-64 + k * 32} ${k % 2 ? 26 : -26}`).join('')} stroke={c} strokeWidth={18} fill="none" strokeLinejoin="round" /></g>}
        {i.k === 2 && <g transform={`rotate(${a})`}><circle cx={7} cy={7} r={46} fill="url(#dt)" /><circle r={46} fill="none" stroke={c} strokeWidth={20} /></g>}
        {i.k === 3 && <g transform={`rotate(${w}) translate(0 70)`}><Racket x={0} y={-130} s={0.52} n={8} line={6} ln={K} sw={4} fw={19} pal={{fr: c, fr2: '#fff', gr: c2, gr2: K, sh: '#fff', st: K}} /></g>}
        {i.k === 4 && <g transform={`rotate(${a})`}><path d="M0 -58L54 40H-54Z" fill="url(#st)" transform="translate(8 9)" /><path d="M0 -58L54 40H-54Z" fill={c} stroke={K} strokeWidth={6} strokeLinejoin="round" /></g>}
        {i.k === 5 && <g transform={`rotate(${w})`}><path d="M-84 10q14 -40 28 0t28 0t28 0t28 0t28 0" stroke={K} strokeWidth={13} fill="none" strokeLinecap="round" /></g>}
        {i.k === 6 && <g transform={`rotate(${a})`}><path d="M-52 0A52 52 0 0 1 52 0Z" fill={c} stroke={K} strokeWidth={6} /><path d="M-52 10A52 52 0 0 0 52 10Z" fill={c2} stroke={K} strokeWidth={6} /></g>}</g>; })}
      {arr(70, (i) => { const q = rnd(i + 90), x = q() * W, y = q() * H, r = q() * 180; return <rect key={i} x={-11} y={-3.5} width={22} height={7} rx={3} fill={K} opacity={0.85} transform={`translate(${x} ${y}) rotate(${r + 30 * wave(t, 2, q())})`} />; })}
    </Svg></AbsoluteFill>
  );
};
