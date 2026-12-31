import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ukiran botani lama: jantung anatomi dengan arsiran, peoni dan daun tumbuh dari salur; bunga mekar dan kuncup. */
const R = mulberry32(125), INK = '#3d2b22';
const HRT = 'M-150 -130C-215 -80 -235 20 -200 120C-160 235 -60 330 40 372C110 398 170 350 205 260C245 160 250 20 205 -70C170 -140 90 -160 20 -140C-40 -165 -110 -160 -150 -130Z';
const HATCH = Array.from({length: 46}, (_, i) => { const y = -120 + i * 10.6, r = 250 - Math.max(0, y) * 0.34; return `M${r - 26 - R() * 34 - (y > 0 ? 0 : 20)} ${y}Q${r + 10} ${y + 14} ${r + 60} ${y + 4}`; });
const HATCH2 = Array.from({length: 40}, (_, i) => { const y = -90 + i * 11; return `M-260 ${y}Q-200 ${y + 16} ${-172 + y * 0.32 + R() * 26} ${y + 14}`; });
const STAIN = Array.from({length: 26}, () => ({x: R() * W, y: R() * H, r: 20 + R() * 130}));
const FIB = Array.from({length: 170}, () => ({x: R() * W, y: R() * H, a: R() * 180, l: 8 + R() * 26}));
const Flower: React.FC<{x: number; y: number; s: number; r: number; o: number; c: string[]}> = ({x, y, s, r, o, c}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={2.6 / s} strokeLinejoin="round">
    {[0, 1, 2, 3].map((k) => { const n = 9 - k, rr = (108 - k * 23) * (0.62 + 0.38 * o), sp = 0.45 + 0.55 * Math.min(1, o * 1.25 + k * 0.05); return <g key={k}>{Array.from({length: n}, (_, i) => { const a = ((i / n) * 360 + k * 21) * 1, w = 30 * sp + 9 - k * 3; return <g key={i} transform={`rotate(${a})`}><path d={`M0 0C${-w} ${-rr * 0.35} ${-w * 1.25} ${-rr * 0.86} ${-w * 0.4} ${-rr}Q0 ${-rr * 0.88} ${w * 0.4} ${-rr}C${w * 1.25} ${-rr * 0.86} ${w} ${-rr * 0.35} 0 0Z`} fill={c[k % c.length]} /><path d={`M0 ${-rr * 0.34}V${-rr * 0.78}M${-w * 0.36} ${-rr * 0.42}L${-w * 0.42} ${-rr * 0.8}M${w * 0.36} ${-rr * 0.42}L${w * 0.42} ${-rr * 0.8}`} strokeWidth={1.4 / s} fill="none" opacity={0.7} /></g>; })}</g>; })}
    <circle r={15} fill="#d9a441" />{Array.from({length: 10}, (_, i) => <circle key={i} cx={Math.cos(i * 0.628) * 10} cy={Math.sin(i * 0.628) * 10} r={2.6} fill={INK} stroke="none" />)}
  </g>
);
const Leaf: React.FC<{x: number; y: number; r: number; s: number}> = ({x, y, r, s}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={2.4} strokeLinejoin="round"><path d="M0 0C-40 -34 -44 -96 0 -150C44 -96 40 -34 0 0Z" fill="#a9ab7c" /><path d="M0 0V-142M0 -30L-24 -52M0 -58L-28 -82M0 -86L-22 -110M0 -30L24 -52M0 -58L28 -82M0 -86L22 -110" strokeWidth={1.8} fill="none" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M4 ${-22 - i * 16}L${26 - Math.abs(i - 3) * 3} ${-38 - i * 16}`} strokeWidth={1.1} opacity={0.6} />)}</g>;
export const D125HeartFlora: React.FC = () => {
  const t = useT(), b = Math.exp(-((((t * 8) % 1) - 0.35) ** 2) / 0.014), op = (p: number) => 0.5 - 0.5 * Math.cos(TAU * (t + p)), sw = (p: number, k = 1) => wave(t, k, p) * 3.4;
  const tube = (d: string, w: number, f: string) => <g fill="none"><path d={d} stroke={INK} strokeWidth={w + 6} /><path d={d} stroke={f} strokeWidth={w} /><path d={d} stroke={INK} strokeWidth={w} strokeDasharray="1.8 9" opacity={0.32} /><path d={d} stroke="#fff4dd" strokeWidth={w * 0.3} opacity={0.5} /></g>;
  const stem = (d: string) => <path d={d} stroke="#6f7146" strokeWidth={9} fill="none" strokeLinecap="round" />;
  const F1 = ['#d9857a', '#e39c8e', '#eeb6a4', '#f5cdbb'], F2 = ['#efe0c4', '#f6ead3', '#fbf3e2'], F3 = ['#b85a57', '#c97069', '#dd8f82'];
  return (
    <AbsoluteFill style={{background: '#ead9b8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pp" cx="0.5" cy="0.48" r="0.75"><stop offset="0" stopColor="#f7ecd3" /><stop offset="0.65" stopColor="#ecdab6" /><stop offset="1" stopColor="#c9a974" /></radialGradient>
          <radialGradient id="stn"><stop offset="0" stopColor="#b98d51" stopOpacity="0.02" /><stop offset="0.86" stopColor="#b98d51" stopOpacity="0.1" /><stop offset="1" stopColor="#b98d51" stopOpacity="0" /></radialGradient>
          <linearGradient id="hf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6a493" /><stop offset="0.5" stopColor="#cc7168" /><stop offset="1" stopColor="#9d4746" /></linearGradient>
          <clipPath id="hc"><path d={HRT} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#pp)" />
        {STAIN.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="url(#stn)" />)}{FIB.map((f, i) => <path key={i} d={`M0 0q${f.l / 2} 4 ${f.l} 0`} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} stroke="#9b7a4a" strokeWidth={1.2} fill="none" opacity={0.3} />)}
        <rect x={46} y={46} width={W - 92} height={H - 92} fill="none" stroke={INK} strokeWidth={3} opacity={0.65} /><rect x={58} y={58} width={W - 116} height={H - 116} fill="none" stroke={INK} strokeWidth={1.2} opacity={0.65} />
        <g transform="translate(960 640)">
          <g transform={`rotate(${sw(0.1) * 0.5})`}>
            {stem('M-60 -150C-90 -280 -190 -330 -250 -340')}{stem('M20 -150C10 -300 40 -400 20 -440')}{stem('M110 -150C170 -270 240 -320 300 -330')}{stem('M-140 -110C-230 -160 -330 -150 -370 -120')}{stem('M190 -90C280 -140 340 -140 390 -110')}
            <Leaf x={-150} y={-290} r={-118 + sw(0.2, 2)} s={0.8} /><Leaf x={-96} y={-240} r={18 + sw(0.4, 2)} s={0.75} /><Leaf x={26} y={-300} r={-48 + sw(0.6, 2)} s={0.85} /><Leaf x={24} y={-290} r={52 + sw(0.1, 2)} s={0.85} /><Leaf x={190} y={-270} r={-22 + sw(0.7, 2)} s={0.75} /><Leaf x={210} y={-285} r={112 + sw(0.3, 2)} s={0.8} /><Leaf x={-260} y={-150} r={-165 + sw(0.5, 2)} s={0.75} /><Leaf x={-290} y={-150} r={-40 + sw(0.8, 2)} s={0.7} /><Leaf x={300} y={-135} r={165 + sw(0.2, 2)} s={0.75} /><Leaf x={310} y={-136} r={42 + sw(0.9, 2)} s={0.7} />
            <Flower x={-262} y={-344} s={1.02} r={sw(0.3)} o={op(0.35)} c={F1} /><Flower x={20} y={-436} s={0.98} r={sw(0.6)} o={op(0.6)} c={F3} /><Flower x={310} y={-336} s={1.05} r={sw(0.8)} o={op(0.1)} c={F2} /><Flower x={-388} y={-112} s={0.76} r={sw(0.1)} o={op(0.85)} c={F2} /><Flower x={404} y={-104} s={0.78} r={sw(0.5)} o={op(0.45)} c={F1} />
          </g>
          <g transform={`scale(${1 + 0.022 * b})`}>
            {tube('M-130 -100C-150 -170 -140 -210 -128 -240', 52, '#8d93a0')}{tube('M20 -60C-20 -190 40 -250 100 -215C130 -190 120 -160 116 -120', 66, '#cf7d72')}{tube('M30 -210V-262M78 -226L92 -276', 24, '#cf7d72')}{tube('M-30 -20C-30 -160 -40 -190 -86 -206', 58, '#8d93a0')}{tube('M170 -60C220 -96 250 -96 276 -84', 34, '#cf7d72')}
            <path d={HRT} fill="url(#hf)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <g clipPath="url(#hc)" fill="none" stroke={INK} strokeLinecap="round">{HATCH.map((d, i) => <path key={i} d={d} strokeWidth={2.4} opacity={0.7} />)}{HATCH2.map((d, i) => <path key={i} d={d} strokeWidth={1.8} opacity={0.5} />)}
              {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-120 + i * 26} ${-70 + i * 14}Q${-90 + i * 30} ${40 + i * 24} ${-40 + i * 26} ${140 + i * 24}`} strokeWidth={1.6} strokeDasharray="22 9 8 9" opacity={0.5} />)}</g>
            <g fill="none" strokeLinecap="round"><path d="M60 -140C40 -40 80 60 60 160C54 230 80 300 66 350M52 -20C0 10 -30 70 -40 140M68 90C110 120 140 170 146 230M62 200C30 230 14 260 8 300M-130 -120C-160 -40 -140 60 -90 140" stroke={INK} strokeWidth={13} /><path d="M60 -140C40 -40 80 60 60 160C54 230 80 300 66 350M52 -20C0 10 -30 70 -40 140M68 90C110 120 140 170 146 230M62 200C30 230 14 260 8 300" stroke="#e9b59f" strokeWidth={7} /><path d="M-130 -120C-160 -40 -140 60 -90 140" stroke="#a5abb5" strokeWidth={7} /></g>
          </g>
        </g>
        {/* kelopak melayang di tempat */}
        {[[230, 330], [380, 720], [1560, 700], [1700, 380], [210, 880], [1720, 900]].map(([x, y], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.2) * 34} ${y + wave(t, 1, i * 0.2 + 0.25) * 22}) rotate(${i * 60 + wave(t, 1, i * 0.17) * 50}) scale(${0.8 + (i % 3) * 0.16})`} d="M0 0C-26 -20 -24 -56 0 -66C24 -56 26 -20 0 0ZM0 -8V-54" fill={F1[i % 4]} stroke={INK} strokeWidth={2.6} />)}
      </svg>
    </AbsoluteFill>
  );
};
