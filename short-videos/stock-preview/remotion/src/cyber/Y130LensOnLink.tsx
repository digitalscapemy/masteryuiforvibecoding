import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Kaca pembesar menyusuri barisan pautan; di bawah kanta, garis pautan sebenarnya mata kail. */
const ROWS = [[250, 250, 640], [330, 250, 820], [410, 250, 520], [560, 250, 760], [720, 250, 860], [800, 250, 700], [880, 250, 430]];

const Page: React.FC<{rev?: boolean; t: number}> = ({rev, t}) => (
  <g>
    <rect x={150} y={90} width={1120} height={960} rx={26} fill={rev ? '#1d2140' : '#fffdf5'} />
    <rect x={150} y={90} width={1120} height={86} rx={26} fill={rev ? '#e2433b' : '#25284a'} /><rect x={150} y={140} width={1120} height={36} fill={rev ? '#e2433b' : '#25284a'} />{[0, 1, 2].map((i) => <circle key={i} cx={200 + i * 40} cy={134} r={12} fill={rev ? '#ffb3a8' : ['#ff7a6b', '#ffd23f', '#7fd6a8'][i]} />)}
    {ROWS.map(([y, x, w], i) => i === 3 ? null : <rect key={i} x={x} y={y} width={w} height={26} rx={13} fill={rev ? '#3a4070' : '#d9d6c6'} />)}
    {rev ? <g>
      <path d="M250 573H860C960 573 990 573 990 640C990 720 880 720 880 650V628" fill="none" stroke="#ff5a4d" strokeWidth={24} strokeLinecap="round" /><path d="M850 640L880 586L914 646Z" fill="#ff5a4d" stroke="#ff5a4d" strokeWidth={8} strokeLinejoin="round" /><circle cx={250} cy={573} r={24} fill="none" stroke="#ff5a4d" strokeWidth={14} />
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M${300 + i * 46} 560l22 26`} stroke="#ffc9c2" strokeWidth={5} opacity={0.4 + 0.4 * wave(t, 3, i / 6)} />)}
    </g> : <g><rect x={250} y={556} width={740} height={28} rx={14} fill="#2f6bff" /><rect x={250} y={598} width={740} height={8} rx={4} fill="#2f6bff" /></g>}
    <rect x={250} y={940} width={240} height={66} rx={33} fill={rev ? '#3a4070' : '#ffd23f'} />
  </g>
);

export const Y130LensOnLink: React.FC = () => {
  const t = useT();
  const x = 700 + wave(t, 1, -0.25) * 330, y = 620 + wave(t, 2, 0.1) * 26, R = 236, Z = 1.32;
  return (
    <AbsoluteFill style={{background: '#ffd23f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="ln"><circle cx={x} cy={y} r={R} /></clipPath><clipPath id="pg"><rect width={W} height={H} /></clipPath><linearGradient id="gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset=".45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#7fa8ff" stopOpacity=".22" /></linearGradient></defs>
        <rect width={W} height={H} fill="#ffd23f" />
        <circle cx={1660} cy={250} r={330 + wave(t, 1) * 14} fill="#ffbf1f" /><circle cx={1660} cy={250} r={210 + wave(t, 1, 0.2) * 14} fill="#ffad0f" />
        {Array.from({length: 42}, (_, i) => <circle key={i} cx={1370 + (i % 7) * 74} cy={650 + Math.floor(i / 7) * 74} r={9 + 5 * wave(t, 1, (i % 7) * 0.09 + Math.floor(i / 7) * 0.11)} fill="#25284a" opacity={0.85} />)}
        <rect x={176} y={122} width={1120} height={960} rx={26} fill="#25284a" opacity={0.2} /><Page t={t} />
        <ellipse cx={x + 40} cy={y + 50} rx={R + 26} ry={R + 26} fill="#25284a" opacity={0.2} />
        <path d={`M${x + 215} ${y + 235}L${x + 400} ${y + 440}`} stroke="#25284a" strokeWidth={96} strokeLinecap="round" opacity={0.16} transform="translate(30 30)" />
        <g clipPath="url(#ln)"><rect width={W} height={H} fill="#141733" /><g transform={`translate(${x} ${y}) scale(${Z}) translate(${-x} ${-y})`}><Page rev t={t} /></g><circle cx={x} cy={y} r={R} fill="url(#gs)" /><path d={`M${x - 168} ${y - 70}A182 182 0 0 1 ${x - 40} ${y - 178}`} stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.75} /></g>
        <path d={`M${x + 172} ${y + 186}L${x + 216} ${y + 234}`} stroke="#8d94c4" strokeWidth={44} /><path d={`M${x + 222} ${y + 240}L${x + 400} ${y + 436}`} stroke="#25284a" strokeWidth={84} strokeLinecap="round" /><path d={`M${x + 216} ${y + 250}L${x + 376} ${y + 426}`} stroke="#e2433b" strokeWidth={17} strokeLinecap="round" />
        <circle cx={x} cy={y} r={R + 14} fill="none" stroke="#25284a" strokeWidth={36} /><circle cx={x} cy={y} r={R + 18} fill="none" stroke="#8d94c4" strokeWidth={7} strokeDasharray="380 1600" transform={`rotate(-150 ${x} ${y})`} />
      </svg>
    </AbsoluteFill>
  );
};
