import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, W} from '../lib';
import {Dig, Svg, clamp, hold, mod, sm, word} from './kit0104';
/** Pembakar roti retro empat slot; roti melompat dengan kesan bakar 2028. */
const D = [0, 1, 2, 3].map((i) => word({txt: '2028'[i], font: 'round', cx: 0, y: -116, h: 176}));
export const N0034ToastPopper: React.FC = () => {
  const t = useT(), P = (i: number) => { const a = mod(t + 0.55 - i * 0.022), dn = sm(0.02, 0.08, a) * (1 - clamp((a - 0.3) / 0.045)), s = clamp((a - 0.3) / 0.045), ring = a > 0.3 && a < 0.62 ? Math.sin((a - 0.345) * 62) * Math.exp(-(a - 0.345) * 17) * (s >= 1 ? 1 : 0) : 0; return {y: dn * 360 + ring * -46, r: ring * 5}; };
  const hot = hold(t + 0.55 > 1 ? t - 0.45 : t + 0.55, 0.06, 0.14, 0.28, 0.34), lev = P(1).y / 360;
  return (
    <AbsoluteFill style={{background: '#ffe9bd'}}>
      <Svg>
        <defs><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7be3d6" /><stop offset="0.4" stopColor="#2bb5ab" /><stop offset="1" stopColor="#0f7f80" /></linearGradient><linearGradient id="cr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.45" stopColor="#a9b8c2" /><stop offset="0.55" stopColor="#5b6a77" /><stop offset="1" stopColor="#eef4f7" /></linearGradient><clipPath id="ab"><rect width={W} height={700} /></clipPath></defs>
        {Array.from({length: 9}, (_, j) => Array.from({length: 16}, (_, i) => (i + j) % 2 === 0 && <path key={`${i}-${j}`} transform={`translate(${i * 130} ${j * 96})`} d="M0 -34Q8 -8 34 0Q8 8 0 34Q-8 8 -34 0Q-8 -8 0 -34Z" fill="#ffd488" />))}
        <rect y={830} width={W} height={250} fill="#ef6f51" />{Array.from({length: 24}, (_, i) => <rect key={i} x={i * 80} y={830} width={40} height={40} fill={i % 2 ? '#fff6e0' : '#3b2a2a'} />)}{Array.from({length: 24}, (_, i) => <rect key={i} x={i * 80 + 40} y={830} width={40} height={40} fill={i % 2 ? '#3b2a2a' : '#fff6e0'} />)}
        <ellipse cx={980} cy={1006} rx={800} ry={34} fill="#7a2415" opacity={0.5} />
        <ellipse cx={960} cy={690} rx={690} ry={60} fill="#ff8a2b" opacity={hot * 0.55} />
        <path d="M250 660H1670Q1700 660 1700 690V720H220V690Q220 660 250 660Z" fill="#0c5d60" />
        <g clipPath="url(#ab)">{D.map((g, i) => { const p = P(i), x = 385 + i * 384; return <g key={i} transform={`translate(${x} ${478 + p.y}) rotate(${p.r})`}><path d="M-150 250L-150 -60C-196 -96 -176 -190 -70 -190L70 -190C176 -190 196 -96 150 -60L150 250Z" fill="#9a5a20" transform="translate(9 0)" /><path d="M-150 250L-150 -60C-196 -96 -176 -190 -70 -190L70 -190C176 -190 196 -96 150 -60L150 250Z" fill="#c9803a" /><path d="M-130 250L-130 -70C-166 -100 -152 -168 -66 -168L66 -168C152 -168 166 -100 130 -70L130 250Z" fill="#f8dca2" />{Array.from({length: 26}, (_, k) => <ellipse key={k} cx={((k * 71) % 236) - 118} cy={((k * 113) % 330) - 140} rx={5} ry={3} fill="#e3b96e" />)}<Dig g={g} w={56} c="#b8742c" opacity={0.45} /><Dig g={g} w={46} c="#7d3f12" /><Dig g={g} w={30} c="#5e2b0a" opacity={0.6} /></g>; })}</g>
        <path d="M190 1000Q150 1000 156 940L180 770Q190 692 270 692H1650Q1730 692 1740 770L1764 940Q1770 1000 1730 1000Z" fill="url(#tb)" /><path d="M200 770Q210 712 280 712H1640Q1706 712 1718 770Z" fill="#fff" opacity={0.28} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={226 + i * 384} y={686} width={318} height={22} rx={11} fill="#063d42" />)}
        {[0, 1, 2].map((i) => <rect key={i} x={250} y={842 + i * 32} width={1240} height={12} rx={6} fill="url(#cr)" />)}
        <g transform={`translate(1620 ${800 + lev * 110})`}><rect x={-50} y={-16} width={110} height={34} rx={15} fill="#2c2f38" /><rect x={-44} y={-12} width={96} height={9} rx={4} fill="#787e90" /></g><rect x={1586} y={780} width={12} height={170} rx={6} fill="#063d42" />
        {[0, 1].map((i) => <rect key={i} x={260 + i * 1290} y={996} width={110} height={24} rx={10} fill="#2c2f38" />)}
        {[0, 1, 2, 3].map((i) => <path key={i} d={Array.from({length: 18}, (_, j) => `${j ? 'L' : 'M'}${385 + i * 384 + Math.sin(j * 0.5 - TAU * (t * 2 + i * 0.27)) * (8 + j * 1.6)} ${276 - j * 14}`).join('')} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.65 * (1 - P(i).y / 360)} />)}
      </Svg>
    </AbsoluteFill>
  );
};
