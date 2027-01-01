import React, {useMemo} from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0356IrisMarsh: React.FC = () => {
  const t = useT();
  const gold = useMemo(() => { const r = mulberry32(61); return R(12).map((i) => R(7).map((j) => <rect key={`${i}${j}`} x={i * 160} y={j * 155} width={160} height={155} fill={mix('#d9ab45', '#f3d585', r())} stroke="#b98a2c" strokeOpacity={0.35} strokeWidth={2} />)); }, []);
  const pl = useMemo(() => { const r = mulberry32(18); return R(30).map((i) => ({x: 20 + i * 66 + r() * 26, h: 330 + r() * 250 - Math.abs(Math.sin(i * 0.6)) * 80, f: r(), c: Math.floor(r() * 3), s: 0.8 + r() * 0.35})); }, []);
  const Ir = ({k, c}: {k: number; c: number}) => { const C = [['#4a3fb0', '#7a6fe0', '#2c2478'], ['#6a4fc0', '#a08cf0', '#443088'], ['#3a5ac4', '#7f9cf2', '#22387c']][c]; return <g>{[-1, 1].map((m) => <path key={m} d={`M0 0C${m * 30} -26 ${m * (96 + k * 8)} -18 ${m * (106 + k * 8)} ${30 + k * 10}C${m * (96 + k * 6)} ${74 + k * 9} ${m * 48} 60 0 6Z`} fill={C[0]} stroke={C[2]} strokeWidth={3} />)}<path d={`M0 0C-44 20 -52 ${80 + k * 8} -10 ${108 + k * 10}C4 ${114 + k * 10} 16 ${112 + k * 10} 26 ${100 + k * 8}C58 66 40 18 0 0Z`} fill={C[1]} stroke={C[2]} strokeWidth={3} /><path d={`M0 10C-9 36 -8 60 2 ${84 + k * 8}C10 60 10 36 0 10Z`} fill="#ffe28a" />{[-1, 1].map((m) => <path key={m} d={`M${m * 16} 4Q${m * 60} 6 ${m * 84} 36`} stroke="#ffe28a" strokeWidth={7} strokeLinecap="round" fill="none" />)}{[-1, 1, 0].map((m) => <path key={m} d={`M0 4C${m * 34 - 24} -30 ${m * 44 - 20} -84 ${m * 34} ${-108 - k * 5}C${m * 44 + 20} -84 ${m * 34 + 24} -30 0 4Z`} fill={m ? C[0] : C[1]} stroke={C[2]} strokeWidth={3} />)}</g>; };
  return (
    <Svg bg="#e6bd5c">
      {gold}<path d={`M${-500 + fr(t) * 2900} 0h340l-460 1080h-340Z`} fill="#fff6d0" opacity={0.3} />
      <path d={`M0 820C260 ${770 + wave(t, 1) * 6} 420 900 700 850S1160 760 1400 830S1760 890 1920 830V1080H0Z`} fill="#1f3f78" />{R(7).map((i) => <path key={i} d={`M-400 ${872 + i * 32}` + R(13).map(() => `c60 -26 100 -26 130 0s-40 26 -56 4c40 20 90 14 116 -4`).join('')} transform={`translate(${((i % 2 ? 1 : -1) * t + 1) * 190 - 190} 0)`} stroke={i % 2 ? '#5f8cc9' : '#e3bd62'} strokeWidth={4.5} fill="none" opacity={0.8} />)}
      {pl.map((p, i) => <g key={i}>{R(4).map((j) => { const a = (j - 1.5) * 9 + wave(t, 1, i * 0.06 + j * 0.05) * 3, h = p.h * (1.06 - j * 0.07); return <path key={j} d={`M-15 0C-19 ${-h * 0.5} -7 ${-h * 0.86} 4 ${-h}C12 ${-h * 0.8} 19 ${-h * 0.4} 15 0Z`} transform={`translate(${p.x + (j - 1.5) * 17} ${930 + (i % 3) * 30}) rotate(${a})`} fill={['#2f7a54', '#1f5f48', '#4f9a62', '#174a3c'][(i + j) % 4]} />; })}</g>)}
      {pl.map((p, i) => { const sw = wave(t, 1, i * 0.06) * 15, yb = 930 + (i % 3) * 30, yt = yb - p.h * 1.06; return p.f > 0.24 ? <g key={i}><path d={`M${p.x} ${yb}Q${p.x - 4} ${(yb + yt) / 2} ${p.x + sw} ${yt}`} stroke="#3f8a5a" strokeWidth={10} fill="none" /><g transform={`translate(${p.x + sw} ${yt}) rotate(${sw * 0.5}) scale(${p.s * 0.95})`}>{p.f > 0.9 ? <path d="M0 16C-24 0 -16 -70 0 -100C16 -70 24 0 0 16Z" fill="#3a2f98" stroke="#1c1660" strokeWidth={3} /> : <Ir k={wave(t, 2, i * 0.11)} c={p.c} />}<path d="M-13 30C-10 8 10 8 13 30Z" fill="#3f8a5a" /></g></g> : null; })}
      {R(5).map((i) => <g key={i}><path d={`M${(i + 1) * 320} 0V1080`} stroke="#7a5418" strokeWidth={7} opacity={0.55} /><path d={`M${(i + 1) * 320 + 6} 0V1080`} stroke="#fff3c4" strokeWidth={4} opacity={0.5} /><path d={`M${i * 320 + (i % 2) * 320} 0h${i % 2 ? -46 : 46}v1080h${i % 2 ? 46 : -46}Z`} fill="#5f3c0c" opacity={0.1} /></g>)}
      <rect x={10} y={10} width={1900} height={1060} fill="none" stroke="#2c1a1c" strokeWidth={22} /><rect x={28} y={28} width={1864} height={1024} fill="none" stroke="#a8782c" strokeWidth={5} />
    </Svg>
  );
};
