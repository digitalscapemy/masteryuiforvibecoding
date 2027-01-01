// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** stesen data modular di orbit | modul berputar, panel suria, Bumi bergerak | orbit | tiga suku | render licin | putih, biru | kiri */
export const U0554OrbitHall: React.FC = () => {
  const t = useT();
  const X = 1260, Y = 430, a = 360 * t / 6, q = (i) => i * 60;
  return (
    <AbsoluteFill style={{background: '#03060f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="sp" cx="0.65" cy="0.35" r="0.9" c="#16264c,#070d1e,#03060f" /><RG id="er" cx="0.5" cy="0.06" r="0.98" c="#a8e2ff,#3f93dc,#1b55a8,#0b2557" /><RG id="at" cx="0.5" cy="0.5" r="0.5" c="#5fb8ff00,#5fb8ff00,#5fb8ff00,#5fb8ff00,#7fd0ffaa,#7fd0ff00" /><LG id="md" c="#ffffff,#d5dde8,#8794a8,#566378" /><LG id="pn" d c="#2f6fd8,#12306e,#3f8ff0" /><RG id="hb" cx="0.35" cy="0.3" r="0.9" c="#ffffff,#c3cedb,#5f6c80" /><clipPath id="e"><circle cx={700} cy={1900} r={1180} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#sp)" />{A(130, (i) => { const r = mulberry32(i + 2); return <circle key={i} cx={r() * W} cy={r() * 860} r={0.8 + r() * 2} fill="#fff" opacity={0.35 + 0.45 * (0.5 + 0.5 * wave(t, 1 + (i % 3), r()))} />; })}
        <circle cx={700} cy={1900} r={1300} fill="url(#at)" /><circle cx={700} cy={1900} r={1180} fill="url(#er)" /><g clipPath="url(#e)">{A(8, (i) => <g key={i} transform={`rotate(${i * 45 + 45 * t} 700 1900)`}>{i % 1 === 0 && <><path d={`M640 742Q720 726 790 760Q850 800 790 840Q700 880 640 830Q600 780 640 742Z`} fill="#4fae7c" opacity={0.65} /><path d="M820 860Q880 850 900 890Q880 930 830 910Z" fill="#4fae7c" opacity={0.5} /><path d="M420 770Q560 740 700 776M500 812Q600 796 690 820" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.5} /></>}</g>)}</g>
        <g transform={`translate(${X} ${Y + 10 * wave(t, 1)}) rotate(-14)`}>
          <rect x={-560} y={-13} width={1120} height={26} rx={8} fill="url(#md)" />{[-1, 1].map((s) => [0, 1].map((j) => <g key={`${s}${j}`} transform={`translate(${s * (380 + j * 128)} 0)`}>{[-1, 1].map((v) => <g key={v} transform={`translate(0 ${v * 150}) scale(${0.72 + 0.16 * wave(t, 1, j * 0.1)} 1)`}><rect x={-54} y={-122} width={108} height={244} rx={6} fill="url(#pn)" stroke="#c3cedb" strokeWidth={4} />{A(5, (k) => <path key={k} d={`M-54 ${-82 + k * 41}H54`} stroke="#8fb8f0" strokeWidth={2.5} opacity={0.7} />)}<path d="M-18 -122V122M18 -122V122" stroke="#8fb8f0" strokeWidth={2.5} opacity={0.7} /><path d="M-54 -122L10 -122L-54 20Z" fill="#fff" opacity={0.12 + 0.1 * wave(t, 1, j * 0.1)} /></g>)}</g>))}
          <g transform={`rotate(${a})`}>{A(6, (i) => <g key={i} transform={`rotate(${q(i)})`}><rect x={-10} y={-160} width={20} height={110} fill="#8794a8" /><g transform="translate(0 -206)"><rect x={-82} y={-46} width={164} height={92} rx={22} fill="url(#md)" /><rect x={-82} y={-46} width={164} height={92} rx={22} fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.6} />{A(4, (j) => <rect key={j} x={-66 + j * 34} y={-22} width={26} height={40} rx={6} fill="#14213c" />)}{A(8, (j) => <circle key={j} cx={-53 + (j % 4) * 34} cy={-10 + Math.floor(j / 4) * 16} r={4.5} fill={j % 3 ? '#6fffc0' : '#6fc8ff'} opacity={0.35 + 0.65 * Math.max(0, wave(t, 2 + (j % 3), j * 0.27))} />)}<rect x={-60} y={28} width={120} height={7} rx={3} fill="#3f8ff0" opacity={0.8} /></g></g>)}<circle r={212} fill="none" stroke="#8794a8" strokeWidth={11} opacity={0.55} /></g>
          <circle r={82} fill="url(#hb)" /><circle r={54} fill="#14213c" /><circle r={38} fill="#3f8ff0" opacity={0.7 + 0.3 * wave(t, 2)} /><circle cx={-12} cy={-14} r={11} fill="#fff" opacity={0.7} /></g>
      </svg>
    </AbsoluteFill>
  );
};
