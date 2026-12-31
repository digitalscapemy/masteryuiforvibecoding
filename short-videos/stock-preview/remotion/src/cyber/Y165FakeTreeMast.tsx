import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Storybook: menara sel palsu menyamar pokok pain di hutan berkabus; denyut merah membocorkan rahsianya. */
const r0 = mulberry32(165);
const Pine: React.FC<{x: number; y: number; s: number; c: string; l: string; k: string; t: number; p: number}> = ({x, y, s, c, l, k, t, p}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, p) * 0.9})`}><path d="M-13 0L-7 -150H7L13 0Z" fill={k} />{[0, 1, 2, 3, 4].map((i) => { const b = -60 - i * 92, w = 156 - i * 28, d = wave(t, 2, p + i * 0.08) * 3; return <g key={i}><path d={`M${-w + d} ${b}C${-w * 0.5} ${b - 24} ${-w * 0.25} ${b - 80} 0 ${b - 150}C${w * 0.25} ${b - 80} ${w * 0.5} ${b - 24} ${w + d} ${b}C${w * 0.6} ${b + 14} ${w * 0.5} ${b - 6} ${w * 0.3} ${b + 12}C${w * 0.1} ${b + 24} ${-w * 0.1} ${b + 24} ${-w * 0.3} ${b + 12}C${-w * 0.5} ${b - 6} ${-w * 0.6} ${b + 14} ${-w + d} ${b}Z`} fill={c} /><path d={`M${-w * 0.7 + d} ${b - 12}C${-w * 0.4} ${b - 34} ${-w * 0.2} ${b - 80} 0 ${b - 140}C${-w * 0.08} ${b - 70} ${-w * 0.24} ${b - 20} ${-w * 0.7 + d} ${b - 12}Z`} fill={l} /></g>; })}</g>
);
const BACK = Array.from({length: 15}, (_, i) => ({x: i * 140 - 20 + r0() * 50, s: 0.6 + r0() * 0.22, p: r0()})), MIDT = [[120, 0.98], [330, 1.12], [1090, 1.0], [1360, 1.15], [1600, 0.95], [1810, 1.12]];
const FLY = Array.from({length: 26}, () => ({x: r0() * W, y: 560 + r0() * 420, p: r0(), k: 1 + Math.floor(r0() * 3)}));

export const Y165FakeTreeMast: React.FC = () => {
  const t = useT();
  const X = 720;
  const br = (y: number, w: number, dir: number, p: number, k: number) => { const a = dir * (8 + wave(t, 1, p) * 1.2); return <g key={k} transform={`translate(${X} ${y}) scale(${dir} 1) rotate(${Math.abs(a)})`}><path d={`M0 -5H${w}V5H0Z`} fill="#8b949c" />{Array.from({length: Math.floor(w / 17)}, (_, i) => { const x = 24 + i * 17, L = 40 + (i % 3) * 8; return <path key={i} d={`M${x} 0L${x + 22} ${-L}M${x} 0L${x + 26} ${L * 0.8}`} stroke={i % 2 ? '#2f8a55' : '#3fa869'} strokeWidth={10} strokeLinecap="round" />; })}<path d={`M${w} 0L${w + 44} -16M${w} 0L${w + 46} 14`} stroke="#3fa869" strokeWidth={10} strokeLinecap="round" /></g>; };
  return (
    <AbsoluteFill style={{background: '#c5d6cf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fa3a6" /><stop offset=".55" stopColor="#d3dfd3" /><stop offset="1" stopColor="#eef0dc" /></linearGradient><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eaf0e4" stopOpacity="0" /><stop offset=".5" stopColor="#eaf0e4" stopOpacity=".85" /><stop offset="1" stopColor="#eaf0e4" stopOpacity="0" /></linearGradient><linearGradient id="po" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8d6b4b" /><stop offset=".35" stopColor="#c79c70" /><stop offset="1" stopColor="#5c4129" /></linearGradient><radialGradient id="rg"><stop offset="0" stopColor="#ff4438" stopOpacity=".8" /><stop offset="1" stopColor="#ff4438" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1500} cy={230} r={86} fill="#fbf6e2" opacity={0.85} />
        <path d="M0 640C300 540 620 600 900 560C1240 520 1560 600 1920 540V1080H0Z" fill="#a9c2b8" />
        {BACK.map((b, i) => <Pine key={i} x={b.x} y={770} s={b.s} c="#8aada2" l="#9bbcb0" k="#7f9a92" t={t} p={b.p} />)}
        <g transform={`translate(${wave(t, 1) * 60} 0)`}><rect x={-100} y={600} width={2120} height={240} fill="url(#fg)" /></g>
        {MIDT.map(([x, s], i) => <Pine key={i} x={x} y={900} s={s} c="#3f7565" l="#558d79" k="#4d3a2c" t={t} p={i * 0.17} />)}
        <path d="M0 880C400 840 800 900 1200 870C1500 850 1740 880 1920 860V1080H0Z" fill="#557f5c" />
        {/* riak isyarat merah */}
        {[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1, R = 60 + u * 420; return <g key={i} opacity={Math.sin(Math.PI * u) * 0.75} fill="none" stroke="#e8382c" strokeWidth={13 - u * 7} strokeLinecap="round">{[-1, 1].map((s) => <path key={s} d={`M${X + s * R * 0.82} ${150 - R * 0.57}A${R} ${R} 0 0 ${s > 0 ? 1 : 0} ${X + s * R * 0.82} ${150 + R * 0.57}`} />)}</g>; })}
        {/* menara palsu */}
        <ellipse cx={X + 40} cy={962} rx={230} ry={30} fill="#1f3b2c" opacity={0.4} /><path d={`M${X - 34} 960L${X - 17} 80H${X + 17}L${X + 34} 960Z`} fill="url(#po)" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${X - 26 + (i % 3) * 9} ${930 - i * 68}q10 -20 3 -44`} stroke="#5c4129" strokeWidth={4} fill="none" opacity={0.7} />)}
        {Array.from({length: 11}, (_, i) => [-1, 1].map((d) => br(700 - i * 56 + (d > 0 ? 20 : 0), 250 - i * 17 - ((i * 7) % 3) * 14, d, i * 0.09 + (d > 0 ? 0.3 : 0), i * 2 + (d > 0 ? 1 : 0))))}
        {[-1, 1].map((s) => <g key={s}><rect x={X + s * 52 - 17} y={104} width={34} height={142} rx={7} fill="#e9eef0" stroke="#78858c" strokeWidth={5} /><path d={`M${X} 150H${X + s * 40}M${X} 210H${X + s * 40}`} stroke="#78858c" strokeWidth={9} /></g>)}
        <circle cx={X} cy={72} r={110} fill="url(#rg)" opacity={0.35 + 0.65 * Math.max(0, wave(t, 4))} /><rect x={X - 9} y={70} width={18} height={36} fill="#78858c" /><circle cx={X} cy={66} r={16} fill="#ff4438" />
        {/* kabin peralatan */}
        <g transform="translate(900 850)"><path d="M-70 -10H90V110H-70Z" fill="#9aa7a4" /><path d="M-70 -10H90L80 -34H-60Z" fill="#c9d3cf" /><rect x={-52} y={12} width={56} height={84} rx={5} fill="#7d8b88" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-42 ${28 + i * 15}H-8`} stroke="#5b6866" strokeWidth={5} />)}<circle cx={46} cy={34} r={9} fill="#ff4438" opacity={0.4 + 0.6 * Math.max(0, wave(t, 6))} /><circle cx={46} cy={64} r={9} fill="#5fe08a" opacity={0.7} /><path d="M-70 90C-110 110 -120 60 -168 100" stroke="#33413c" strokeWidth={9} fill="none" /></g>
        <g transform={`translate(${wave(t, 1, 0.4) * -70} 0)`}><rect x={-100} y={800} width={2120} height={200} fill="url(#fg)" opacity={0.55} /></g>
        <path d="M0 990C400 940 900 1000 1300 980C1560 966 1760 980 1920 960V1080H0Z" fill="#335c43" />{Array.from({length: 70}, (_, i) => { const x = i * 28, h = 34 + (i * 23) % 46, s = wave(t, 2, -i * 0.04) * 9; return <path key={i} d={`M${x - 6} 1030Q${x} ${1010 - h * 0.6} ${x + s} ${1000 - h}Q${x + 8} ${1010 - h * 0.5} ${x + 8} 1030Z`} fill={i % 3 ? '#2a4d38' : '#46755a'} />; })}
        {/* rusa kecil */}
        <g transform="translate(1290 940) scale(1.1)"><g transform={`rotate(${Math.max(0, wave(t, 1, 0.1)) * 9} -46 -82)`}><path d="M-46 -76C-66 -106 -70 -132 -66 -152L-98 -146C-104 -154 -96 -164 -84 -166L-66 -178C-50 -178 -40 -160 -36 -134L-22 -84Z" fill="#a8683c" /><path d="M-58 -172L-66 -214M-62 -194L-82 -210M-48 -174L-40 -214M-44 -196L-26 -208" stroke="#6b4426" strokeWidth={6} strokeLinecap="round" /><path d="M-52 -168L-34 -184L-36 -164Z" fill="#8a5230" /><circle cx={-76} cy={-158} r={3.4} fill="#22150c" /></g><path d="M-50 -80C-30 -96 50 -96 68 -80C80 -60 76 -40 62 -34H-36C-52 -44 -56 -66 -50 -80Z" fill="#b87546" /><path d="M-36 -40L-40 24M-18 -36L-16 24M46 -36L42 24M62 -40L66 24" stroke="#8a5230" strokeWidth={10} strokeLinecap="round" /><path d="M68 -80L84 -90L78 -70Z" fill="#fff3e0" />{[[0, -76], [22, -70], [44, -78], [10, -60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#f0d0ac" />)}</g>
        {FLY.map((f, i) => <circle key={i} cx={f.x + Math.sin(TAU * (t + f.p)) * 40} cy={f.y + Math.sin(TAU * (t * 2 + f.p)) * 20} r={3.6} fill="#fff4b0" opacity={Math.max(0, wave(t, f.k, f.p)) * 0.9} />)}
      </svg>
    </AbsoluteFill>
  );
};
