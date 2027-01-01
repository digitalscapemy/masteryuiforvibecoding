import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** tongkang pandu sendiri membawa kebun terapung | tongkang lalu, daun */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);

const HS = R(6, 11, (r, i) => ({w: 128 + (i % 3) * 22, h: 230 + r() * 150, g: i % 3}));
const S0: React.FC = () => {
  const t = useT();
const IK = '#2a2f7a', TW = HS.reduce((s, h) => s + h.w, 0), ox = -TW * t; 
const barge = (x: number, y: number, s: number, ph: number, k: number) => <g key={k} transform={`translate(${x} ${y + 6 * wave(t, 3, ph)}) scale(${s}) rotate(${0.8 * wave(t, 3, ph + 0.2)})`}><path d="M-400 0H400Q392 86 330 92H-330Q-392 86 -400 0Z" fill="#ff9a56" stroke={IK} strokeWidth={8} strokeLinejoin="round" /><path d="M-372 30H372" stroke={IK} strokeWidth={5} /><path d="M-380 0V-34H210V0" fill="#fff" stroke={IK} strokeWidth={7} />
  {N(14).map((i) => { const px = -356 + i * 41, a = 4 * wave(t, 3, i * 0.11 + ph), h = [0, 1, 2, 3][(i + k) % 4]; return <g key={i} transform={`translate(${px} -34) rotate(${a})`}>{h === 0 ? <><path d="M0 0V-70M0 -24q-24 -4 -26 -28q24 2 26 28M0 -40q24 -4 26 -28q-24 2 -26 28" fill="#8fd08a" stroke={IK} strokeWidth={5} /><circle cy={-80} r={15} fill="#ff7a59" stroke={IK} strokeWidth={5} /></> : h === 1 ? <path d="M-22 0Q-34 -40 0 -46Q34 -40 22 0ZM0 0V-40M-10 0Q-18 -22 -10 -34M10 0Q18 -22 10 -34" fill="#b6e0a0" stroke={IK} strokeWidth={5} /> : h === 2 ? <><path d="M0 0V-104M0 -30q-20 -10 -22 -34M0 -56q20 -10 22 -34M0 -80q-16 -8 -18 -26" fill="none" stroke={IK} strokeWidth={5} /><circle cx={-20} cy={-58} r={9} fill="#ffcf5a" stroke={IK} strokeWidth={4} /><circle cx={20} cy={-84} r={9} fill="#ffcf5a" stroke={IK} strokeWidth={4} /></> : <path d="M0 0C-26 -20 -20 -60 0 -84C20 -60 26 -20 0 0ZM0 0V-64" fill="#8fd08a" stroke={IK} strokeWidth={5} />}</g>; })}
  <path d="M232 0V-110H352L372 0Z" fill="#fff" stroke={IK} strokeWidth={7} strokeLinejoin="round" /><path d="M250 -94H340L350 -44H250Z" fill="#a9dcf5" stroke={IK} strokeWidth={5} /><path d="M290 -110V-150" stroke={IK} strokeWidth={6} /><circle cx={290} cy={-158} r={12} fill={cm('#ffffff', '#ff7a59', pulse(t * 5, 0.5, 0.2))} stroke={IK} strokeWidth={5} /></g>;
return <>
  <rect width={W} height={H} fill="#fff8ee" /><circle cx={1450} cy={230} r={92} fill="#ffcf8a" stroke={IK} strokeWidth={6} />{N(3).map((i) => <path key={i} d={`M${mod(i * 760 + 1920 * t, 2300) - 260} ${150 + i * 74}q24 -40 66 -24q34 -46 82 -8q46 -10 50 32Z`} fill="#fff" stroke={IK} strokeWidth={6} strokeLinejoin="round" />)}
  {[0, 1].map((c) => { let x = 0; return <g key={c} transform={`translate(${ox + c * TW} 0)`}>{HS.map((h, i) => { const X = x; x += h.w; const y = 700 - h.h; return <g key={i}><path d={`M${X} 700V${y}${h.g === 0 ? `L${X + h.w / 2} ${y - 70}L${X + h.w} ${y}` : h.g === 1 ? `h24v-30h20v-26h${h.w - 88}v26h20v30h24` : `q${h.w * 0.1} -50 ${h.w * 0.36} -56q${h.w * 0.14} -30 ${h.w * 0.28} 0q${h.w * 0.26} 6 ${h.w * 0.36} 56`}V700Z`} fill={['#ffe3c9', '#fff', '#dfe5fb', '#ffd0b8'][i % 4]} stroke={IK} strokeWidth={6} strokeLinejoin="round" />{N(Math.floor(h.h / 84)).flatMap((r) => N(2).map((q) => <rect key={`${r}${q}`} x={X + h.w * 0.17 + q * h.w * 0.38} y={y + 24 + r * 80} width={h.w * 0.26} height={48} fill={(r + q + i) % 3 ? '#a9dcf5' : '#ffcf5a'} stroke={IK} strokeWidth={5} />))}</g>; })}</g>; })}
  <rect y={700} width={W} height={28} fill="#c9cff0" stroke={IK} strokeWidth={6} /><rect y={728} width={W} height={370} fill="#cfeaf6" />
  {barge(mod(700 + 2600 * t, 2600) - 340, 820, 0.62, 0.3, 1)}
  {N(34).map((i) => { const x = mod(i * 173 + 60 * wave(t, 1, i * 0.1), 1960) - 40, y = 762 + (i * 67) % 300; return <path key={i} d={`M${x} ${y}q14 -10 28 0t28 0t28 0`} stroke={i % 3 ? '#7fb4dc' : IK} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
  {barge(mod(1160 + 2900 * t, 2900) - 460, 950, 1, 0, 2)}
</>;
};

export const Z0664FloatingGardenBarges: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
