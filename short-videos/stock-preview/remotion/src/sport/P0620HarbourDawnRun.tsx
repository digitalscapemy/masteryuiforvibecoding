import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';
import {fr, pl, seq, Sv} from './P0601StartCorral';

const PK = '#ff5c8a', BL = '#2452b8', r = mulberry32(71), GR = seq(900, () => [r() * W, r() * H, r()]);
const Crane: React.FC<{x: number; s: number; sw: number; k: string}> = ({x, s, sw, k}) => (
  <g transform={`translate(${x} 690) scale(${s})`} stroke={k} fill="none" strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-90 0L-62 -250H62L90 0M-74 -120H74M-84 -60L74 -120M84 -60L-74 -120M-62 -250L0 -330L62 -250" /><path d="M-40 -250V-300H40V-250Z" fill={k} />
    <g transform={`rotate(${sw} 0 -320)`}><path d="M-150 -330H360M-150 -330L0 -440L360 -330M0 -330V-440" strokeWidth={10} />{seq(9, (i) => <path key={i} d={`M${20 + i * 36} -330l18 ${-88 + i * 8.5}l18 ${88 - i * 8.5}`} strokeWidth={4} />)}<rect x={-168} y={-336} width={54} height={46} fill={k} /></g>
    <path d={`M${250 * Math.cos((sw * Math.PI) / 180)} ${-320 + 250 * Math.sin((sw * Math.PI) / 180) - 8}v${120 + 30 * Math.sin(sw / 3)}`} strokeWidth={4} /><rect x={250 * Math.cos((sw * Math.PI) / 180) - 44} y={-212 + 250 * Math.sin((sw * Math.PI) / 180) + 30 * Math.sin(sw / 3)} width={88} height={40} fill={PK} stroke="none" />
  </g>
);
/** Laluan dermaga bertanda kon waktu fajar; cetakan risograph dua dakwat. */
export const P0620HarbourDawnRun: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#fbf3e6">
      <defs>
        <pattern id="d1" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={7} cy={7} r={4} fill={PK} /></pattern><pattern id="d2" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><circle cx={6} cy={6} r={2.5} fill={PK} /></pattern>
        <pattern id="d3" width={13} height={13} patternUnits="userSpaceOnUse" patternTransform="rotate(60)"><circle cx={6.5} cy={6.5} r={3.3} fill={BL} /></pattern>
      </defs>
      <rect width={W} height={330} y={360} fill="url(#d1)" opacity={0.75} /><rect width={W} height={220} y={150} fill="url(#d2)" opacity={0.7} />
      <circle cx={660} cy={520} r={190} fill={PK} /><circle cx={652} cy={526} r={190} fill="none" stroke={BL} strokeWidth={4} opacity={0.6} />
      {seq(4, (i) => <path key={i} d={`M${120 + i * 480 + 34 * wave(t, 1, i / 4)} ${120 + (i % 2) * 80}h210q26 -2 26 -18t-36 -16q-12 -34 -62 -30q-26 -30 -70 -6q-44 -4 -44 32q-44 0 -24 38Z`} fill="#fff" stroke={BL} strokeWidth={4} />)}
      {/* kapal jauh */}
      <g transform={`translate(${900 + 120 * wave(t, 1)} 660)`}><path d="M-150 0H190L160 50H-120Z" fill={BL} /><path d="M70 0V-70H130V0ZM-120 -4h42v-30h-42ZM-74 -4h42v-30h-42ZM-28 -4h42v-30h-42ZM-98 -36h42v-30h-42ZM-50 -36h42v-30h-42Z" fill={PK} stroke={BL} strokeWidth={4} /></g>
      <rect y={700} width={W} height={150} fill={BL} opacity={0.2} /><rect y={700} width={W} height={150} fill="url(#d3)" opacity={0.7} />
      {seq(5, (i) => <path key={i} d={`M${-160 + fr(i % 2 ? t : -t) * 160} ${722 + i * 27}${seq(14, () => 'q40 -12 80 0t80 0').join('')}`} stroke="#fbf3e6" strokeWidth={6} fill="none" />)}
      <path d={pl([[560, 712], [760, 712], [820, 850], [500, 850]])} fill={PK} opacity={0.55} />
      <Crane x={1260} s={0.72} sw={-5 + 4 * wave(t, 1, 0.2)} k={BL} /><Crane x={1610} s={1} sw={-6 + 6 * wave(t, 1)} k={BL} /><Crane x={190} s={0.84} sw={-4 + 5 * wave(t, 1, 0.5)} k={BL} />
      {/* kontena */}
      {[[1690, 634, PK], [1810, 634, BL], [1750, 578, '#fff'], [330, 640, '#fff'], [20, 636, PK]].map(([x, y, c], i) => <g key={i}><rect x={+x} y={+y} width={118} height={54} fill={c as string} stroke={BL} strokeWidth={4} />{seq(7, (k) => <path key={k} d={`M${+x + 16 + k * 15} ${+y + 8}v38`} stroke={i === 1 ? '#fbf3e6' : BL} strokeWidth={3} />)}</g>)}
      <path d="M0 690H480V706H0ZM1080 690H1920V706H1080Z" fill={BL} />
      {/* dermaga laluan */}
      <rect y={850} width={W} height={230} fill="#fbf3e6" /><path d="M0 850H1920V872H0Z" fill={BL} /><rect y={900} width={W} height={130} fill={PK} /><rect y={900} width={W} height={130} fill="url(#d3)" opacity={0.25} />
      <path d="M0 965H1920" stroke="#fbf3e6" strokeWidth={9} strokeDasharray="80 48" strokeDashoffset={-128 * 3 * t} />
      {seq(9, (i) => <g key={i}><rect x={60 + i * 225} y={816} width={22} height={38} rx={4} fill={BL} /><path d={`M${71 + i * 225} 828q112 ${38 + 6 * wave(t, 2, i * 0.2)} 225 0`} stroke={BL} strokeWidth={6} fill="none" /></g>)}
      {seq(11, (i) => { const x = 40 + i * 184; return <g key={i} transform={`translate(${x} 1046)`}><path d="M-34 0h68v12h-68Z" fill={BL} /><path d="M-22 0L-6 -70H6L22 0Z" fill={PK} stroke={BL} strokeWidth={4} /><path d="M-14 -32H14L10 -48H-10Z" fill="#fff" /></g>; })}
      {seq(3, (i) => { const u = fr(t + i * 0.3), x = -60 + u * 2040, y = 330 + i * 40 + 20 * wave(t, 2, i * 0.3), w = 16 * wave(t, 8, i * 0.2); return <path key={i} d={`M${x - 34} ${y - w}Q${x - 14} ${y - 12 - w * 0.4} ${x} ${y}Q${x + 14} ${y - 12 - w * 0.4} ${x + 34} ${y - w}`} stroke={BL} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
      {GR.map(([x, y, a], i) => <circle key={i} cx={x} cy={y} r={1.4} fill={a > 0.5 ? BL : '#fbf3e6'} opacity={0.4} />)}
    </Sv>
  );
};
