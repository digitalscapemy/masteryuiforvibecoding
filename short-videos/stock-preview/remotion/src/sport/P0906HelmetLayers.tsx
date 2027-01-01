import React from 'react';
import {useT, wave} from '../lib';
import {arr, G, mod, S, win} from './kit1720';

/** Exploded berlapis: cangkerang, busa, sangkar pengukuh, pad dan tali topi keledar naik turun. */
const D = 'M-330 60C-340 -60 -250 -210 -40 -226C150 -236 300 -130 340 20C346 50 330 66 300 66L240 60Q120 30 -40 48Q-180 62 -270 96Q-322 104 -330 60Z';
const VN = ['M-210 -60Q-150 -150 -60 -170L-50 -140Q-120 -116 -170 -44Z', 'M-20 -182Q90 -182 170 -120L150 -98Q80 -144 -16 -148Z', 'M-230 30Q-180 -30 -110 -50L-96 -20Q-160 0 -200 50Z', 'M-60 -100Q60 -120 180 -50L164 -26Q60 -76 -50 -64Z', 'M210 -84Q270 -40 292 10L262 14Q240 -26 190 -58Z', 'M-60 -24Q60 -44 200 10L186 30Q60 -2 -50 12Z'];
export const P0906HelmetLayers: React.FC = () => {
  const t = mod(useT() + 0.42), k = win(t, 0.08, 0.34, 0.68, 0.94), CX = 1120, lay = (i: number) => 560 + (i - 2) * 150 * k + 6 * wave(t, 2, i * 0.15);
  const L0 = (i: number, e: React.ReactNode, s = 1) => <g transform={`translate(${CX} ${lay(i)}) scale(${s})`}>{e}</g>;
  return <S bg="#dfe9ee">
    <defs><G id="b" s={[[0, '#f3f8fa'], [1, '#c5d5de']]} /><G id="sh" s={[[0, '#7fe3f4'], [0.4, '#18b4d0'], [1, '#0a6b86']]} v={[0, 0, 1, 1]} /><G id="fo" s={[[0, '#4f5b66'], [1, '#232b33']]} v={[0, 0, 1, 1]} /><pattern id="p" width={14} height={14} patternUnits="userSpaceOnUse"><circle cx={4} cy={4} r={1.8} fill="#fff" opacity={0.16} /><circle cx={11} cy={10} r={1.4} fill="#000" opacity={0.3} /></pattern><pattern id="h" width={22} height={19} patternUnits="userSpaceOnUse"><path d="M5.5 0L0 9.5L5.5 19M16.5 0L22 9.5L16.5 19M5.5 0H16.5M0 9.5H-5.5M22 9.5H27M5.5 19H16.5" stroke="#f0b53c" strokeWidth={2.4} fill="none" /></pattern><G id="g" r s={[[0, '#5d7686', 0.45], [1, '#5d7686', 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#b)" />{arr(13, (i) => arr(8, (j) => <path key={i + '-' + j} d={`M${i * 160 + 40} ${j * 150 + 14}v12m-6 -6h12`} stroke="#9fb6c3" strokeWidth={2.5} />))}
    <ellipse cx={CX} cy={1010} rx={380} ry={38} fill="url(#g)" />
    <path d={`M${CX - 250} ${lay(0) + 40}V${lay(4)}M${CX + 250} ${lay(0) + 20}V${lay(4)}M${CX} ${lay(0) - 100}V${lay(4) + 40}`} stroke="#18b4d0" strokeWidth={3} strokeDasharray="12 10" strokeDashoffset={-t * 22 * 8} opacity={k} />
    {/* 4 tali */}
    {L0(4, <g fill="none" strokeLinecap="round"><path d="M-170 -20Q-120 110 -20 130M200 -30Q120 110 -20 130M20 -40Q10 60 -20 130" stroke="#232b33" strokeWidth={17} /><rect x={-58} y={112} width={76} height={38} rx={10} fill="#18b4d0" stroke="#0a6b86" strokeWidth={4} /><path d="M-330 20Q-360 80 -270 92Q-200 84 -180 40" stroke="#4f5b66" strokeWidth={15} /><g transform={`translate(-316 66) rotate(${t * 360})`}><circle r={27} fill="#f0b53c" stroke="#8a5f10" strokeWidth={4} />{arr(8, (i) => <path key={i} d="M0 -17V-25" stroke="#8a5f10" strokeWidth={5} transform={`rotate(${i * 45})`} />)}</g></g>)}
    {/* 3 pad */}
    {L0(3, <g fill="#7b8b97" stroke="#3c4750" strokeWidth={4}>{['M-240 40Q-230 -60 -140 -120L-110 -90Q-190 -40 -200 50Z', 'M-90 -130Q40 -170 170 -110L154 -74Q40 -124 -78 -92Z', 'M200 -90Q270 -40 290 30L250 30Q232 -20 180 -58Z', 'M-140 20Q0 -40 190 10L182 40Q20 -4 -132 52Z'].map((d, i) => <path key={i} d={d} />)}</g>)}
    {/* 2 sangkar */}
    {L0(2, <g><path d={D} fill="url(#h)" opacity={0.9} /><path d={D} fill="none" stroke="#f0b53c" strokeWidth={7} /><path d="M-300 20Q-100 -60 320 20M-220 -130Q0 -60 200 -160" stroke="#c98a1a" strokeWidth={9} fill="none" /></g>, 0.94)}
    {/* 1 busa */}
    {L0(1, <g><path d={D} fill="url(#fo)" /><path d={D} fill="url(#p)" />{VN.map((d, i) => <path key={i} d={d} fill="#dfe9ee" stroke="#161c22" strokeWidth={5} opacity={0.96} />)}<path d="M-290 -20Q-200 -190 -30 -206" stroke="#8b99a5" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} /></g>, 0.98)}
    {/* 0 cangkerang */}
    {L0(0, <g><path d={D} fill="url(#sh)" stroke="#085468" strokeWidth={6} />{VN.map((d, i) => <path key={i} d={d} fill={k > 0.3 ? '#dfe9ee' : '#232b33'} stroke="#085468" strokeWidth={5} />)}<path d="M-296 -10Q-210 -186 -40 -204" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} /><path d="M-318 50Q-180 4 -40 -8T316 30" stroke="#fff" strokeWidth={9} fill="none" opacity={0.5} /></g>)}
    {arr(5, (i) => <g key={i} opacity={0.35 + 0.65 * k}><circle cx={250} cy={220 + i * 160} r={46} fill="#fff" stroke={['#18b4d0', '#4f5b66', '#f0b53c', '#7b8b97', '#232b33'][i]} strokeWidth={9} /><circle cx={250} cy={220 + i * 160} r={19 + 4 * wave(t, 2, i * 0.15)} fill={['#18b4d0', '#4f5b66', '#f0b53c', '#7b8b97', '#232b33'][i]} /><path d={`M300 ${220 + i * 160}H${300 + 360 * k}`} stroke="#9fb6c3" strokeWidth={4} strokeDasharray="6 10" strokeLinecap="round" /></g>)}
  </S>;
};
