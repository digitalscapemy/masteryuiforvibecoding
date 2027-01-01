import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Cat air: arnab telinga labuh dalam cawan teh yang bergoyang, mawar dan uncang. */
const Wa: React.FC<{d: string; c: string; o?: number}> = ({d, c, o = 0.9}) => <g><path d={d} fill={c} opacity={o} /><path d={d} fill="none" stroke={mix(c, '#5a3a4a', 0.35)} strokeWidth={5} opacity={0.5} strokeLinejoin="round" /></g>;
const BL = R(4, 24, (r) => [r() * W, r() * H, 100 + r() * 240, r(), sm(Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU, q = 0.6 + r() * 0.6; return [Math.cos(a) * q, Math.sin(a) * q * 0.6]; }).flat().map((v) => v * 100))] as [number, number, number, number, string]);
const PT = R(9, 15, (r) => [r() * W, r(), r(), 0.6 + r() * 0.6]);
export const G0072LopEarTeacup: React.FC = () => {
  const t = useT(), rk = wave(t, 2) * 5, ea = wave(t, 2, -0.12) * 9, tw = wave(t, 12) * 2.5, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.25) / 0.022);
  const rose = (x: number, y: number, s: number, c: string, k: number) => <g key={k} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, k * 0.2) * 3})`}><Wa d="M-20 30C-90 20 -120 70 -150 60C-130 10 -80 -10 -20 10Z" c="#8fb58a" /><Wa d="M30 30C90 10 130 50 160 30C130 -10 80 -20 30 6Z" c="#7fa97f" />{[[0, 0, 78, 0.95], [-20, -14, 58, 0.8], [18, 10, 52, 0.8], [0, -4, 34, 0.9]].map(([a, b, r, o], i) => <path key={i} d={sm(Array.from({length: 7}, (_, j) => { const q = (j / 7) * TAU + i, e = r * (1 + 0.12 * Math.sin(j * 2.6 + i)); return [a + Math.cos(q) * e, b + Math.sin(q) * e * 0.86]; }).flat())} fill={mix(c, '#b53a5a', i * 0.16)} opacity={o} stroke={mix(c, '#8a2a4a', 0.4)} strokeWidth={3} strokeOpacity={0.5} />)}<path d="M-14 -6q14 -16 26 0q-4 16 -20 12q-16 -10 -4 -26q26 -14 42 8" stroke="#8a2a4a" strokeWidth={4} opacity={0.5} fill="none" /></g>;
  return (
    <AbsoluteFill style={{background: '#fbf6ec'}}><Svg>
      <defs>{lg('b', [[0, '#dff0e6'], [0.6, '#fbf3e6'], [1, '#f3dcd2']])}{rg('tea', [[0, '#d99a55'], [1, '#b06f35']])}</defs><rect width={W} height={H} fill="url(#b)" />{BL.map(([x, y, r, q, d], i) => <path key={i} transform={`translate(${x + wave(t, 1, q) * 16} ${y}) scale(${r / 100})`} d={d} fill={['#a5cdb0', '#f5c9c4', '#c9dfe9', '#f7e3b0'][i % 4]} opacity={0.2} />)}
      <Wa d="M-20 900C400 880 1200 890 1940 880V1100H-20Z" c="#f6e6d6" /><path d={Array.from({length: 24}, (_, i) => `M${i * 90 - 40} 1090L${i * 90 + 60} 890`).join('')} stroke="#e9b8b0" strokeWidth={16} opacity={0.35} /><path d="M-20 950H1940M-20 1020H1940" stroke="#e9b8b0" strokeWidth={16} opacity={0.35} />
      <Wa d={sm([300, 950, 420, 904, 720, 890, 1020, 904, 1140, 950, 1020, 1000, 720, 1016, 420, 1000])} c="#fffdf8" /><path d={sm([400, 948, 500, 922, 720, 912, 940, 922, 1040, 948, 940, 976, 720, 986, 500, 976])} fill="none" stroke="#e39aa8" strokeWidth={6} opacity={0.7} /><ellipse cx={724} cy={956} rx={200} ry={24} fill="#7a5a6a" opacity={0.25} />
      <g transform={`rotate(${rk} 720 960)`}>
        <path d="M950 560C1110 540 1130 780 920 800" stroke="#e6cfc4" strokeWidth={46} fill="none" /><path d="M950 560C1110 540 1130 780 920 800" stroke="#fffaf2" strokeWidth={32} fill="none" />
        <ellipse cx={720} cy={520} rx={262} ry={56} fill="#e6cfc4" /><ellipse cx={720} cy={526} rx={238} ry={44} fill="url(#tea)" />
        <Wa d={sm([590, 540, 560, 420, 600, 320, 720, 280, 840, 320, 880, 420, 850, 540])} c="#e9cfae" /><path d={sm([650, 540, 640, 460, 720, 420, 800, 460, 790, 540])} fill="#fffaf0" opacity={0.9} />
        <g transform={`rotate(${wave(t, 2, 0.15) * 4} 720 400)`}>
          <Wa d={sm([610, 300, 606, 220, 650, 150, 720, 130, 790, 150, 834, 220, 830, 300, 790, 360, 720, 380, 650, 360])} c="#f0dabc" /><path d={sm([700, 134, 740, 134, 752, 220, 760, 300, 720, 330, 680, 300, 688, 220])} fill="#fffaf0" opacity={0.85} />
          {[-1, 1].map((s) => <g key={s} transform={`rotate(${s * ea * 0.9} ${720 + s * 74} 160)`}><Wa d={sm([720 + s * 40, 150, 720 + s * 120, 140, 720 + s * 190, 220, 720 + s * 212, 360, 720 + s * 190, 480, 720 + s * 150, 500, 720 + s * 124, 420, 720 + s * 112, 300, 720 + s * 84, 210])} c="#d9b48a" /><path d={sm([720 + s * 126, 200, 720 + s * 168, 260, 720 + s * 182, 370, 720 + s * 164, 450, 720 + s * 142, 400, 720 + s * 132, 290])} fill="#f2b5aa" opacity={0.75} /></g>)}
          {[-1, 1].map((s) => <g key={s}><ellipse cx={720 + s * 62} cy={252} rx={20} ry={23} fill="#2a1a1c" /><circle cx={720 + s * 62 - 6} cy={243} r={7} fill="#fff" />{bl > 0.05 && <ellipse cx={720 + s * 62} cy={252} rx={22} ry={25 * bl} fill="#f0dabc" />}<ellipse cx={720 + s * 86} cy={302} rx={26} ry={16} fill="#f2a8a0" opacity={0.5} /></g>)}<path d={`M704 ${294 + tw}Q720 ${286 + tw} 736 ${294 + tw}L720 ${310 + tw}Z`} fill="#e07f86" /><path d={`M720 ${310 + tw}v12q-14 14 -28 4M720 ${322 + tw}q14 14 28 4`} stroke="#8a5a50" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
        <Wa d="M458 522C480 760 560 920 640 940H800C880 920 960 760 982 522C900 590 540 590 458 522Z" c="#fffaf2" o={1} /><path d="M470 560C560 620 880 620 970 560" stroke="#e39aa8" strokeWidth={8} fill="none" opacity={0.8} /><path d="M880 560C860 760 800 880 760 936H800C880 920 960 760 980 540Z" fill="#c9a5a5" opacity={0.25} />
        <g transform="translate(700 740) scale(.9)">{rose(0, 0, 0.9, '#f2a0b0', 1)}{rose(-120, 50, 0.5, '#f6c3a8', 2)}{rose(120, 40, 0.5, '#f6c3a8', 3)}</g>
        {[-1, 1].map((s) => <Wa key={s} d={sm([720 + s * 70, 500, 720 + s * 110, 486, 720 + s * 146, 506, 720 + s * 146, 560, 720 + s * 110, 578, 720 + s * 74, 560])} c="#f0dabc" o={1} />)}{[-1, 1].map((s) => <path key={s} d={`M${720 + s * 98} 560v-20M${720 + s * 122} 560v-20`} stroke="#a5805a" strokeWidth={4} opacity={0.6} strokeLinecap="round" />)}
        <path d="M560 560Q540 640 560 700" stroke="#b58a6a" strokeWidth={4} fill="none" /><g transform={`rotate(${-rk * 2} 560 700)`}><path d="M530 700H590V770H530Z" fill="#9fc7a5" stroke="#5a8a6a" strokeWidth={4} /><path d="M560 750C540 734 546 718 560 730C574 718 580 734 560 750Z" fill="#fff" /></g>
      </g>
      {rose(210, 930, 0.95, '#f5b3bf', 4)}{rose(1230, 980, 0.8, '#f6c3a8', 5)}
      {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <path key={i} d={`M${640 + i * 80} ${500 - u * 360}q34 -40 0 -80t0 -80`} stroke="#fff" strokeWidth={26} opacity={0.3 * Math.sin(u * Math.PI)} fill="none" strokeLinecap="round" />; })}
      {PT.map(([x, p, q, s], i) => { const u = (t + p) % 1; return <path key={i} transform={`translate(${x + wave(t, 1, q) * 90} ${u * 1200 - 60}) rotate(${q * 360 + wave(t, 2, q) * 70}) scale(${s})`} d="M0 -24C22 -22 24 8 0 24C-24 8 -22 -22 0 -24Z" fill="#f5a9b8" stroke="#c9607a" strokeWidth={2} strokeOpacity={0.4} opacity={0.75} />; })}
    </Svg></AbsoluteFill>
  );
};
