import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** jalur filem, setiap petak dunia berbeza | jalur bergerak */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const FW = 420, HH = 330;
const S0: React.FC = () => {
  const t = useT();
const sc = (k: number) => k === 0 ? <><rect width={FW} height={HH} fill="#ffd9a8" /><circle cx={290} cy={110} r={52} fill="#ff8f5a" /><path d="M0 230L120 120L220 220L310 150L420 240V330H0Z" fill="#c76a5a" /><path d="M0 270Q200 220 420 280V330H0Z" fill="#8a3f4a" /></> : k === 1 ? <><rect width={FW} height={HH} fill="#bfe6f2" />{N(3).map((j) => <path key={j} d={`M${-60 - mod(t * (j + 1)) * 80} 330V${200 + j * 42}${N(7).map(() => 'q20 -26 40 0t40 0').join('')}V330Z`} fill={['#7cc3dc', '#3f9cc0', '#1f6f98'][j]} />)}<g transform={`translate(210 ${196 + 7 * wave(t, 3)}) rotate(${5 * wave(t, 3, 0.2)})`}><path d="M-62 0H62L40 34H-40Z" fill="#e8604c" /><path d="M0 -6V-96L52 -10Z" fill="#fff" /><path d="M-6 -6V-80L-42 -10Z" fill="#ffe3b8" /></g></> : k === 2 ? <><rect width={FW} height={HH} fill="#2b2f6b" />{N(16).map((j) => <circle key={j} cx={(j * 83) % 410} cy={(j * 47) % 300} r={3} fill="#fff" opacity={0.4 + 0.5 * wave(t, 2, j * 0.3)} />)}<circle cx={130} cy={210} r={76} fill="#f2b45c" /><ellipse cx={130} cy={210} rx={122} ry={22} fill="none" stroke="#ffe3b0" strokeWidth={11} transform="rotate(-16 130 210)" /><g transform={`translate(${290 + 12 * wave(t, 2)} ${120 + 10 * wave(t, 2, 0.25)}) rotate(38)`}><path d="M0 -62Q34 -20 24 40H-24Q-34 -20 0 -62Z" fill="#fff" /><circle cy={-8} r={12} fill="#7cc3dc" /><path d="M-24 20L-46 52H-18ZM24 20L46 52H18Z" fill="#e8604c" /><path d={`M-14 42L0 ${84 + 12 * wave(t, 12)}L14 42Z`} fill="#ffb02e" /></g></> : k === 3 ? <><rect width={FW} height={HH} fill="#d6f0d8" />{N(7).map((j) => <path key={j} d={`M${j * 66 - 10} 330V180L${j * 66 + 30} ${70 + (j % 3) * 30}L${j * 66 + 70} 180V330Z`} fill={['#3f8f6a', '#5fae7c', '#2f7458'][j % 3]} />)}<path d="M0 290Q210 250 420 295V330H0Z" fill="#8fd08a" /><g transform={`translate(${mod(t * 2) * 560 - 70} 262)`}><path d="M-40 0Q-44 -34 0 -36Q34 -36 44 -10L62 -24L56 2Q30 16 20 10H-30Z" fill="#e8804a" /><path d="M-40 -4Q-80 -20 -74 -46Q-52 -36 -36 -22Z" fill="#fff3e0" /></g></> : k === 4 ? <><rect width={FW} height={HH} fill="#f6c9d8" />{N(4).map((j) => <g key={j}><path d={`M${20 + j * 104} 330V${150 + (j % 2) * 50}h80V330Z`} fill={['#8f6fc0', '#e8789a', '#6f8fd8', '#f2a65a'][j]} />{N(6).map((q) => <rect key={q} x={34 + j * 104 + (q % 2) * 30} y={170 + (j % 2) * 50 + Math.floor(q / 2) * 44} width={20} height={26} fill={cm('#4a3a6a', '#fff0b0', 0.5 + 0.5 * wave(t, 2, (q + j) * 0.23))} />)}</g>)}<circle cx={330} cy={74} r={34} fill="#fff6e6" /></> : <><rect width={FW} height={HH} fill="#8fd6dc" /><path d="M0 330V250Q210 210 420 260V330Z" fill="#f4dca6" />{N(4).map((j) => <path key={j} d={`M${60 + j * 100} 300q${10 + 8 * wave(t, 2, j * 0.2)} -60 0 -120`} stroke={j % 2 ? '#e8604c' : '#3f9a7a'} strokeWidth={18} fill="none" strokeLinecap="round" />)}{N(3).map((j) => <g key={j} transform={`translate(${440 - mod(t * 2 + j / 3) * 520} ${80 + j * 54})`}><path d="M-34 0Q0 -30 34 0Q0 30 -34 0ZM30 0L58 -20V20Z" fill={['#ffb02e', '#fff', '#e8604c'][j]} /><circle cx={-16} cy={-4} r={4} fill="#26384a" /></g>)}</>;
const row = (y: number, d: number, s: number, rot: number, o: number, k: number) => <g key={k} transform={`translate(960 ${y}) rotate(${rot}) scale(${s})`} opacity={o}><path d={`M-1600 -232H1600V232H-1600Z`} fill="#120d18" opacity={0.3} transform="translate(8 20)" /><path d="M-1600 -232H1600V232H-1600Z" fill="#2a2230" />{N(64).map((i) => { const x = mod(i * 52 + d * t * 52 * 48 , 3328) - 1664; return <g key={i}><rect x={x} y={-218} width={30} height={34} rx={7} fill="#f2e6d6" /><rect x={x} y={184} width={30} height={34} rx={7} fill="#f2e6d6" /></g>; })}{N(8).map((i) => { const x = mod(i * 468 + d * t * 468 * 6 + 200, 468 * 6 * 1 + 468 * 2 * 0) ; return i < 6 ? [0, 1].map((c) => { const X = x - 1500 + c * 468 * 6; return X < 1400 ? <g key={`${i}${c}`} transform={`translate(${X} ${-HH / 2})`}><defs><clipPath id={`fs${k}${i}${c}`}><rect width={FW} height={HH} rx={16} /></clipPath></defs><g clipPath={`url(#fs${k}${i}${c})`}>{sc(i % 6)}</g></g> : null; }) : null; })}</g>;
return <>
  <Bg c={['#f7e6ee', '#e9cfe0', '#cfb3d6']} /><circle cx={400} cy={200} r={220} fill="#fff" opacity={0.25} />
  {row(700, -1, 1.06, -4, 1, 0)}<Gr c="#2a2230" o={0.08} n={600} />
</>;
};

export const Z0715FilmStripWorlds: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
