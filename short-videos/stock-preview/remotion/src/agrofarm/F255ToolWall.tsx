import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Papercut: alat kebun tergantung pada penyangkut kayu, berayun satu demi satu seperti gelombang ditiup angin. */
const SH = 'rgba(35,60,48,.28)';
type T = {x: number; l: number; d: (c: (d: string, f: string, k?: number) => React.ReactNode) => React.ReactNode};
const wood = '#d99a5b', woodD = '#b97a40', st = '#eef1ea', stD = '#b9c6c0', red = '#e2604a', yel = '#f3c04b';
const TOOLS: T[] = [
  {x: 215, l: 640, d: (c) => <>{c('M-11 0H11V430H-11Z', wood, 1)}{c('M-64 420H64V452H-64Z', stD, 2)}{[-54, -27, 0, 27, 54].map((x, i) => c(`M${x - 6} 446H${x + 6}L${x + 2} 570L${x} 584L${x - 4} 570Z`, st, 10 + i))}</>},
  {x: 430, l: 600, d: (c) => <>{c('M-46 0H46V26H-46Z', red, 1)}{c('M-10 20H10V360H-10Z', wood, 2)}{c('M-68 340H68V470C68 540 30 580 0 604C-30 580 -68 540 -68 470Z', st, 3)}{c('M-68 340H68V362H-68Z', stD, 4)}{c('M-5 362H5V520L0 540L-5 520Z', stD, 5)}</>},
  {x: 640, l: 380, d: (c) => <>{c('M-15 0H15L19 120H-19Z', red, 1)}{c('M-7 116H7V180H-7Z', stD, 2)}{c('M-42 170H42C48 240 34 310 0 356C-34 310 -48 240 -42 170Z', st, 3)}{c('M-4 180H4V300L0 316L-4 300Z', stD, 4)}</>},
  {x: 1290, l: 330, d: (c) => <>{c('M-15 0H15L19 116H-19Z', yel, 1)}{c('M-6 112H6V170H-6Z', stD, 2)}{c('M-50 166H50V186H-50Z', stD, 3)}{[-44, 0, 44].map((x, i) => c(`M${x - 7} 180H${x + 7}V256C${x + 7} 286 ${x + 22} 294 ${x + 30} 300C${x + 4} 306 ${x - 7} 290 ${x - 7} 262Z`, st, 10 + i))}</>},
  {x: 1490, l: 620, d: (c) => <>{c('M-10 0H10V560H-10Z', woodD, 1)}{c('M-16 520H20L26 552H120C124 590 96 606 60 604H-16Z', st, 2)}{c('M-22 516H22V608H-22Z', stD, 3)}</>},
  {x: 1700, l: 560, d: (c) => <>{c('M-11 0H11V400H-11Z', wood, 1)}{c('M-6 396H6L10 430H-10Z', stD, 2)}{Array.from({length: 9}, (_, i) => { const a = -40 + i * 10, r = (a * Math.PI) / 180, x = Math.sin(r) * 170, y = 420 + Math.cos(r) * 150; return c(`M-4 424L${x - 5} ${y}L${x + (a < 0 ? -9 : 9)} ${y + 26}L${x + 5} ${y - 2}L4 424Z`, i % 2 ? red : '#ec7a60', 10 + i); })}{c('M-62 496L62 496L66 512H-66Z', '#c94c38', 30)}</>},
];
const leaf = (x: number, y: number, a: number, s: number) => `translate(${x} ${y}) rotate(${a}) scale(${s})`;

export const F255ToolWall: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#9fc7a9'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="b255" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c4e0c2" /><stop offset="1" stopColor="#86b697" /></linearGradient>
          <pattern id="d255" width="60" height="60" patternUnits="userSpaceOnUse"><circle cx="30" cy="30" r="5" fill="#6fa384" /><circle cx="31.500" cy="32" r="4.500" fill="#d3e9cf" opacity=".5" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#b255)" />
        <rect x={90} y={90} width={1740} height={850} rx={26} fill={SH} transform="translate(12 18)" /><rect x={90} y={90} width={1740} height={850} rx={26} fill="#b4d5b5" /><rect x={90} y={90} width={1740} height={850} rx={26} fill="url(#d255)" />
        {/* papan kosong tengah untuk teks */}
        <g><path d="M768 300H1152C1166 300 1172 306 1172 320V640C1172 654 1166 660 1152 660H768C754 660 748 654 748 640V320C748 306 754 300 768 300Z" fill={SH} transform="translate(10 15)" /><rect x={748} y={300} width={424} height={360} rx={20} fill="#f8f3e3" /><rect x={766} y={318} width={388} height={324} rx={12} fill="none" stroke="#dcd3b8" strokeWidth={4} strokeDasharray="14 10" />
          <path d="M850 300L850 190M1070 300L1070 190" stroke="#8a6a45" strokeWidth={6} /></g>
        <rect x={120} y={170} width={1680} height={44} rx={10} fill={SH} transform="translate(8 13)" /><rect x={120} y={170} width={1680} height={44} rx={10} fill="#c58a50" /><rect x={120} y={170} width={1680} height={12} rx={6} fill="#e0ab72" />
        {TOOLS.map((o, i) => {
          // ayunan terendam: setiap alat dihayun gelombang yang lalu dua kali setiap loop
          const q = (t * 2 - i / 7 + 2) % 1, sw = Math.sin(TAU * q * 3) * Math.exp(-q * 2.6) * Math.min(1, q * 9) * Math.min(1, (1 - q) * 6) * 13;
          const s: React.CSSProperties = {};
          return (
            <g key={i} transform={`translate(${o.x} 206)`} style={s}>
              <g transform={`translate(${9 + sw * 0.5} 15) rotate(${sw})`}><path d="M0 -8V34" stroke={SH} strokeWidth={7} /><g transform="translate(0 30)">{o.d((d, _f, k) => <path key={k} d={d} fill={SH} />)}</g></g>
              <g transform={`rotate(${sw})`}><path d="M0 34C-16 22 -12 -2 0 -6C12 -2 16 22 0 34" stroke="#6b4a2a" strokeWidth={5} fill="none" /><g transform="translate(0 30)">{o.d((d, f, k) => <path key={k} d={d} fill={f} stroke="#ffffff" strokeOpacity={0.35} strokeWidth={2} strokeLinejoin="round" />)}</g></g>
              <circle cx={3} cy={-2} r={12} fill={SH} /><circle cy={-6} r={12} fill="#7a5230" /><circle cx={-3} cy={-9} r={5} fill="#a87a4c" />
            </g>
          );
        })}
        {/* tumbuhan kertas bawah */}
        {Array.from({length: 26}, (_, i) => {
          const x = i * 78 - 20, h = 100 + ((i * 53) % 90), a = Math.sin(TAU * (t * 2 - x / 2400)) * 5 + ((i * 29) % 21) - 10, c = ['#3f7d5a', '#5a9a6a', '#2f6a4e', '#79b377'][i % 4];
          return <g key={i} transform={leaf(x, 1100, a, 1)}><path d={`M0 0C-46 ${-h * 0.4} -40 ${-h * 0.9} 0 ${-h * 1.35}C40 ${-h * 0.9} 46 ${-h * 0.4} 0 0Z`} fill={SH} transform="translate(8 8)" /><path d={`M0 0C-46 ${-h * 0.4} -40 ${-h * 0.9} 0 ${-h * 1.35}C40 ${-h * 0.9} 46 ${-h * 0.4} 0 0Z`} fill={c} /><path d={`M0 0V${-h * 1.2}`} stroke="#fff" strokeOpacity={0.25} strokeWidth={3} /></g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
