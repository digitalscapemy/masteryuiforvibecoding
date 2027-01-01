import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** belon separuh bulatan dan garis | bentuk berputar suku pusingan | poster | hadapan | bauhaus | merah, biru, kuning, krem | kanan */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
const md = (v: number) => ((v % 1) + 1) % 1;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const q = (t: number, o: number) => { const u = md(t + o) * 4, i = Math.floor(u); return (i + seg(u - i, 0.3, 0.8)) * 90; };
const Half: React.FC<{x: number; y: number; r: number; a: number; c: string; d: string}> = ({x, y, r, a, c, d}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}Z`} fill={c} /><path d={`M0 ${-r}A${r} ${r} 0 0 0 0 ${r}Z`} fill={d} /></g>;

export const C0236BauhausBalloons: React.FC = () => {
  const t = useT();
const R = '#d93a2b', B = '#1f4fa0', Y = '#f2b61f', K = '#1c1a1a', G = '#dcd2bf';
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#f2e9d8" /><rect x={0} y={0} width={360} height={H} fill={Y} /><rect x={360} y={760} width={760} height={320} fill={B} /><rect x={1120} y={0} width={18} height={H} fill={K} />
    <g stroke={K} strokeWidth={9} fill="none"><path d={`M360 590V1080M730 660L560 1080M940 470L1120 1080`} /></g>
    <Half x={360} y={360} r={230} a={q(t, 0)} c={R} d={K} /><circle cx={360} cy={360} r={96} fill="#f2e9d8" /><g transform={`rotate(${-q(t, 0.1)} 360 360)`}><path d="M360 264A96 96 0 0 1 456 360H360Z" fill={B} /></g>
    <Half x={730} y={500} r={160} a={-q(t, 0.06) + 90} c={B} d="#f2e9d8" /><circle cx={730} cy={500} r={160} fill="none" stroke={K} strokeWidth={9} />
    <Half x={940} y={270} r={200} a={q(t, 0.13) + 45} c={Y} d={R} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${940 - 200} ${270}A200 200 0 0 1 ${940 + 200} 270`} stroke="#f2e9d8" strokeWidth={8} fill="none" transform={`rotate(${q(t, 0.13) - 45} 940 270) translate(940 270) scale(${0.25 + i * 0.2}) translate(-940 -270)`} />)}
    <path d="M330 590h60l-30 -34ZM706 672h48l-24 -28ZM912 484h56l-28 -32Z" fill={K} />
    {Array.from({length: 5}, (_, i) => <rect key={i} x={430 + i * 128} y={850} width={84} height={84} fill={i % 2 ? Y : R} transform={`rotate(${q(t, i * 0.05)} ${472 + i * 128} 892)`} />)}{Array.from({length: 5}, (_, i) => <circle key={i} cx={472 + i * 128} cy={892} r={26} fill={i % 2 ? K : '#f2e9d8'} />)}
    <g transform={`rotate(${q(t, 0.2)} 180 880)`}><path d="M60 880H300M180 760V1000" stroke={K} strokeWidth={34} /></g><circle cx={180} cy={880} r={46} fill={R} />
    <g fill={G}>{Array.from({length: 24}, (_, i) => <rect key={i} x={1210 + (i % 12) * 54} y={i < 12 ? 950 : 1000} width={26 + 14 * (1 + wave(t, 2, i / 12)) / 2} height={12} />)}</g><circle cx={1800} cy={130} r={54} fill={R} /><path d={`M1800 130V76A54 54 0 0 1 1800 184Z`} fill={K} transform={`rotate(${q(t, 0.3)} 1800 130)`} />
  </Svg></AbsoluteFill>;
};
