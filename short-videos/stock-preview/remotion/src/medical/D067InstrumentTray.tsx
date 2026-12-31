import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;

/** Alat bedah tersusun atas dulang keluli, dilihat tegak; jalur kilauan menyapu setiap logam serentak. */
export const D067InstrumentTray: React.FC = () => {
  const t = useT(), g = mod(t * 2) * 3200 - 640;
  const M: React.FC<{x: number; y?: number; r?: number; children: React.ReactNode}> = ({x, y = 480, r = 0, children}) => <g transform={`translate(${x} ${y}) rotate(${r})`}><g transform="translate(9 14)" fill="#123f42" stroke="#123f42" opacity={0.32}>{children}</g></g>;
  const tools: [number, number, React.ReactNode][] = [
    [330, 0, <><path key="a" d="M-13 -40H13V300Q13 322 0 322Q-13 322 -13 300Z" /><path key="b" d="M-13 -44H13L16 -110Q14 -190 -13 -250Q-22 -160 -13 -44Z" /></>],
    [470, 0, <><path key="a" d="M-20 300L-9 -240Q-6 -262 0 -262L-4 -20L4 -20L0 -262Q6 -262 9 -240L20 300Q20 322 0 322Q-20 322 -20 300ZM-10 280H10L4 20H-4Z" fillRule="evenodd" /></>],
    [640, 4, <><path key="a" d="M-8 -30L-22 -262Q-14 -272 -8 -258L10 -20L62 190A50 50 0 1 1 34 198L-10 0ZM8 -30L22 -262Q14 -272 8 -258L-10 -20L-62 190A50 50 0 1 0 -34 198L10 0ZM54 212A28 28 0 1 0 72 266A28 28 0 1 0 54 212ZM-54 212A28 28 0 1 1 -72 266A28 28 0 1 1 -54 212Z" fillRule="evenodd" /></>],
    [880, 5, <><path key="a" d="M-6 -60L-16 -250Q-8 -268 0 -254L12 -60L50 200A44 44 0 1 1 22 204L-12 -40ZM6 -60L16 -250Q8 -268 0 -254L-12 -60L-50 200A44 44 0 1 0 -22 204L12 -40ZM46 220A24 24 0 1 0 60 264A24 24 0 1 0 46 220ZM-46 220A24 24 0 1 1 -60 264A24 24 0 1 1 -46 220Z" fillRule="evenodd" /><path key="b" d="M-30 130H30V146H-30Z" /></>],
    [1090, 0, <><path key="a" d="M-12 -190V300Q-12 322 0 322Q12 322 12 300V-190Q64 -200 62 -262H40Q38 -224 0 -222Q-38 -224 -40 -262H-62Q-64 -200 -12 -190Z" /></>],
    [1270, 0, <><path key="a" d="M-9 -120H9V300Q9 322 0 322Q-9 322 -9 300ZM-9 -120Q-52 -150 -40 -230Q-20 -272 0 -272Q20 -272 40 -230Q52 -150 9 -120ZM-6 -140H6Q36 -170 24 -226Q12 -248 0 -248Q-12 -248 -24 -226Q-36 -170 -6 -140Z" fillRule="evenodd" /></>],
    [1420, 0, <><path key="a" d="M-10 -262Q0 -276 10 -262L13 300Q13 322 0 322Q-13 322 -13 300Z" /><path key="b" d="M-24 40H24V60H-24Z" /></>],
    [1570, 0, <><path key="a" d="M-26 300V80Q-26 40 -12 20L-6 -262H6L12 20Q26 40 26 80V300Q26 322 0 322Q-26 322 -26 300Z" /></>]];
  return (
    <Sv bg="#2a8c8c">
      <defs><linearGradient id="st" gradientUnits="userSpaceOnUse" x1={-40} y1={0} x2={40} y2={0}><stop offset={0} stopColor="#7d929a" /><stop offset={0.3} stopColor="#f6fafb" /><stop offset={0.55} stopColor="#c3d0d5" /><stop offset={0.8} stopColor="#e9f0f2" /><stop offset={1} stopColor="#7d929a" /></linearGradient><G id="tr" d="0 0 1 1" s="0 #dfe8ea, .35 #a9bbc1, .6 #e4ecee, 1 #8ea3aa" /><G id="ti" d="0 0 1 1" s="0 #b9c8cd, .5 #d9e3e6, 1 #a3b6bc" /><G id="cl" d="0 0 1 1" s="0 #3aa6a2, 1 #1c6f72" /><R id="v" r={0.78} s=".5 #0a3537 0, 1 #0a3537 .55" /></defs>
      <rect width={W} height={H} fill="url(#cl)" />{L(26, 6, (r, i) => <path key={i} d={`M${r() * W} ${r() * H}q${80 + r() * 160} ${r() * 90 - 45} ${220 + r() * 320} ${r() * 80 - 40}`} stroke={i % 2 ? '#fff' : '#0f5558'} strokeWidth={18 + r() * 30} opacity={0.05} fill="none" strokeLinecap="round" />)}
      <rect x={176} y={126} width={1600} height={740} rx={70} fill="#0d4244" opacity={0.4} transform="translate(14 26)" /><rect x={176} y={126} width={1600} height={740} rx={70} fill="url(#tr)" /><rect x={212} y={162} width={1528} height={668} rx={46} fill="#8ba0a7" /><rect x={218} y={170} width={1516} height={656} rx={42} fill="url(#ti)" />{N(32).map((i) => <path key={i} d={`M230 ${186 + i * 20}H1724`} stroke="#fff" strokeWidth={1.500} opacity={0.25} />)}
      <g transform={`translate(0 ${14 + 3 * wave(t, 1)})`}>{tools.map(([x, r, el], i) => <M key={i} x={x} r={r}>{el}</M>)}{tools.map(([x, r, el], i) => { const o = pulse(mod((g - x + 640) / 3200 + 0.5), 0.5, 0.035); return <g key={i} transform={`translate(${x} ${480 - 30 * Math.pow(Math.max(0, wave(t, 2, -i / 8)), 1.5)}) rotate(${r})`} stroke="#5f757d" strokeWidth={2} fill="url(#st)">{el}<g fill="#fff" stroke="#fff" opacity={o * 0.85}>{el}</g></g>; })}
        {[[640, 2], [880, 3]].map(([x, i]) => <circle key={x} cx={x} cy={456 - 30 * Math.pow(Math.max(0, wave(t, 2, -i / 8)), 1.5)} r={9} fill="#7d929a" stroke="#fff" strokeWidth={3} />)}<g transform={`translate(0 ${-30 * Math.pow(Math.max(0, wave(t, 2, -7 / 8)), 1.5)})`}><rect x={1548} y={560} width={44} height={150} rx={18} fill="#22a08c" /><rect x={1554} y={566} width={11} height={138} rx={5} fill="#fff" opacity={0.4} /></g><g transform={`translate(0 ${-30 * Math.pow(Math.max(0, wave(t, 2)), 1.5)})`}><rect x={316} y={520} width={28} height={190} rx={8} fill="#22a08c" /></g><g transform={`translate(0 ${-30 * Math.pow(Math.max(0, wave(t, 2, -1 / 8)), 1.5)})`}>{N(8).map((i) => <rect key={i} x={457} y={610 + i * 13} width={26} height={6} rx={3} fill="#7d929a" />)}</g></g>
      <g transform={`translate(${g} 0)`}><path d="M-60 170H60L-60 826H-180Z" fill="#fff" opacity={0.22} /><path d="M80 170H100L-20 826H-40Z" fill="#fff" opacity={0.22} /></g>
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
