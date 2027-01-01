import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const st = (d: string, c: string, w = 9, k = '15 5') => <path d={d} stroke={c} strokeWidth={w} strokeDasharray={k} fill="none" strokeLinecap="butt" />;
const Fill = ({d, c, c2, id}: any) => <><clipPath id={id}><path d={d} /></clipPath><path d={d} fill={c} /><g clipPath={`url(#${id})`}><path d={Array.from({length: 60}, (_, i) => `M-260 ${-460 + i * 12}l520 -60`).join('')} stroke={c2} strokeWidth={4} strokeDasharray="22 6" /></g><path d={d} fill="none" stroke={c2} strokeWidth={5} strokeDasharray="12 4" /></>;
/** Lemur ekor gelang bersulam duduk sebaris, ekor berbelang berayun bergilir. */
export const N0628LemurTails: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#7b1f5e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="l" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#a42c72" /><path d="M0 3H12M0 9H12" stroke="#8f2263" strokeWidth="3" /><path d="M3 0V12M9 0V12" stroke="#b83b83" strokeWidth="2" opacity="0.6" /></pattern></defs>
<rect width={W} height={H} fill="url(#l)" />
<circle cx={960} cy={400} r={250} fill="#f4b13e" />{Array.from({length: 20}, (_, i) => <circle key={i} cx={960} cy={400} r={12 + i * 12.4} fill="none" stroke={i % 2 ? '#ffd06b' : '#e6952a'} strokeWidth={8} strokeDasharray="20 5" strokeDashoffset={i * 7} />)}{Array.from({length: 32}, (_, i) => <path key={i} d="M0 -272V-326" stroke="#ffd06b" strokeWidth={9} strokeDasharray="14 4" transform={`translate(960 400) rotate(${i * 11.25 + t * 11.25 * 2})`} />)}
{[[120, 1], [1800, -1]].map(([x, s], k) => <g key={k} transform={`translate(${x} 915) scale(${s} 1)`}>{st('M0 0Q20 -300 60 -560', '#2a8f86', 20, '24 6')}{Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${10 + i * 6} ${-120 - i * 52}) rotate(${wave(t, 1, i * 0.07) * 5})`}><path d="M0 0Q60 -70 150 -60Q90 10 0 0Z" fill="#36b3a4" stroke="#1f7a72" strokeWidth={5} strokeDasharray="12 4" /><path d="M0 0Q-60 -60 -130 -40Q-80 20 0 0Z" fill="#2a8f86" stroke="#1f7a72" strokeWidth={5} strokeDasharray="12 4" /></g>)}</g>)}
<path d="M60 872Q960 840 1860 872V950Q960 930 60 950Z" fill="#6b3a24" />{Array.from({length: 7}, (_, i) => <g key={i}>{st(`M64 ${880 + i * 11}Q960 ${850 + i * 11} 1856 ${880 + i * 11}`, i % 2 ? '#9a5a38' : '#814628', 7, '30 7')}</g>)}
{[0, 1, 2, 3, 4].map((n) => { const p = n * 0.12, x = 420 + n * 270, hd = wave(t, 1, p) * 9, N = 13, tail = Array.from({length: N + 1}, (_, i) => { const v = i / N, a = wave(t, 2, p - v * 0.28) * v * 62; return [70 + Math.sin(v * 2.6) * 62 + a, 20 + v * 150 - Math.sin(v * 3.1) * 10]; }); return <g key={n} transform={`translate(${x} 860)`}>
  {tail.slice(0, N).map((q, i) => <path key={i} d={`M${q[0]} ${q[1]}L${tail[i + 1][0]} ${tail[i + 1][1]}`} stroke={i % 2 ? '#20161c' : '#fff6e8'} strokeWidth={38} />)}{tail.slice(0, N).map((q, i) => <path key={'s' + i} d={`M${q[0] - 15} ${q[1] + 3}L${q[0] + 15} ${q[1] + 3}`} stroke={i % 2 ? '#4b3742' : '#d9c8b8'} strokeWidth={3} strokeDasharray="8 3" />)}
  <Fill id={'b' + n} d="M-84 20C-100 -120 -60 -200 0 -206C60 -200 100 -120 84 20Z" c="#a79fb0" c2="#857c92" /><path d="M-40 18C-50 -90 -30 -150 0 -154C30 -150 50 -90 40 18Z" fill="#fff6e8" stroke="#d9c8b8" strokeWidth={5} strokeDasharray="10 4" /><path d="M-60 -120Q-90 -50 -40 -10M60 -120Q90 -50 40 -10" stroke="#857c92" strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M-46 -4v22M-30 0v22M30 0v22M46 -4v22" stroke="#20161c" strokeWidth={9} strokeLinecap="round" />
  <g transform={`translate(0 -232) rotate(${hd})`}><path d="M-74 -40L-96 -112L-30 -78ZM74 -40L96 -112L30 -78Z" fill="#fff6e8" stroke="#857c92" strokeWidth={6} strokeDasharray="10 4" strokeLinejoin="round" /><Fill id={'h' + n} d="M-84 -10C-84 -90 84 -90 84 -10C84 50 30 76 0 76C-30 76 -84 50 -84 -10Z" c="#fff6e8" c2="#dccbbb" /><path d="M-60 -58Q0 -92 60 -58Q0 -44 -60 -58Z" fill="#857c92" />{[-38, 38].map((q) => <g key={q}><circle cx={q} cy={-10} r={28} fill="#20161c" /><circle cx={q} cy={-10} r={17} fill="#f7a428" /><circle cx={q + hd * 0.5} cy={-10} r={9} fill="#20161c" /><circle cx={q + 5} cy={-15} r={4} fill="#fff" /></g>)}<path d="M-20 24Q0 12 20 24Q20 56 0 60Q-20 56 -20 24Z" fill="#4b3742" /><path d="M-14 62q14 12 28 0" stroke="#4b3742" strokeWidth={5} fill="none" /></g></g>; })}
{Array.from({length: 48}, (_, i) => <g key={i} transform={`translate(${i * 41 - 6} 1036)`}><path d="M0 0L20 -26L40 0L20 26Z" fill={i % 2 ? '#f4b13e' : '#36b3a4'} stroke="#fff6e8" strokeWidth={3} strokeDasharray="7 3" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
