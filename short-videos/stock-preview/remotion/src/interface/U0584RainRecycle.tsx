// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** air hujan bumbung masuk tangki penyejuk | hujan jatuh, paras tangki, pam | bangunan | keratan rentas | infografik | biru, hijau | kanan */
export const U0584RainRecycle: React.FC = () => {
  const t = useT();
  const tk = 842 + 26 * wave(t, 1), sf = (x) => tk + 6 * Math.sin(TAU * (x / 220 - t * 3)), PI = (d, c0, c1, v, k) => <g key={k} fill="none" strokeLinejoin="round"><path d={d} stroke="#1d4f5f" strokeWidth={38} /><path d={d} stroke={c0} strokeWidth={26} /><path d={d} stroke={c1} strokeWidth={10} strokeDasharray="26 40" strokeDashoffset={-66 * v * t} strokeLinecap="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#e6f4ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="wt" c="#5fc4ea,#2382b8" /><LG id="sk" c="#cfe6ea,#eaf6f0" /></defs><rect width={W} height={H} fill="url(#sk)" />
        {[[260, 130, 1.25], [660, 90, 1.5], [1060, 140, 1.2]].map(([x, y, s], i) => <path key={i} d="M-120 30a34 34 0 0 1 8 -66a62 62 0 0 1 114 -16a46 46 0 0 1 72 40a26 26 0 0 1 -4 42Z" fill={['#9db8c4', '#87a5b4', '#9db8c4'][i]} transform={`translate(${x + 18 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} />)}
        {A(54, (i) => { const r = mulberry32(i + 6), x = 130 + r() * 1040, yb = x < 250 || x > 1060 ? 606 : 330 + Math.abs(x - 655) * 0.0 + (x < 655 ? (655 - x) : (x - 655)) * 0.2, u = fr(r() + t * (5 + i % 3)); return <path key={i} d={`M${x} ${190 + (yb - 200) * u - 0}v26`} stroke="#3f9fd0" strokeWidth={5} strokeLinecap="round" opacity={Math.min(1, u * 8, (1 - u) * 12)} />; })}
        <path d="M0 620H1920V1080H0Z" fill="#b98a5c" /><path d="M0 620H1920V652H0Z" fill="#6fb36a" />{A(40, (i) => { const r = mulberry32(i + 8); return <ellipse key={i} cx={r() * W} cy={690 + r() * 370} rx={8 + r() * 15} ry={6 + r() * 7} fill="#9c7046" />; })}
        <path d="M270 410H1040V622H270Z" fill="#f6fbf8" stroke="#1d4f5f" strokeWidth={10} /><path d="M236 420L655 322L1074 420V442H236Z" fill="#3f8f6c" stroke="#1d4f5f" strokeWidth={10} strokeLinejoin="round" />{[0, 1].map((s) => A(5, (i) => { const u = fr(i / 5 + t * 3); return <circle key={`${s}${i}`} cx={655 + (s ? 1 : -1) * 400 * u} cy={324 + 94 * u} r={7} fill="#bfe8fa" opacity={Math.min(1, u * 6)} />; }))}<path d="M1052 428h52v26h-52ZM206 428h52v26h-52Z" fill="#1d4f5f" />
        {A(6, (j) => <g key={j} transform={`translate(${470 + j * 88} 466)`}><rect width={72} height={150} rx={6} fill="#1f4454" />{A(6, (i) => <g key={i}><rect x={7} y={8 + i * 23} width={58} height={16} rx={3} fill="#3c7388" /><circle cx={42} cy={16 + i * 23} r={4} fill="#9ff0b8" opacity={0.3 + 0.7 * Math.max(0, wave(t, 2 + i % 3, (i * 3 + j) * 0.19))} /><circle cx={55} cy={16 + i * 23} r={4} fill="#ffd26a" opacity={0.3 + 0.7 * Math.max(0, wave(t, 3 + j % 2, (i + j * 5) * 0.13))} /></g>)}</g>)}
        {PI('M1078 440V700H930V790', '#5fc4ea', '#e6f8ff', 8, 1)}{PI('M232 440V700H500V790', '#5fc4ea', '#e6f8ff', 8, 2)}
        <rect x={380} y={770} width={700} height={250} rx={26} fill="#1d4f5f" /><rect x={398} y={788} width={664} height={214} rx={16} fill="#d9eef2" /><path d={`M398 ${sf(398)}` + A(34, (i) => `L${398 + (i + 1) * 664 / 34} ${sf(398 + (i + 1) * 664 / 34).toFixed(1)}`).join('') + 'V986Q1062 1002 1046 1002H414Q398 1002 398 986Z'} fill="url(#wt)" />{[500, 930].map((x) => <path key={x} d={`M${x - 11} 790H${x + 11}V${tk}H${x - 11}Z`} fill="#5fc4ea" opacity={0.9} />)}{[0, 1, 2, 3, 4, 5].map((i) => { const u = fr(t * 2 + i / 6); return <circle key={i} cx={[480, 520, 910, 950, 700, 760][i]} cy={980 - 100 * u} r={6 + (i % 3) * 3} fill="#d6f3ff" opacity={0.8 * Math.sin(Math.PI * u)} />; })}<g>{A(5, (i) => <path key={i} d={`M${640 + i * 30} 800V990`} stroke="#3f8f6c" strokeWidth={9} strokeDasharray="12 8" opacity={0.7} />)}</g>
        {PI('M398 930H150V510H300', '#5fd08f', '#eafff0', 8, 3)}<g transform="translate(150 760)"><circle r={60} fill="#1d4f5f" /><circle r={46} fill="#eafff0" /><g transform={`rotate(${360 * 5 * t})`}>{[0, 1, 2, 3].map((i) => <path key={i} d="M0 0Q26 -6 26 -38Q0 -40 0 0Z" fill="#3f8f6c" transform={`rotate(${i * 90})`} />)}</g><circle r={9} fill="#1d4f5f" /></g>
        <g transform="translate(372 530)"><rect x={-72} y={-84} width={144} height={170} rx={12} fill="#3f8f6c" stroke="#1d4f5f" strokeWidth={8} /><path d={'M-52 -62' + A(7, (i) => `H${i % 2 ? -52 : 52}v20`).join('')} stroke="#bdf5cf" strokeWidth={9} fill="none" strokeLinejoin="round" strokeDasharray="30 12" strokeDashoffset={-42 * 8 * t} /></g>{[[1180, 620, 1], [1330, 624, 1.3], [60, 622, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${2 * wave(t, 2, i * 0.3)})`}><rect x={-6} y={-50} width={12} height={54} fill="#7a5434" /><circle cy={-92} r={50} fill="#4f9f6a" /><circle cx={-14} cy={-104} r={26} fill="#6fbd80" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
