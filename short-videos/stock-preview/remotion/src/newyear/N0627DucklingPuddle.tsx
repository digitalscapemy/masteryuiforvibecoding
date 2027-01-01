import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const r = mulberry32(627);
const HAT = (c: string) => Array.from({length: 1}, () => c);
const scr = (x: number, y: number, w: number, h: number, n: number, s: number) => { const q = mulberry32(s); return `M${Array.from({length: n}, (_, i) => `${(x + (i % 2 ? w : 0) + q() * 14 - 7).toFixed(0)} ${(y + (h * i) / n + q() * 6).toFixed(0)}`).join('L')}`; };
const RAIN = Array.from({length: 60}, () => [r() * W, r(), 30 + r() * 40]);
const BT = ['#e84b4b', '#3b82d6', '#32a862', '#f08a24', '#9b5fd0'];
const Duck = ({t, p, s, mum, c}: any) => { const st = wave(t, 8, p), b = Math.abs(st) * 10; return <g transform={`scale(${s})`}>{[1, -1].map((k) => <g key={k} transform={`translate(${k * 22} ${-4 - Math.max(0, st * k) * 26}) rotate(${-st * k * 12})`}><path d="M0 -46V-16" stroke="#e98a1f" strokeWidth={13} strokeLinecap="round" /><path d="M-18 -34H16V-14Q46 -12 46 8H-18Z" fill={c} stroke="#2a2a2a" strokeWidth={4} strokeLinejoin="round" /><path d="M-12 -24H10M-12 0H38" stroke="#fff" strokeWidth={5} opacity={0.6} /></g>)}
  <g transform={`translate(0 ${-b}) rotate(${st * 3})`} strokeLinejoin="round"><path d="M-116 -130Q-110 -40 -10 -36Q90 -38 92 -110Q92 -140 62 -150C80 -240 -10 -262 -22 -190Q-24 -160 -10 -146Q-70 -130 -116 -160Z" fill={mum ? '#fffdf5' : '#ffd93b'} stroke="#2a2a2a" strokeWidth={5} /><path d={mum ? 'M-90 -100Q-20 -60 60 -84M-84 -84Q-20 -48 50 -66M-10 -200Q20 -230 48 -200M-4 -180Q20 -206 52 -180' : 'M-92 -116L-60 -60L-40 -120L-10 -52L10 -126L40 -56L66 -130M-10 -210L14 -170L26 -226L46 -176'} stroke={mum ? '#d6cfbb' : '#f2a71b'} strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M-54 -116Q${-20} ${-60 + wave(t, 8, p) * 10} 30 -92Q10 -130 -54 -116Z`} fill={mum ? '#efe8d6' : '#ffc21f'} stroke="#2a2a2a" strokeWidth={5} /><path d={`M58 -208Q104 ${-212 - 0} 112 -194Q96 -178 56 -182Z`} fill="#f58220" stroke="#2a2a2a" strokeWidth={4} /><circle cx={34} cy={-208} r={7.5} fill="#2a2a2a" /><path d="M-38 -224Q12 -284 66 -226Z" fill={c} stroke="#2a2a2a" strokeWidth={5} /><path d="M-56 -222H84" stroke={c} strokeWidth={15} strokeLinecap="round" /></g></g>; };
/** Anak itik berbut hujan mengikut ibu melalui lopak air, lukisan krayon. */
export const N0627DucklingPuddle: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#fdf8ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#fdf8ec" /><path d={scr(-20, -20, 1960, 640, 74, 1)} stroke="#a9cdea" strokeWidth={15} fill="none" opacity={0.6} /><path d={scr(-20, 720, 1960, 380, 46, 2)} stroke="#b9b3a6" strokeWidth={17} fill="none" opacity={0.7} />
{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${md(i * 560 - t * 2240, 2240) - 300} 0)`}><path d="M0 720V420L120 310L240 420V720Z" fill={['#f7b7a3', '#ffe29a', '#b9dfc0', '#d7c4ec'][i]} stroke="#2a2a2a" strokeWidth={6} /><path d={scr(10, 440, 218, 270, 22, i + 9)} stroke="#fff" strokeWidth={8} fill="none" opacity={0.45} /><path d="M-20 430L120 300L260 430" stroke={['#c6473f', '#d98a1f', '#3c8f5c', '#7d57b0'][i]} strokeWidth={26} fill="none" strokeLinecap="round" /><rect x={40} y={480} width={60} height={70} fill="#fff6c9" stroke="#2a2a2a" strokeWidth={5} /><rect x={140} y={560} width={62} height={160} fill="#8a5a3a" stroke="#2a2a2a" strokeWidth={5} /><path d="M70 480v70M40 515h60" stroke="#2a2a2a" strokeWidth={4} /><path d="M380 720V500" stroke="#7a5233" strokeWidth={20} /><path d="M310 500q-20 -120 70 -130q96 10 70 130q-70 40 -140 0z" fill="#8fc46a" stroke="#2a2a2a" strokeWidth={6} /></g>)}
<path d="M-10 722H1930" stroke="#2a2a2a" strokeWidth={7} />
{[0, 1, 2].map((i) => <g key={i} transform={`translate(${md(i * 900 - t * 2700, 2700) - 420} 905)`}><ellipse rx={330} ry={54} fill="#7db8e6" stroke="#2a2a2a" strokeWidth={6} /><path d="M-240 -10Q-120 -34 0 -14T230 -12M-180 16Q-40 -6 180 18" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} /></g>)}
{[1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${1290 - i * 270} ${916 + (i % 2) * 12})`}><Duck t={t} p={i * 0.19} s={0.94} c={BT[i]} />{[-1, 1].map((k) => { const u = md(t * 16 + i * 0.38 + (k > 0 ? 0.5 : 0)); return <g key={k} opacity={1 - u}>{[-1, 0, 1].map((q) => <path key={q} d={`M${k * 22 + q * (30 + u * 40)} ${6 - Math.sin(u * Math.PI) * 44}v-15`} stroke="#3b8fd6" strokeWidth={9} strokeLinecap="round" />)}</g>; })}</g>)}
<g transform="translate(1440 920)"><Duck t={t} p={0} s={1.7} mum c={BT[0]} /></g>
{RAIN.map(([x, p, l], i) => { const u = md(p + t * 6); return <path key={i} d={`M${x - u * 120} ${u * 1180 - 60}l-${l * 0.14} ${l}`} stroke="#5b9fd8" strokeWidth={6} strokeLinecap="round" opacity={0.7} />; })}
      </svg>
    </AbsoluteFill>
  );
};
