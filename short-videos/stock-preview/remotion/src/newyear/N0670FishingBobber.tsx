import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(670);
const MT = (y: number, a: number, s: number) => { const q = mulberry32(s), p = [q() * 6, q() * 6, q() * 6]; return `M0 1080V${y}${Array.from({length: 49}, (_, i) => `L${i * 40} ${(y - a * (0.5 + 0.5 * Math.sin(i * 0.16 + p[0])) * (0.7 + 0.3 * Math.sin(i * 0.43 + p[1])) - 6 * Math.sin(i * 1.7 + p[2])).toFixed(1)}`).join('')}V1080Z`; };
const M = [MT(470, 230, 3), MT(540, 180, 8), MT(590, 110, 14)];
const RD = Array.from({length: 34}, () => [r() * 420 - 40, 180 + r() * 330, r(), r() > 0.6]);
/** Pelampung pancing terapung di tasik berkabus waktu fajar, lukisan dakwat. */
export const N0670FishingBobber: React.FC = () => {
  const t = useT();
  const bite = pulse(t, 0.55, 0.018) + 0.7 * pulse(t, 0.61, 0.014), dip = bite * 46 + wave(t, 3) * 6, tilt = wave(t, 2) * 7 - bite * 12, tip = [1560 - bite * 30, 250 + bite * 70 + wave(t, 1) * 6];
  return (
    <AbsoluteFill style={{background: '#e6e4dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs>{['#8d979c', '#5f6c74', '#3c4850'].map((c, i) => <linearGradient key={i} id={'m' + i} x1="0" y1="0" x2="0" y2="1"><stop offset="0.15" stopColor={c} stopOpacity={0.5 + i * 0.16} /><stop offset="0.52" stopColor="#e6e4dc" stopOpacity="0.1" /></linearGradient>)}<radialGradient id="s"><stop offset="0" stopColor="#e2573f" stopOpacity="0.9" /><stop offset="0.5" stopColor="#e2573f" stopOpacity="0.7" /><stop offset="0.56" stopColor="#e2573f" stopOpacity="0.16" /><stop offset="1" stopColor="#e2573f" stopOpacity="0" /></radialGradient><linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3f1ea" /><stop offset="1" stopColor="#9fadb2" /></linearGradient><radialGradient id="mi"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="#ece9e0" /><circle cx={620} cy={300} r={190} fill="url(#s)" />{M.map((d, i) => <path key={i} d={d} fill={`url(#m${i})`} />)}
<rect y={610} width={W} height={470} fill="url(#wa)" /><ellipse cx={620} cy={720} rx={90} ry={100} fill="#e2573f" opacity={0.16} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${540 - (i % 3) * 20 + wave(t, 3, i * 0.15) * 24} ${640 + i * 26}h${150 + (i % 3) * 30}`} stroke="#e2573f" strokeWidth={6} opacity={0.34 - i * 0.03} strokeLinecap="round" />)}
{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={md(i * 520 + t * 2600, 2600) - 340} cy={600 + (i % 2) * 44} rx={360} ry={46} fill="url(#mi)" />)}
{Array.from({length: 16}, (_, i) => <path key={i} d={`M${(i * 271) % 1900 + wave(t, 1, i * 0.13) * 26} ${690 + i * 24}q50 -8 100 0t100 0`} stroke="#4a5a62" strokeWidth={2 + i * 0.2} fill="none" opacity={0.26} strokeLinecap="round" />)}
<g stroke="#232c32" fill="none" strokeLinecap="round"><path d={`M1960 760Q1800 400 ${tip[0]} ${tip[1]}`} strokeWidth={13} /><path d={`M1960 760Q1800 400 ${tip[0]} ${tip[1]}`} strokeWidth={5} stroke="#8a6f52" /><path d={`M${tip[0]} ${tip[1]}Q${1310} ${640 - bite * 130} 1100 ${700 + dip}`} strokeWidth={3} /></g>
{[0, 1, 2, 3].map((i) => { const u = md(t * 2 + i / 4); return <ellipse key={i} cx={1100} cy={808} rx={40 + u * 330} ry={10 + u * 74} fill="none" stroke="#3c4850" strokeWidth={7 * (1 - u) + 1} opacity={(1 - u) * 0.7} />; })}{(() => { const u = md(t - 0.55); return u < 0.25 && <g opacity={1 - u * 4}><ellipse cx={1100} cy={808} rx={60 + u * 1500} ry={16 + u * 340} fill="none" stroke="#232c32" strokeWidth={9} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={1100 + (i - 3) * (24 + u * 200)} cy={796 - Math.sin(cl(u * 5) * Math.PI) * (90 + (i % 3) * 30)} r={9} fill="#3c4850" />)}</g>; })()}
<clipPath id="u"><rect x={900} y={400} width={400} height={410} /></clipPath><g clipPath="url(#u)"><g transform={`translate(1100 ${790 + dip}) rotate(${tilt})`}><path d="M0 -60V-190" stroke="#232c32" strokeWidth={9} strokeLinecap="round" /><path d="M-7 -190h14v-34h-14z" fill="#e2573f" /><path d="M-54 0C-54 -50 -20 -80 0 -84C20 -80 54 -50 54 0Z" fill="#e2573f" /><path d="M-54 0C-54 40 -24 70 0 76C24 70 54 40 54 0Z" fill="#f7f4ea" /><path d="M-54 0C-54 -50 -20 -80 0 -84C20 -80 54 -50 54 0C54 40 24 70 0 76C-24 70 -54 40 -54 0ZM-54 0H54" stroke="#232c32" strokeWidth={6} fill="none" /><path d="M-34 -26Q-28 -52 -8 -64" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.75} /></g></g><path d={`M1054 ${824}Q1100 ${870 + dip * 0.5} 1146 824`} fill="#e2573f" opacity={0.28} />
<g transform="translate(0 1090)">{RD.map(([x, h, p, k], i) => { const s = wave(t, 2, p) * 12; return <g key={i}><path d={`M${x} 0Q${x + 6} ${-h * 0.6} ${x + 20 + s} ${-h}`} stroke="#232c32" strokeWidth={4 + p * 5} fill="none" strokeLinecap="round" opacity={0.85} />{k ? <path d={`M${x + 20 + s} ${-h}l6 -56`} stroke="#232c32" strokeWidth={15} strokeLinecap="round" /> : <path d={`M${x + 6} ${-h * 0.45}Q${x + 60 + s} ${-h * 0.8} ${x + 120 + s * 1.5} ${-h * 0.6}`} stroke="#3c4850" strokeWidth={6} fill="none" strokeLinecap="round" />}</g>; })}</g>
{[0, 1, 2].map((i) => <path key={i} transform={`translate(${md(i * 110 + t * 2300, 2300) - 200} ${200 + i * 34}) scale(${1 - i * 0.15})`} d={`M-40 ${-12 - wave(t, 10, i * 0.2) * 16}Q-16 -14 0 0Q16 -14 40 ${-12 - wave(t, 10, i * 0.2) * 16}`} stroke="#232c32" strokeWidth={6} fill="none" strokeLinecap="round" />)}
      </svg>
    </AbsoluteFill>
  );
};
