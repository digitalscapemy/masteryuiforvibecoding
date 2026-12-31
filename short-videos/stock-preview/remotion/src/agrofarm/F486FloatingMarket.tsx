import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papercut tegak atas: sampan pasar terapung penuh buah dan bunga melintas sungai, dengan jeti dan teratai. */
const Sh: React.FC<{d: string; f: string; k?: number; e?: number}> = ({d, f, k = 10, e = 0.35}) => <g><path d={d} fill="#062f38" opacity={0.28} transform={`translate(${k} ${k * 1.3})`} /><path d={d} fill={f} /><path d={d} fill="none" stroke="#fff" strokeWidth={2.4} opacity={e} /></g>;
const HULL = 'M-250 0C-190 -58 -90 -74 0 -74C90 -74 190 -58 262 0C190 58 90 74 0 74C-90 74 -190 58 -250 0Z';
const INN = 'M-196 0C-150 -42 -80 -54 0 -54C80 -54 150 -42 204 0C150 42 80 54 0 54C-80 54 -150 42 -196 0Z';
const Item: React.FC<{k: number; r: number}> = ({k, r}) => {
  switch (k) {
    case 0: return <g><Sh d="M-13 0A13 13 0 1 1 13 0A13 13 0 1 1 -13 0Z" f="#ff8f2e" k={3} /><circle r={3} fill="#4f8a3a" /></g>; // oren
    case 1: return <g transform={`rotate(${r})`}><Sh d="M-20 -6C-10 8 12 10 24 -4L26 -10C12 -2 -6 -4 -18 -14Z" f="#ffd83d" k={3} /></g>; // pisang
    case 2: return <g transform={`rotate(${r})`}><Sh d="M-17 0C-17 -22 17 -22 17 0C17 22 -17 22 -17 0Z" f="#3f9b58" k={4} /><path d="M-12 -9Q0 -4 12 -9M-15 0H15M-12 9Q0 4 12 9" stroke="#1f6a3a" strokeWidth={3.4} fill="none" /></g>; // tembikai
    case 3: return <g>{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cy={-9} rx={6} ry={9} transform={`rotate(${a + r})`} fill="#ff7fae" stroke="#fff" strokeWidth={1.2} />)}<circle r={5} fill="#ffe08a" /></g>; // bunga
    case 4: return <g transform={`rotate(${r})`}><Sh d="M0 -15C13 -13 15 11 0 15C-15 11 -13 -13 0 -15Z" f="#d63a4e" k={3} /><path d="M0 -14L-7 -20L0 -17L7 -20Z" fill="#4f8a3a" /></g>; // buah naga
    default: return <g transform={`rotate(${r})`}><Sh d="M0 -20C16 -12 16 12 0 20C-16 12 -16 -12 0 -20Z" f="#8fcf5a" k={3} /><path d="M0 -16V16M0 -4L-7 -9M0 -4L7 -9M0 6L-7 1M0 6L7 1" stroke="#4f8a3a" strokeWidth={2.4} /></g>; // daun
  }
};
const LOAD = (() => { const o: {x: number; y: number; r: number}[] = []; const r = mulberry32(486); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) o.push({x: -13 + (i - 2) * 24 + (j % 2) * 10, y: (j - 1) * 25 + (r() - 0.5) * 5, r: r() * 360}); return o; })();
const Boat: React.FC<{c: [string, string]; a: number; b: number; t: number; p: number; hat?: boolean}> = ({c, a, b, t, p, hat}) => (
  <g transform={`rotate(${2.4 * wave(t, 2, p)})`}>
    <Sh d={HULL} f={c[0]} k={20} /><Sh d={INN} f={c[1]} k={-3} e={0.15} />
    {[-132, -20, 96].map((x) => <path key={x} d={`M${x} -52V52`} stroke={c[0]} strokeWidth={11} />)}
    <g transform="translate(-74 0)">{LOAD.map((q, i) => <g key={i} transform={`translate(${q.x * 0.92} ${q.y})`}><Item k={a} r={q.r} /></g>)}</g><g transform="translate(42 0)">{LOAD.map((q, i) => <g key={i} transform={`translate(${q.x * 0.92} ${q.y})`}><Item k={b} r={q.r + 40} /></g>)}</g>
    {hat && <g transform="translate(152 0)"><Sh d="M-34 0A34 34 0 1 1 34 0A34 34 0 1 1 -34 0Z" f="#f2cf8a" k={7} />{[0, 30, 60, 90, 120, 150].map((q) => <path key={q} d="M-32 0H32" stroke="#c99a4c" strokeWidth={2} transform={`rotate(${q})`} />)}<circle r={5} fill="#c99a4c" /></g>}
    <path d={`M-170 -16L-300 ${-70 + 26 * wave(t, 6, p)}`} stroke="#062f38" strokeWidth={9} opacity={0.25} transform="translate(8 12)" strokeLinecap="round" /><path d={`M-170 -16L-300 ${-70 + 26 * wave(t, 6, p)}`} stroke="#e0a35c" strokeWidth={9} strokeLinecap="round" /><ellipse cx={-312} cy={-75 + 28 * wave(t, 6, p)} rx={28} ry={12} transform={`rotate(24 -312 ${-75 + 28 * wave(t, 6, p)})`} fill="#c97f3c" />
  </g>
);
const BO: {y: number; k: number; o: number; c: [string, string]; a: number; b: number; hat?: boolean; s: number}[] = [
  {y: 372, k: 1, o: 0.32, c: ['#c4583c', '#7a2f28'], a: 0, b: 1, hat: true, s: 1}, {y: 372, k: 1, o: 0.83, c: ['#e8a63c', '#8a5420'], a: 2, b: 5, s: 1},
  {y: 590, k: -1, o: 0.16, c: ['#3f7fb0', '#1f3f6a'], a: 3, b: 4, hat: true, s: 1.12}, {y: 590, k: -1, o: 0.62, c: ['#8a5a9a', '#4a2a5c'], a: 1, b: 0, s: 1.12},
  {y: 806, k: 1, o: 0.05, c: ['#5a9a5c', '#2a5a38'], a: 4, b: 2, hat: true, s: 1.2}, {y: 806, k: 1, o: 0.56, c: ['#d9694a', '#7a2f28'], a: 5, b: 3, s: 1.2},
];
const wavy = (y: number, a: number, L: number, ph: number, bot: number) => { let d = `M-80 ${y}`; for (let x = -80; x <= 2080; x += 20) d += `L${x} ${(y + a * Math.sin((x / L + ph) * 6.28318)).toFixed(1)}`; return d + `V${bot}H-80Z`; };

export const F486FloatingMarket: React.FC = () => {
  const t = useT(), PER = 2700;
  return (
    <AbsoluteFill style={{background: '#1f8f97'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="pp" width="140" height="140" patternUnits="userSpaceOnUse">{Array.from({length: 34}, (_, i) => <path key={i} d={`M${(i * 43) % 140} ${(i * 79) % 140}l${7 + (i % 5) * 3} ${(i % 3) * 4 - 4}`} stroke={i % 2 ? '#fff' : '#04262e'} strokeWidth={1.5} opacity={0.13} />)}</pattern></defs>
        <rect width={W} height={H} fill="#1f8f97" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={wavy(190 + i * 180, 22, 540, i * 0.23 + (i % 2 ? t : -t), 1200)} fill={['#2a9ea3', '#239399', '#2da7aa', '#26999e', '#1f8f97'][i]} />)}
        {Array.from({length: 26}, (_, i) => { const p = (i * 0.61803 + (i % 2 ? t : -t) + 1) % 1; return <path key={i} d="M0 0q26 -13 52 0t52 0" transform={`translate(${p * 2100 - 130} ${230 + ((i * 137) % 760)})`} stroke="#a8e6dc" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.55} />; })}
        {/* sampan + jejak air */}
        {BO.map((b, i) => { const p = (((b.o + b.k * t) % 1) + 1) % 1, x = p * PER - 390, y = b.y + 10 * wave(t, 1, b.o); return <g key={i} transform={`translate(${x} ${y}) scale(${b.k * b.s} ${b.s})`}>{[0, 1, 2].map((q) => { const s = (q / 3 + t * 5) % 1; return <g key={q} opacity={0.6 * (1 - s)}><path d={`M${-230 - s * 180} ${-26 - s * 60}q-40 -8 -80 ${-16}M${-230 - s * 180} ${26 + s * 60}q-40 8 -80 16`} stroke="#d6f7ef" strokeWidth={7} fill="none" strokeLinecap="round" /></g>; })}<path d={`M270 0Q240 ${-60} 150 -84M270 0Q240 60 150 84`} stroke="#d6f7ef" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} /><Boat c={b.c} a={b.a} b={b.b} t={t} p={b.o} hat={b.hat} /></g>; })}
        {/* jeti atas bawah */}
        <g><path d="M-20 -20H1940V118H-20Z" fill="#062f38" opacity={0.3} transform="translate(0 18)" /><rect x={-20} y={-20} width={1960} height={138} fill="#b5733c" />{Array.from({length: 42}, (_, i) => <g key={i}><rect x={i * 47 - 12} y={-20} width={43} height={138} fill={['#c98749', '#d99858', '#be7b40'][i % 3]} /><path d={`M${i * 47 + 2} 8v60`} stroke="#8a5428" strokeWidth={2.4} opacity={0.5} /></g>)}<rect x={-20} y={98} width={1960} height={20} fill="#8a5428" /></g>
        {[[170, '#e8574a'], [560, '#f2b23a'], [1330, '#4f9fc4'], [1720, '#e8574a']].map(([x, c], i) => <g key={i} transform={`translate(${x} 40) rotate(${1.6 * wave(t, 1, i * 0.25)})`}><Sh d="M-120 -80H120L132 74Q99 96 66 74Q33 96 0 74Q-33 96 -66 74Q-99 96 -132 74Z" f={c as string} k={14} />{[-90, -30, 30, 90].map((q, j) => <path key={j} d={`M${q - 14} -80H${q + 16}L${q * 1.1 + 18} 80Q${q * 1.1} 92 ${q * 1.1 - 16} 80Z`} fill="#fff6e2" />)}</g>)}
        <path d="M-20 1040C300 1010 520 1050 820 1030C1200 1006 1500 1050 1940 1014V1100H-20Z" fill="#062f38" opacity={0.3} transform="translate(0 -14)" /><path d="M-20 1040C300 1010 520 1050 820 1030C1200 1006 1500 1050 1940 1014V1100H-20Z" fill="#3f8a4c" />
        {[[120, 1010, 0], [330, 1046, 40], [1620, 1000, 20], [1830, 1020, -30], [1490, 1050, 70], [1010, 1064, 0]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 4 * wave(t, 1, i * 0.2)})`}>{[-70, -42, -14, 14, 42, 70].map((q, j) => <g key={q} transform={`rotate(${q})`}><Sh d="M0 0C-24 -40 -20 -110 0 -146C20 -110 24 -40 0 0Z" f={j % 2 ? '#5fae5a' : '#2f7a45'} k={5} /></g>)}</g>)}
        {[[700, 985, 1], [800, 1002, 0.7], [620, 1010, 0.62], [1240, 985, 0.9], [1330, 1010, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 5 * wave(t, 1, i * 0.21)} ${y}) rotate(${i * 70 + 6 * wave(t, 1, i * 0.3)}) scale(${s})`}><Sh d="M0 0L52 -18A55 55 0 1 0 52 18Z" f="#6fbf6a" k={7} />{i % 2 === 0 && <g>{[0, 45, 90, 135, 180, 225, 270, 315].map((q) => <ellipse key={q} cy={-15} rx={7.5} ry={17} transform={`rotate(${q})`} fill="#ffd3e2" stroke="#ff8fb4" strokeWidth={1.5} />)}<circle r={7} fill="#ffd83d" /></g>}</g>)}
        <rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
