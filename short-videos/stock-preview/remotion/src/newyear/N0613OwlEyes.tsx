import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number, m = 1) => ((v % m) + m) % m;
const FE = Array.from({length: 11}, (_, j) => Array.from({length: 15}, (_, i) => [i * 76 + (j % 2) * 38 - 560, j * 62 + 250])).flat().filter(([x, y]) => Math.abs(x) < 400 - (y - 250) * 0.1 - Math.max(0, 420 - y) * 0.55);
const Burst = ({u, c, R}: any) => <g opacity={cl((1 - u) * 1.6)}>{Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, q = R * (1 - (1 - u) ** 3), p = q * (0.35 + 0.5 * u); return <path key={i} d={`M${Math.cos(a) * p} ${Math.sin(a) * p + u * u * 20}L${Math.cos(a) * q} ${Math.sin(a) * q + u * u * 24}`} stroke={c} strokeWidth={7 * (1 - u) + 2} strokeLinecap="round" />; })}</g>;
/** Burung hantu cukilan kayu memusingkan kepala, bunga api terpantul dalam mata besarnya. */
export const N0613OwlEyes: React.FC = () => {
  const t = useT();
  const turn = Math.tanh(2.6 * wave(t, 1)) * 13, blink = Math.max(pulse(t, 0.28, 0.012), pulse(t, 0.78, 0.012));
  return (
    <AbsoluteFill style={{background: '#11141c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
{Array.from({length: 54}, (_, i) => <path key={i} d={`M0 ${i * 20 + 8}Q480 ${i * 20 - 14 + (i % 3) * 8} 960 ${i * 20 + 6}T1920 ${i * 20 + 4}`} stroke="#2a3142" strokeWidth={2 + (i % 4) * 1.5} fill="none" />)}
<circle cx={1560} cy={230} r={110} fill="#f2c14e" /><path d="M1470 190H1640M1460 222H1664M1464 254H1656M1480 286H1640" stroke="#11141c" strokeWidth={5} opacity={0.5} />
{[[330, 260, 0, '#f2c14e', 220], [250, 640, 0.35, '#f5efe0', 170], [1650, 620, 0.65, '#e8863a', 200]].map(([x, y, p, c, R]: any, i) => <g key={i} transform={`translate(${x} ${y})`}><Burst u={md(t * 2 + p)} c={c} R={R} /></g>)}
<g transform="translate(960 90)"><path d="M-420 560C-430 380 -330 250 0 250C330 250 430 380 420 560C410 800 300 960 0 980C-300 960 -410 800 -420 560Z" fill="#1b1f2b" stroke="#f5efe0" strokeWidth={8} />
  {FE.map(([x, y], i) => { const b = 1 + 0.06 * wave(t, 2, y / 900); return <g key={i} transform={`translate(${x} ${y + 60}) scale(${b})`}><path d="M-34 -30Q-34 34 0 40Q34 34 34 -30" fill={i % 5 ? '#1b1f2b' : '#c98a2b'} stroke="#f5efe0" strokeWidth={5} /><path d="M0 -22V26M-14 -20V14M14 -20V14" stroke="#f5efe0" strokeWidth={3} /></g>; })}
  <g transform={`rotate(${turn} 0 260) translate(${turn * 3} 0)`}><path d="M-380 60L-430 -90L-250 -20Q0 -80 250 -20L430 -90L380 60C440 200 400 400 0 440C-400 400 -440 200 -380 60Z" fill="#1b1f2b" stroke="#f5efe0" strokeWidth={9} strokeLinejoin="round" />{Array.from({length: 30}, (_, i) => { const x = -350 + i * 24; return <path key={i} d={`M${x} ${30 + Math.abs(x) * 0.03}q${x * 0.03} 20 ${x * 0.05} 44`} stroke="#c98a2b" strokeWidth={6} strokeLinecap="round" />; })}
    {[-190, 190].map((x, i) => <g key={x} transform={`translate(${x} 190)`}>{Array.from({length: 36}, (_, k) => <path key={k} d="M0 -158V-188" stroke="#f5efe0" strokeWidth={6} transform={`rotate(${k * 10})`} />)}<circle r={156} fill="#f2c14e" stroke="#f5efe0" strokeWidth={8} /><circle r={120} fill="#0a0c12" /><clipPath id={'c' + i}><circle r={118} /></clipPath><g clipPath={`url(#c${i})`}><g transform="translate(-30 -20)"><Burst u={md(t * 2 + 0.1)} c="#f2c14e" R={80} /></g><g transform="translate(44 30)"><Burst u={md(t * 2 + 0.6)} c="#ff7d4a" R={66} /></g><g transform="translate(6 -56)"><Burst u={md(t * 2 + 0.35)} c="#8fd8e8" R={54} /></g></g><circle cx={-46} cy={-52} r={17} fill="#fff" />
      <g><clipPath id={'k' + i}><circle r={160} /></clipPath><rect clipPath={`url(#k${i})`} x={-164} y={-164} width={328} height={328 * blink} fill="#c98a2b" /></g></g>)}
    <path d="M-44 250L0 220L44 250L0 356Z" fill="#e8863a" stroke="#f5efe0" strokeWidth={6} strokeLinejoin="round" /></g></g>
<path d="M-20 980Q500 930 1000 968T1940 940V1080H-20Z" fill="#3a2a1a" stroke="#f5efe0" strokeWidth={7} />{Array.from({length: 8}, (_, i) => <path key={i} d={`M-20 ${1000 + i * 12}Q500 ${960 + i * 13} 1000 ${990 + i * 12}T1940 ${966 + i * 13}`} stroke="#c98a2b" strokeWidth={3} fill="none" />)}{[810, 870, 1050, 1110].map((x) => <path key={x} d={`M${x} 950q-10 50 6 74q20 0 22 -74z`} fill="#e8863a" stroke="#f5efe0" strokeWidth={5} />)}
      </svg>
    </AbsoluteFill>
  );
};
