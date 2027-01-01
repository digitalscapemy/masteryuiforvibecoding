// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';


const St = ({d, c, s = '#fff', w = 5}) => <g><path d={d} fill="#25303a" opacity={0.25} transform="translate(7 11)" /><path d={d} fill={c} /><path d={d} fill="none" stroke={s} strokeWidth={w * 0.8} strokeDasharray="13 9" opacity={0.75} transform="scale(0.93)" style={{transformBox: 'fill-box', transformOrigin: 'center'}} /></g>;
const r = mulberry32(278), FZ = Array.from({length: 700}, () => [r() * W, r() * H, r() * TAU, r()]);
const Leaf = ({x, y, a, s, c}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 0Q60 -50 190 -10Q80 50 0 0Z" fill="#25303a" opacity={0.2} transform="translate(5 9)" /><path d="M0 0Q60 -50 190 -10Q80 50 0 0Z" fill={c} /><path d="M10 -2Q90 -14 170 -10" stroke="#e7f2d4" strokeWidth={4} strokeDasharray="11 8" fill="none" /></g>;
/** Koala robot memeluk menara antena di pucuk pokok eukaliptus, gaya kain felt. */
export const Z0278KoalaAntenna: React.FC = () => {
  const t = useT();
  const b = wave(t, 3), ear = 6 * wave(t, 3, 0.2), nod = 3 * wave(t, 2), bl = pulse(t, 0.25, 0.012) + pulse(t, 0.7, 0.012) > 0.5;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe0e6" /><stop offset="1" stopColor="#f6d9cf" /></linearGradient></defs><rect width={W} height={H} fill="url(#bg)" />
<St d="M-60 900Q300 700 700 840T1400 800T2000 860V1180H-60Z" c="#a9cfae" /><St d="M-60 1000Q400 860 900 960T2000 940V1180H-60Z" c="#7fb48d" />{[[1480, 190, 1.1, 0], [1180, 330, 0.8, 0.4]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 30 * wave(t, 1, p)} ${y}) scale(${s})`}><St d="M-130 40Q-150 -14 -96 -22Q-74 -84 -12 -60Q46 -96 82 -36Q146 -36 132 40Z" c="#fffaf2" s="#c9b8ae" /></g>)}
{[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1; return [-1, 1].map((s) => <path key={i + '-' + s} d={`M${640 + s * (40 + u * 250) * 0.72} ${150 - (40 + u * 250) * 0.68}A${40 + u * 250} ${40 + u * 250} 0 0 ${s > 0 ? 1 : 0} ${640 + s * (40 + u * 250) * 0.72} ${150 + (40 + u * 250) * 0.68}`} stroke="#ef7d97" strokeWidth={13} strokeDasharray="26 16" fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * u)} />); })}
<g><St d="M596 1100L618 170H662L684 1100Z" c="#8b95a3" s="#eef2f6" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${602 + i * 0.5} ${1000 - i * 78}L${672 - i * 0.6} ${930 - i * 78}M${602 + i * 0.5} ${930 - i * 78}L${672 - i * 0.6} ${1000 - i * 78}`} stroke="#5d6775" strokeWidth={8} />)}<circle cx={640} cy={150} r={34} fill="#25303a" opacity={0.25} transform="translate(6 9)" /><circle cx={640} cy={150} r={34} fill="#ef7d97" /><circle cx={640} cy={150} r={24} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="9 7" /></g>
<path d="M-20 980Q300 900 560 800" stroke="#8a6244" strokeWidth={54} fill="none" strokeLinecap="round" /><path d="M-10 970Q300 890 550 796" stroke="#c79b74" strokeWidth={5} strokeDasharray="16 11" fill="none" /><path d="M1060 1100Q900 960 720 870" stroke="#8a6244" strokeWidth={46} fill="none" strokeLinecap="round" />{[[120, 930, -60, 1], [240, 900, -110, 0.9], [330, 880, -40, 1.1], [60, 960, 40, 1], [400, 870, 60, 0.9], [960, 1000, -60, 1], [860, 930, -20, 1.1], [1010, 1050, 10, 1]].map(([x, y, a, s], i) => <Leaf key={i} x={x} y={y} a={a + 5 * wave(t, 2, i * 0.13)} s={s} c={['#5f9f78', '#7dba86', '#4d8a68'][i % 3]} />)}
<g transform={`translate(720 ${560 + b * 5})`}>
<St d="M-60 170Q-170 190 -176 260Q-130 310 -40 290L60 260Z" c="#7f8a98" />
<St d={`M-70 -40Q-120 200 40 262Q230 250 226 90Q220 -40 90 -90Z`} c="#9aa5b3" /><St d="M30 -20Q-30 140 60 210Q170 200 170 90Q160 10 90 -40Z" c="#e9edf2" s="#aab3bf" /><rect x={64} y={60} width={74} height={56} rx={13} fill="#4b5563" />{[0, 1, 2].map((i) => <rect key={i} x={74 + i * 20} y={72} width={13} height={32} rx={4} fill={pulse(t * 4 % 1, i / 3, 0.2) > 0.4 ? '#8dffb4' : '#6b7787'} />)}
<St d="M120 170Q240 160 250 236Q220 300 110 292Q0 300 -130 268Q-160 236 -120 214Q20 236 120 170Z" c="#7f8a98" />
<g transform={`translate(70 -150) rotate(${nod})`}>{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 168} -60) rotate(${s * ear})`}><circle r={92} fill="#25303a" opacity={0.25} transform="translate(6 10)" /><circle r={92} fill="#8f9aa8" /><circle r={80} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="13 9" opacity={0.75} /><circle r={54} fill="#f5a9b8" /><circle r={44} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="10 8" /></g>)}<St d="M-180 0Q-184 -140 0 -146Q184 -140 180 0Q170 124 0 130Q-170 124 -180 0Z" c="#a9b4c1" />{[-82, 82].map((x) => bl ? <path key={x} d={`M${x - 24} -6h48`} stroke="#25303a" strokeWidth={10} strokeLinecap="round" /> : <g key={x}><circle cx={x} cy={-6} r={27} fill="#25303a" /><circle cx={x + 9} cy={-15} r={9} fill="#fff" /></g>)}<St d="M-40 -14Q-44 -64 0 -66Q44 -64 40 -14Q40 50 0 54Q-40 50 -40 -14Z" c="#3a4450" s="#8b97a5" w={4} /><path d="M-34 78Q0 102 34 78" stroke="#25303a" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={-118} cy={50} r={22} fill="#f5a9b8" opacity={0.85} /><circle cx={118} cy={50} r={22} fill="#f5a9b8" opacity={0.85} /><path d="M0 -146V-190" stroke="#5d6775" strokeWidth={9} /><circle cy={-202} r={17} fill="#ef7d97" /></g>
<St d="M170 -10Q120 60 -40 30Q-170 10 -180 60Q-150 110 -60 106Q110 120 200 60Z" c="#8f9aa8" />{[0, 1, 2].map((i) => <path key={i} d={`M${-168 + i * 20} ${60 + i * 16}l-26 ${6 + i * 3}`} stroke="#4b5563" strokeWidth={11} strokeLinecap="round" />)}</g>
{FZ.map(([x, y, a, o], i) => <path key={i} d={`M${x} ${y}q${Math.cos(a) * 9} ${Math.sin(a) * 9} ${Math.cos(a + 0.9) * 18} ${Math.sin(a + 0.9) * 18}`} stroke={o > 0.5 ? '#fff' : '#25303a'} strokeWidth={1.4} fill="none" opacity={0.15} />)}
    </svg></AbsoluteFill>
  );
};
