import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** bunga lampu isyarat merah kuning hijau mekar bergilir | warna bertukar, tangkai alun */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const IK = '#1f4f58', CR = '#fbf3e0', CC = ['#ef5340', '#f7b92e', '#3fae6a'], FX = [[250, 360, 1.05], [600, 450, 0.85], [950, 330, 1.15], [1310, 440, 0.9], [1660, 370, 1.05]];
const bee = (x: number, y: number, s: number, k: number, f: number) => <g key={k} transform={`translate(${x} ${y}) scale(${s * f} ${s})`}>{[-1, 1].map((q) => <ellipse key={q} cx={-4 + q * 11} cy={-34} rx={15} ry={27 * (0.55 + 0.45 * Math.abs(wave(t, 40, k * 0.1)))} fill={CR} stroke={IK} strokeWidth={5} transform={`rotate(${q * 22} 0 -14)`} />)}<ellipse rx={42} ry={28} fill="#f7b92e" stroke={IK} strokeWidth={6} /><path d="M-14 -26V26M8 -27V27" stroke={IK} strokeWidth={10} /><circle cx={28} cy={-6} r={5} fill={IK} /><path d="M-42 0l-16 0" stroke={IK} strokeWidth={6} strokeLinecap="round" /></g>;
return <>
  <rect width={W} height={H} fill={CR} /><circle cx={1480} cy={200} r={130} fill="#f7d9a0" />{N(26).map((i) => <path key={i} d={`M${(i * 331) % 1900} ${60 + (i * 97) % 420}h${40 + (i * 53) % 90}`} stroke="#cfe3dc" strokeWidth={9} strokeLinecap="round" />)}
  {FX.map(([x, y, s], i) => { const u = mod(t * 2 + i / 5 + 0.05), ph = u < 0.42 ? 0 : u < 0.54 ? 1 : u < 0.9 ? 2 : 1, sw = 16 * wave(t, 2, i * 0.17), hx = x + sw; return <g key={i}><path d={`M${x} 960Q${x - 12} 720 ${hx} ${y + 130 * s}`} stroke={IK} strokeWidth={19} fill="none" /><path d={`M${x + 4} 960Q${x - 8} 720 ${hx + 4} ${y + 130 * s}`} stroke="#3fae6a" strokeWidth={9} fill="none" />{[-1, 1].map((q) => <g key={q} transform={`translate(${x - 5} ${830 - q * 26}) rotate(${4 * wave(t, 2, q * 0.2)})`}><path d={`M0 0Q${q * 46} -76 ${q * 136} -62Q${q * 92} 6 0 0Z`} fill="#3fae6a" /><path d={`M0 0Q${q * 46} -76 ${q * 136} -62Q${q * 92} 6 0 0Z`} fill="none" stroke={IK} strokeWidth={6} transform="translate(5 4)" /></g>)}
    <g transform={`translate(${hx} ${y}) rotate(${sw * 0.4}) scale(${s})`}>{N(10).map((j) => <path key={j} d="M0 -60C44 -110 42 -176 0 -204C-42 -176 -44 -110 0 -60Z" fill={CC[ph]} opacity={0.92} transform={`rotate(${j * 36}) scale(${0.97 + 0.03 * wave(t, 4, i * 0.2)} ${0.94 + 0.05 * wave(t, 4, j * 0.1)})`} />)}{N(10).map((j) => <path key={j} d="M0 -60C44 -110 42 -176 0 -204C-42 -176 -44 -110 0 -60Z" fill="none" stroke={IK} strokeWidth={5} opacity={0.55} transform={`translate(5 5) rotate(${j * 36}) scale(0.92)`} />)}<rect x={-54} y={-128} width={108} height={262} rx={50} fill={IK} />{CC.map((c, j) => <g key={j}>{ph === j && <circle cy={-76 + j * 80} r={48} fill={c} opacity={0.35} />}<circle cy={-76 + j * 80} r={33} fill={ph === j ? c : '#12343b'} />{ph === j && <circle cx={-10} cy={-87 + j * 80} r={9} fill="#fff" opacity={0.8} />}</g>)}</g></g>; })}
  {FX.slice(0, 4).map(([x, y], i) => { const n = FX[i + 1], q = mod(t * 2 + i * 0.27), go = ss(0.5, 0.86, q), b = 1 - ss(0.96, 1, q), a2 = ss(0, 0.05, q); return bee(mix(x + 170, n[0] - 150, go) + 10 * wave(t, 8, i * 0.2), mix(y + 210, n[1] + 190, go) - 90 * Math.sin(Math.PI * go) + 12 * wave(t, 6, i * 0.3), 1.05 * Math.min(b, a2), i, 1); })}
  <path d="M-20 950Q480 900 960 945T1940 930V1100H-20Z" fill="#2f8f7a" />{N(54).map((i) => <path key={i} d={`M${i * 36} 1010q${4 + 5 * wave(t, 2, i * 0.07)} -46 ${16 + 8 * wave(t, 2, i * 0.07)} -74`} stroke={i % 3 ? IK : '#7cc9a8'} strokeWidth={9} fill="none" strokeLinecap="round" />)}<Gr c={IK} o={0.2} n={900} /><Gr c={CR} o={0.5} n={500} s={6} />
</>;
};

export const Z0766SignalGarden: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
