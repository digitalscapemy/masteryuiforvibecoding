// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** jam matahari dikelilingi petak tema | bayang berputar menyalakan petak | taman batu | atas | minimal bayang | batu pasir, biru | sudut */
export const U0478SundialMenu: React.FC = () => {
  const t = useT();
  const a = 360 * t, X = 700, Y = 540, TC = ['#ffb38a', '#ffd166', '#8fd3f0', '#5aa9e6', '#f2936b', '#b86fa8', '#3f4a9a', '#232a5c'];
  return (
    <AbsoluteFill style={{background: '#e9dcc4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.35" cy="0.4" r="1" c="#f7edd9,#e9dcc4,#cfbc98" /><RG id="st" cx="0.4" cy="0.35" r="0.8" c="#fbf3e2,#e8d9bb,#c9b48a" /><linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a4522" stopOpacity="0.55" /><stop offset="1" stopColor="#5a4522" stopOpacity="0.1" /></linearGradient><pattern id="pt" width="130" height="130" patternUnits="userSpaceOnUse">{A(24, (i) => <circle key={i} cx={(i * 53) % 130} cy={(i * 37) % 130} r={1.2 + (i % 3)} fill="#8a6f3c" opacity=".14" />)}</pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#pt)" />
        {TC.map((c, i) => { const b = i * 45, on = Math.exp(-Math.pow((((a - b) % 360 + 540) % 360 - 180) / 26, 2)), x = X + 418 * Math.cos(b * TAU / 360), y = Y + 418 * Math.sin(b * TAU / 360); return <g key={i} transform={`translate(${x} ${y}) scale(${1 + 0.16 * on})`}><rect x={-62} y={-62} width={124} height={124} rx={34} fill="#6a5124" opacity={0.28} transform="translate(8 14)" /><rect x={-62} y={-62} width={124} height={124} rx={34} fill={col('#efe4cd', c, 0.35 + 0.65 * on)} />{i < 6 ? <circle r={19 + 4 * on} fill="#fff" opacity={0.9} /> : <path d="M8 -24A24 24 0 1 0 24 8A20 20 0 0 1 8 -24Z" fill="#fff" opacity={0.9} />}{i < 6 && A(8, (j) => <rect key={j} x={-3} y={-38} width={6} height={10} rx={3} fill="#fff" opacity={0.9} transform={`rotate(${j * 45})`} />)}</g>; })}
        <circle cx={X + 16} cy={Y + 26} r={318} fill="#6a5124" opacity={0.28} /><circle cx={X} cy={Y} r={312} fill="url(#st)" /><circle cx={X} cy={Y} r={312} fill="url(#pt)" /><circle cx={X} cy={Y} r={286} fill="none" stroke="#a58a55" strokeWidth={5} opacity={0.6} /><circle cx={X} cy={Y} r={226} fill="none" stroke="#a58a55" strokeWidth={3} opacity={0.5} />{A(48, (i) => <rect key={i} x={-3} y={-282} width={i % 6 ? 4 : 9} height={i % 6 ? 24 : 50} fill="#8a6f3c" opacity={0.65} transform={`translate(${X} ${Y}) rotate(${i * 7.5})`} />)}
        <g transform={`translate(${X} ${Y}) rotate(${a})`}><path d="M-10 -20L300 -7V7L-10 20Z" fill="url(#sh)" /></g>
        <g transform={`translate(${X} ${Y})`}><circle r={46} fill="#b28b3e" /><circle r={40} fill="#e7c46b" /><path d="M-28 26L0 -34L28 26Z" fill="#c99b3f" /><path d="M0 -34L28 26H0Z" fill="#8f6a22" /><circle cy={-6} r={8} fill="#fff3c9" /></g>
      </svg>
    </AbsoluteFill>
  );
};
