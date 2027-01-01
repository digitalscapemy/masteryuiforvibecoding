// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** susunan kipas bumbung dari atas | kipas berputar, bayang bergerak | bumbung | atas | corak bayang | putih, kelabu, kuning | penuh */
export const U0557RoofFanArray: React.FC = () => {
  const t = useT();
  const NX = 6, NY = 3;
  return (
    <AbsoluteFill style={{background: '#dfe3e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="cd" c="#1c2733,#1c273300" /></defs>
        <rect width={W} height={H} fill="#d5dade" />{A(13, (i) => <path key={i} d={`M${i * 160} 0V1080`} stroke="#c0c7cc" strokeWidth={4} />)}{[0, 1, 2, 3].map((j) => <g key={j}><rect y={j * 360 - 26} width={W} height={52} fill="#f2c230" /><path d={`M0 ${j * 360}H1920`} stroke="#fff" strokeWidth={5} strokeDasharray="44 30" /></g>)}
        {A(NX * NY, (k) => { const i = k % NX, j = Math.floor(k / NX), x = 160 + i * 320, y = 180 + j * 360, d = (i + j) % 2 ? 1 : -1; return <g key={k} transform={`translate(${x} ${y})`}><rect x={-142} y={-136} width={284} height={272} rx={16} fill="#5b6670" opacity={0.35} transform="translate(16 20)" /><rect x={-142} y={-136} width={284} height={272} rx={16} fill="#f4f6f7" /><rect x={-132} y={-126} width={264} height={252} rx={11} fill="none" stroke="#c9d0d5" strokeWidth={4} />{[[-120, -114], [120, -114], [-120, 114], [120, 114]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={7} fill="#aab4bb" />)}
          <circle r={114} fill="#8b969e" /><circle r={104} fill="#262e36" /><circle cx={9} cy={12} r={96} fill="#10151a" opacity={0.6} /><g transform={`rotate(${d * 360 * t * (5 + (k % 3))})`}>{A(5, (b) => <g key={b} transform={`rotate(${b * 72})`}><path d={`M${d * 8} -20C${d * 46} -36 ${d * 62} -66 ${d * 44} -96Q${d * 10} -106 ${-d * 14} -98C${d * 14} -70 ${d * 4} -40 ${-d * 10} -18Z`} fill={k % 7 === 3 ? '#f2c230' : '#b9c3ca'} /><path d={`M${d * 8} -20C${d * 46} -36 ${d * 62} -66 ${d * 44} -96`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} /></g>)}</g><circle r={27} fill="#f4f6f7" /><circle r={13} fill="#8b969e" />{[104, 78, 52].map((r) => <circle key={r} r={r} fill="none" stroke="#f4f6f7" strokeWidth={2.5} opacity={0.5} />)}<path d="M-104 0H104M0 -104V104M-73 -73L73 73M73 -73L-73 73" stroke="#f4f6f7" strokeWidth={2.5} opacity={0.5} /></g>; })}
        {[0, 1, 2].map((i) => { const u = fr(i / 3 + t); return <g key={i} transform={`translate(${-700 + u * 3300} ${200 + i * 330})`} opacity={0.34}><ellipse rx={420} ry={190} fill="url(#cd)" /><ellipse cx={240} cy={60} rx={330} ry={150} fill="url(#cd)" /><ellipse cx={-240} cy={40} rx={300} ry={130} fill="url(#cd)" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
