import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster retro: roda ferris dengan kabin labu di pesta menuai, gerai berjalur, bendera dan sinar kertas lama. */
const CX = 1230, CY = 470, R = 372, N = 12, INK = '#16323b';
const PC = [['#f28a2a', '#c95a14', '#ffb765'], ['#f4c95d', '#cf9320', '#ffe6a0'], ['#e2583a', '#a8321f', '#ff9470']];
const Pump: React.FC<{k: number; sw: number}> = ({k, sw}) => { const [a, b, c] = PC[k]; return (
  <g transform={`rotate(${sw})`}><path d="M0 0V22" stroke={INK} strokeWidth={6} /><path d="M-6 24C-8 12 4 8 12 10L10 28Z" fill="#4c8a4f" /><ellipse cx={-31} cy={62} rx={27} ry={34} fill={b} /><ellipse cx={31} cy={62} rx={27} ry={34} fill={b} /><ellipse cx={-17} cy={62} rx={25} ry={38} fill={a} /><ellipse cx={17} cy={62} rx={25} ry={38} fill={a} /><ellipse cy={62} rx={18} ry={39} fill={c} /><circle cy={62} r={21} fill={INK} /><circle cy={62} r={15.5} fill="#fff1c4" /><path d="M0 46V78M-16 62H16" stroke={INK} strokeWidth={4} /></g>
); };
const Tent: React.FC<{x: number; w: number; h: number; c: string; t: number; p: number}> = ({x, w, h, c, t, p}) => (
  <g transform={`translate(${x} 960)`}><rect x={-w / 2} y={-h * 0.52} width={w} height={h * 0.52} fill="#f7e3b4" /><path d={`M${-w * 0.16} 0V${-h * 0.36}Q0 ${-h * 0.5} ${w * 0.16} ${-h * 0.36}V0Z`} fill={INK} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 ${-h}L${-w * 0.58 + (i * w * 1.16) / 6} ${-h * 0.5}Q${-w * 0.58 + ((i + 0.5) * w * 1.16) / 6} ${-h * 0.4} ${-w * 0.58 + ((i + 1) * w * 1.16) / 6} ${-h * 0.5}Z`} fill={i % 2 ? '#fff1c4' : c} />)}<path d={`M0 ${-h}V${-h - 46}`} stroke={INK} strokeWidth={5} /><path d={`M0 ${-h - 46}Q${20} ${-h - 54 + 6 * wave(t, 4, p)} 44 ${-h - 36 + 7 * wave(t, 4, p + 0.2)}L0 ${-h - 22}Z`} fill={c} /></g>
);

export const F493PumpkinWheel: React.FC = () => {
  const t = useT(), rot = t * 90 * 1; // 3 kabin x 30°, warna berulang setiap 3
  const bunt = (y0: number, y1: number, n: number, x0: number, x1: number) => { const sag = 74 + 7 * wave(t, 1), q = (u: number): [number, number] => [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + sag * 4 * u * (1 - u)]; return <g><path d={`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag * 2} ${x1} ${y1}`} stroke={INK} strokeWidth={5} fill="none" />{Array.from({length: n}, (_, i) => { const [x, y] = q((i + 0.5) / n), a = 7 * wave(t, 3, i * 0.13); return <path key={i} transform={`translate(${x} ${y}) rotate(${a})`} d="M-24 -2H24L0 48Z" fill={['#e2583a', '#fff1c4', '#f28a2a', '#2f8f8a'][i % 4]} />; })}</g>; };
  return (
    <AbsoluteFill style={{background: '#2f8f8a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="gr" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(24)"><circle cx="3" cy="3" r="1.4" fill={INK} opacity="0.14" /></pattern><pattern id="g2" width="170" height="170" patternUnits="userSpaceOnUse">{Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 61.7) % 170} cy={(i * 97.3) % 170} r={0.7 + (i % 4) * 0.5} fill="#fff1c4" opacity={0.3} />)}</pattern></defs>
        <rect width={W} height={H} fill="#7cc0b2" />
        <g transform={`rotate(${t * 30} ${CX} ${CY})`}>{Array.from({length: 24}, (_, i) => <path key={i} d={`M${CX} ${CY}L${CX - 175} ${CY - 1700}H${CX + 175}Z`} fill={i % 2 ? '#f9e6b6' : '#7cc0b2'} transform={`rotate(${i * 15} ${CX} ${CY})`} opacity={i % 2 ? 0.8 : 0} />)}</g>
        <g opacity={0}>{rot}</g>
        <circle cx={CX} cy={CY} r={R + 120} fill="#f9e6b6" opacity={0.65} />
        <path d="M0 860C260 780 460 800 700 850C980 906 1240 800 1500 820C1700 834 1840 800 1920 780V1080H0Z" fill="#d98b2b" /><path d="M0 900C300 850 600 880 900 900C1240 920 1600 860 1920 880V1080H0Z" fill="#a85a1c" />{Array.from({length: 22}, (_, i) => <path key={i} d={`M${i * 92 - 20} ${888 + ((i * 37) % 14)}q30 -12 60 0`} stroke="#f0b04a" strokeWidth={7} fill="none" strokeLinecap="round" />)}
        {/* tiang roda */}
        <path d={`M${CX} ${CY}L${CX - 210} 970M${CX} ${CY}L${CX + 210} 970`} stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d={`M${CX - 6} ${CY}L${CX - 214} 960M${CX - 6} ${CY}L${CX + 200} 960`} stroke="#e2583a" strokeWidth={15} strokeLinecap="round" /><path d={`M${CX - 128} 780H${CX + 128}`} stroke={INK} strokeWidth={18} />
        {/* roda */}
        <g transform={`rotate(${rot} ${CX} ${CY})`}>{Array.from({length: N}, (_, i) => <g key={i} transform={`rotate(${i * 30} ${CX} ${CY})`}><path d={`M${CX} ${CY}V${CY - R}`} stroke={INK} strokeWidth={9} /><path d={`M${CX} ${CY - 215}L${CX + R * Math.sin(TAU / 24)} ${CY - R * Math.cos(TAU / 24)}M${CX} ${CY - 215}L${CX - R * Math.sin(TAU / 24)} ${CY - R * Math.cos(TAU / 24)}`} stroke={INK} strokeWidth={5} /></g>)}
          <circle cx={CX} cy={CY} r={R} fill="none" stroke={INK} strokeWidth={21} /><circle cx={CX} cy={CY} r={R} fill="none" stroke="#e2583a" strokeWidth={11} /><circle cx={CX} cy={CY} r={215} fill="none" stroke={INK} strokeWidth={14} /><circle cx={CX} cy={CY} r={215} fill="none" stroke="#fff1c4" strokeWidth={6} />
          {Array.from({length: 48}, (_, i) => <circle key={i} cx={CX + R * Math.cos((i / 48) * TAU)} cy={CY + R * Math.sin((i / 48) * TAU)} r={7} fill={(i + Math.floor(t * 40)) % 4 ? '#fff1c4' : '#f28a2a'} />)}
          {Array.from({length: 12}, (_, i) => <path key={i} d={`M${CX} ${CY - 30}C${CX - 26} ${CY - 70} ${CX - 20} ${CY - 112} ${CX} ${CY - 132}C${CX + 20} ${CY - 112} ${CX + 26} ${CY - 70} ${CX} ${CY - 30}Z`} fill={i % 2 ? '#f4c95d' : '#f28a2a'} stroke={INK} strokeWidth={4} transform={`rotate(${i * 30} ${CX} ${CY})`} />)}</g>
        <circle cx={CX} cy={CY} r={48} fill={INK} /><circle cx={CX} cy={CY} r={37} fill="#a85a1c" />{Array.from({length: 18}, (_, i) => <circle key={i} cx={CX + Math.cos(i * 2.4) * Math.sqrt(i) * 7.5} cy={CY + Math.sin(i * 2.4) * Math.sqrt(i) * 7.5} r={3.4} fill="#f4c95d" />)}
        {Array.from({length: N}, (_, i) => { const a = ((i * 30 + rot - 90) / 360) * TAU; return <g key={i} transform={`translate(${CX + Math.cos(a) * R} ${CY + Math.sin(a) * R})`}><circle r={13} fill={INK} /><Pump k={i % 3} sw={6 * wave(t, 3, (i % 3) / 3 + (i * 30 + rot) / 360)} /><circle r={6} fill="#fff1c4" /></g>; })}
        {bunt(330, 210, 11, -40, 760)}{bunt(560, 470, 9, -40, 640)}
        <Tent x={190} w={260} h={250} c="#e2583a" t={t} p={0} /><Tent x={480} w={220} h={200} c="#2f8f8a" t={t} p={0.3} /><Tent x={1760} w={250} h={236} c="#f28a2a" t={t} p={0.6} />
        <rect y={956} width={W} height={130} fill={INK} /><path d="M0 956H1920" stroke="#f4c95d" strokeWidth={8} />
        {/* pagar + labu depan */}
        {Array.from({length: 25}, (_, i) => <path key={i} d={`M${i * 80 + 10} 1090V986L${i * 80 + 24} 970L${i * 80 + 38} 986V1090Z`} fill="#fff1c4" opacity={0.92} />)}<path d="M0 1012H1920M0 1052H1920" stroke="#fff1c4" strokeWidth={10} opacity={0.92} />
        {[[90, 1010, 0, 1.4], [220, 1020, 2, 1.1], [1640, 1012, 0, 1.35], [1530, 1024, 1, 1.05], [1770, 1020, 2, 1.2]].map(([x, y, k, s], i) => <g key={i} transform={`translate(${x} ${y - 62 * s}) scale(${s})`}><path d="M-6 26C-8 6 6 -2 18 4L10 30Z" fill="#4c8a4f" />{[[-36, 26, 1], [36, 26, 1], [-19, 26, 0], [19, 26, 0], [0, 19, 2]].map(([q, r, c], j) => <ellipse key={j} cx={q} cy={62} rx={r} ry={37 + (c === 2 ? 1 : 0)} fill={PC[k][c]} />)}</g>)}
        <rect width={W} height={H} fill="url(#gr)" /><rect width={W} height={H} fill="url(#g2)" />
      </svg>
    </AbsoluteFill>
  );
};
