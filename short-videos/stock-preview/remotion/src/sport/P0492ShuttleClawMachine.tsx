import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';
import {mod, lerp, ss, rnd, arr, F, Shuttle, Svg, LG, RG, box} from './bm';

const PL = arr(34, (i) => { const q = rnd(i + 9), r = i < 13 ? 0 : i < 24 ? 1 : 2; return {x: 560 + ((i - [0, 13, 24][r]) + 0.5) * (r === 0 ? 46 : r === 1 ? 54 : 58) + (q() - 0.5) * 22, y: 806 - r * 48 + q() * 10, a: q() * 360, s: q() * 6, c: ['#ff5f8a', '#ffd23f', '#3fe0d0', '#8a7bff'][i % 4]}; });
export const P0492ShuttleClawMachine: React.FC = () => {
  const t = useT(), u = mod(t + 0.42), x = lerp(690, 960, ss(0.02, 0.16, u) - ss(0.84, 0.98, u)), dn = ss(0.2, 0.36, u) - ss(0.44, 0.6, u), y = 300 + dn * 300, op = 1 - ss(0.37, 0.43, u) + ss(0.7, 0.74, u), has = u > 0.41 && u < 0.72, fall = u >= 0.72 && u < 0.84 ? (u - 0.72) / 0.12 : 0, X = x;
  const cx = lerp(960, 960, 0), finger = (d: number) => <g transform={`rotate(${d * (12 + 24 * op)})`}><path d={`M0 0C${d * 46} 26 ${d * 62} 70 ${d * 40} 118L${d * 14} 142`} stroke="#aeb9d6" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
  return (
    <AbsoluteFill><Svg bg="#2b0f52">
      <defs><LG id="bg" s={[[0, '#3a1470'], [1, '#1a0836']]} /><LG id="gl" x2={1} y2={1} s={[[0, '#fff', 0.22], [0.35, '#fff', 0.03], [0.6, '#fff', 0.1], [1, '#fff', 0]]} /><RG id="h" s={[[0, '#ff8a3c', 0.55], [1, '#ff8a3c', 0]]} /><LG id="in" s={[[0, '#5a2aa8'], [1, '#241058']]} /><clipPath id="box"><rect x={500} y={210} width={700} height={640} rx={14} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#bg)" /><circle cx={850} cy={500} r={820} fill="url(#h)" />{arr(12, (i) => <path key={i} d={`M0 ${880 + i * i * 2}H${W}`} stroke="#ff5f8a" strokeWidth={2} opacity={0.18} />)}
      <rect x={430} y={60} width={840} height={1060} rx={44} fill="#ff7a2f" /><rect x={430} y={60} width={840} height={130} rx={44} fill="#ffb13f" /><rect x={470} y={88} width={760} height={74} rx={20} fill="#2b0f52" />{arr(17, (i) => <circle key={i} cx={500 + i * 44} cy={125} r={12} fill={mod(i - Math.floor(t * 30), 3) < 1 ? '#fff3c0' : '#a5442a'} />)}
      <rect x={500} y={210} width={700} height={640} rx={14} fill="url(#in)" /><g clipPath="url(#box)">{arr(6, (i) => <path key={i} d={`M${500 + i * 140} 210V850`} stroke="#7a4ad0" strokeWidth={4} opacity={0.3} />)}
        <rect x={500} y={244} width={700} height={22} fill="#8a93b8" /><rect x={500} y={244} width={700} height={7} fill="#dfe6fa" />
        {PL.map((p, i) => i === 28 && u > 0.41 && u < 0.99 ? null : <Shuttle key={i} x={i === 28 ? cx : p.x} y={i === 28 ? 716 : p.y} s={1.25} rot={i === 28 ? 90 : p.a} tilt={0.35} spin={p.s} pal={{band: p.c, v2: '#c4b8ea', ln: '#9a8ac9'}} op={i === 28 ? (u > 0.99 ? (u - 0.99) * 100 : 1) : undefined} />)}
        <path d={`M${X} 262V${y - 46}`} stroke="#dfe6fa" strokeWidth={9} /><rect x={X - 46} y={236} width={92} height={40} rx={10} fill="#ffd23f" />
        {has && <Shuttle x={X} y={y + 116} s={1.25} rot={90} tilt={0.35} spin={PL[28].s} pal={{band: PL[28].c, v2: '#c4b8ea', ln: '#9a8ac9'}} />}{fall > 0 && <Shuttle x={690 + (X - 690)} y={y + 116 + fall * fall * 560} s={1.25} rot={90} tilt={0.35} spin={1} pal={{band: PL[28].c, v2: '#c4b8ea', ln: '#9a8ac9'}} op={1 - ss(0.9, 1, fall)} />}
        <g transform={`translate(${F(X)} ${F(y)})`}>{finger(-1)}{finger(1)}<path d="M-40 -46H40L30 12Q0 26 -30 12Z" fill="#dfe6fa" /><path d="M0 -46H40L30 12Q14 20 0 20Z" fill="#8a93b8" /><circle cy={-12} r={11} fill="#ff5f8a" /></g>
        <rect x={500} y={210} width={700} height={640} fill="url(#gl)" /></g><rect x={500} y={210} width={700} height={640} rx={14} fill="none" stroke="#ffd23f" strokeWidth={12} />
      <rect x={430} y={866} width={840} height={260} fill="#e5601f" /><rect x={430} y={866} width={840} height={16} fill="#ffb13f" /><g transform={`translate(660 940) rotate(${14 * (ss(0.02, 0.06, u) - ss(0.14, 0.18, u)) - 14 * (ss(0.84, 0.88, u) - ss(0.95, 0.98, u))})`}><path d="M0 40V-60" stroke="#2b0f52" strokeWidth={16} /><circle cy={-72} r={32} fill="#ff3f6a" /><circle cx={-9} cy={-82} r={9} fill="#fff" opacity={0.7} /></g><rect x={600} y={966} width={120} height={26} rx={12} fill="#2b0f52" /><circle cx={860} cy={950} r={38} fill="#2b0f52" /><circle cx={860} cy={944 + 6 * pulse(u, 0.2, 0.02)} r={31} fill="#3fe0d0" /><rect x={980} y={910} width={220} height={120} rx={14} fill="#2b0f52" />
      {[[1420, 300], [1560, 520], [1400, 760], [1700, 360], [1740, 720]].map(([a, b], i) => <path key={i} d="M0 -34L8 -8L34 0L8 8L0 34L-8 8L-34 0L-8 -8Z" fill={['#ffd23f', '#3fe0d0', '#ff5f8a'][i % 3]} transform={`translate(${a} ${b + 14 * wave(t, 1, i / 5)}) rotate(${t * 90 * (i % 2 ? 1 : -1)}) scale(${0.8 + 0.3 * wave(t, 2, i / 5)})`} />)}
    </Svg></AbsoluteFill>
  );
};
