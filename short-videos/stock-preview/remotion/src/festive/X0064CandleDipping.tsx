import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const Svg: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const stops = (c: string[]) => c.map((s, i) => { const [k, o, a] = s.split(' '); return <stop key={i} offset={o ?? i / (c.length - 1)} stopColor={k} stopOpacity={a ?? 1} />; });
const LG: React.FC<{id: string; c: string[]; h?: boolean; d?: boolean}> = ({id, c, h, d}) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{stops(c)}</linearGradient>;

const N = 8, X0 = 290;
export const X0064CandleDipping: React.FC = () => {
  const t = useT();

  const d = 0.5 - 0.5 * Math.cos(TAU * 2 * t), y = 150 + d * 300, LV = 640 + 5 * wave(t, 4) * d, bot = y + 110 + 400, sub = Math.max(0, bot - LV), wax = '#f0b84a';
  const surf = `M196 ${LV}` + seq(21).map((i) => `L${196 + i * 41} ${LV + 5 * Math.sin(i * 0.9 - TAU * 4 * t) * (0.3 + d)}`).join('') + 'V930H196Z';
  return (
    <Svg bg="#f6ecd9">
      <defs><LG id="b" c={['#fbf4e4', '#f0dfc0']} /><LG id="wx" c={['#ffd57a', '#e39a2c .5', '#b8701a']} /><LG id="cd" h c={['#e2b264', '#fff3d2 .35', '#f3d08c .65', '#c98f3c']} /><LG id="vt" h c={['#4b565e', '#9aa7af .25', '#6d7a82 .6', '#39434a']} /><LG id="tb" c={['#b98558', '#8a5a36']} /><clipPath id="up"><path d={`M0 0H1300V${LV}H0Z`} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#b)" />
      <g transform="translate(1180 190)"><rect x={-20} y={300} width={720} height={18} rx={4} fill="#b98558" /><path d="M20 318l20 46M660 318l-20 46" stroke="#8a5a36" strokeWidth={9} />{seq(9).map((i) => <g key={i} transform={`translate(${30 + i * 78} 300)`}>{i % 3 === 2 ? <><path d="M-30 0V-66Q-30 -84 -14 -86V-100H14V-86Q30 -84 30 -66V0Z" fill={['#e9b455', '#8fb5a5', '#d98a5a'][i % 3]} opacity={0.9} /><rect x={-17} y={-112} width={34} height={14} rx={4} fill="#8a5a36" /><rect x={-22} y={-54} width={44} height={30} fill="#fff6e2" /></> : <><rect x={-13} y={-120 - (i % 2) * 46} width={26} height={120 + (i % 2) * 46} rx={5} fill={['#f3d08c', '#c9584a', '#7fa99a'][i % 3]} /><path d={`M0 ${-120 - (i % 2) * 46}v-16`} stroke="#6b5038" strokeWidth={3} /></>}</g>)}</g>
      <rect y={930} width={W} height={150} fill="url(#tb)" /><path d="M0 930H1920" stroke="#dcae7c" strokeWidth={5} /><path d="M0 980H1920M0 1030H1920" stroke="#6e4428" strokeWidth={2.5} opacity={0.5} />
      <path d="M150 60V930M1060 60V930" stroke="#8a5a36" strokeWidth={26} /><path d="M163 60V930M1073 60V930" stroke="#c9976a" strokeWidth={5} /><rect x={120} y={50} width={970} height={28} rx={6} fill="#a06c42" /><path d={`M605 78V${y}`} stroke="#6b5038" strokeWidth={6} /><g transform={`translate(605 78) rotate(${d * 540})`}><circle r={34} fill="#7c868e" /><path d="M-26 0H26M0 -26V26" stroke="#434c53" strokeWidth={7} /><circle r={9} fill="#434c53" /></g>
      <rect x={186} y={LV - 10} width={840} height={300} fill="#8a5a1c" opacity={0.35} /><path d={surf} fill="url(#wx)" />
      {seq(N).map((i) => { const x = X0 + i * 90; return <g key={i}><path d={`M${x} ${y + 20}V${y + 120}`} stroke="#fff8e6" strokeWidth={4} /><path d={`M${x - 15} ${y + 128}Q${x} ${y + 92} ${x + 15} ${y + 128}V${bot - 16}Q${x} ${bot + 14} ${x - 15} ${bot - 16}Z`} fill="url(#cd)" opacity={0.28} /><g clipPath="url(#up)"><path d={`M${x - 15} ${y + 128}Q${x} ${y + 92} ${x + 15} ${y + 128}V${bot - 16}Q${x} ${bot + 14} ${x - 15} ${bot - 16}Z`} fill="url(#cd)" /><path d={`M${x - 15} ${bot - 190}V${bot - 16}Q${x} ${bot + 14} ${x + 15} ${bot - 16}V${bot - 190}Z`} fill={wax} opacity={0.35 * (1 - sub / 320)} /></g>{sub > 0 && <ellipse cx={x} cy={LV} rx={22 + 6 * wave(t, 8, i * 0.2)} ry={6} fill="none" stroke="#fff0c0" strokeWidth={3} opacity={0.8} />}
        {(() => { const p = mod(t * 2 + 0.38 - i * 0.02) / 0.42; return p > 0 && p < 1 && bot + p * p * 220 < LV + 4 && <path d={`M${x} ${bot + p * p * 220 - 4}q-8 13 0 20q8 -7 0 -20Z`} fill={wax} />; })()}</g>; })}
      <rect x={210} y={y - 6} width={790} height={30} rx={8} fill="#c9976a" /><rect x={210} y={y - 6} width={790} height={9} rx={4} fill="#e6bd90" />{seq(N).map((i) => <circle key={i} cx={X0 + i * 90} cy={y + 9} r={7} fill="#6b5038" />)}<rect x={136} y={y - 16} width={30} height={50} rx={6} fill="#7c868e" /><rect x={1046} y={y - 16} width={30} height={50} rx={6} fill="#7c868e" /><path d={`M160 ${y + 9}H215M995 ${y + 9}H1050`} stroke="#7c868e" strokeWidth={12} />
      <path d={`M186 720H1026V912Q1026 934 1004 934H208Q186 934 186 912Z`} fill="url(#vt)" /><path d={`M176 ${LV - 46}H190V730H176ZM1022 ${LV - 46}H1036V730H1022Z`} fill="#6d7a82" /><path d="M176 714H1036V738H176Z" fill="#8b989f" /><path d={`M240 760V890`} stroke="#fff" strokeWidth={12} opacity={0.35} strokeLinecap="round" />
      {seq(7).map((i) => { const p = mod(t * 2 + i / 7), x = 260 + i * 118; return <path key={i} d={`M${x} ${LV - 20 - p * 130}q-16 -26 0 -50q16 -24 0 -50`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.35 * Math.sin(p * Math.PI)} />; })}
    </Svg>
  );
};
