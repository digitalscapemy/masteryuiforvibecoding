import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph dua warna: walker beroda berbakul bunga berjalan di laluan taman, bukit berulang di belakang. Ruang teks langit. */
const P = '#ff5f8f', B = '#2348c9', C = '#fbf5e6';
const cur = (y: number, a: number, k: number, ph: number) => { let d = `M0 1080`; for (let x = 0; x <= W * 2; x += 24) d += `L${x} ${(y + a * Math.sin(TAU * (k * x / W + ph)) + a * 0.4 * Math.sin(TAU * (2 * k * x / W + ph * 2))).toFixed(1)}`; return d + `L${W * 2} 1080Z`; };
const TR = (() => { const r = mulberry32(6); return Array.from({length: 8}, (_, i) => ({x: ((i + r() * 0.6) / 8) * W, s: 0.7 + r() * 0.5, k: r() > 0.5})); })(), TU = (() => { const r = mulberry32(16); return Array.from({length: 22}, (_, i) => ({x: ((i + r() * 0.7) / 22) * W, s: 0.7 + r() * 0.6, k: Math.floor(r() * 3), p: r()})); })();
const Pan: React.FC<{t: number; k: number; children: React.ReactNode}> = ({t, k, children}) => <g transform={`translate(${-((t * k) % 1) * W} 0)`}>{children}</g>;
const Tulip: React.FC<{c: string; o: string}> = ({c, o}) => <g><path d="M-26 -40C-30 -10 -14 8 0 8C14 8 30 -10 26 -40L12 -22L0 -46L-12 -22Z" fill={c} /><path d="M0 -46L12 -22L26 -40C30 -10 14 8 0 8C8 -8 8 -26 0 -46Z" fill={o} opacity={0.55} /></g>;
export const D426WalkerRiso: React.FC = () => {
  const t = useT(), st = wave(t, 5), bob = Math.abs(wave(t, 5)) * 5, wh = t * 360 * 5;
  const Walker = <g strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M0 -430L-70 -30M0 -430L150 -60M-30 -230H76M-46 -130H112" strokeWidth={24} /><path d="M-90 -452H20Q44 -452 40 -430" strokeWidth={28} /></g>;
  return (
    <AbsoluteFill style={{background: C}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <pattern id="h1" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(22)"><circle cx="7" cy="7" r="3.6" fill={P} /></pattern><pattern id="h2" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(67)"><circle cx="7" cy="7" r="3.2" fill={B} /></pattern><pattern id="h3" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="6" cy="6" r="4.6" fill={B} /></pattern>
        <pattern id="gn" width="120" height="120" patternUnits="userSpaceOnUse">{Array.from({length: 40}, (_, i) => { const r = mulberry32(i + 9); return <circle key={i} cx={r() * 120} cy={r() * 120} r={0.7 + r() * 1.3} fill={C} />; })}</pattern>
        <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" /><stop offset="0.45" stopColor="#222" /><stop offset="1" stopColor="#fff" /></linearGradient><mask id="mk"><rect width={W} height={760} fill="url(#fd)" /></mask>
      </defs>
      <rect width={W} height={760} fill="url(#h1)" mask="url(#mk)" />
      <circle cx={420} cy={430} r={190} fill={P} /><circle cx={432} cy={440} r={190} fill="url(#h2)" opacity={0.5} />
      <Pan t={t} k={1}>{[0, W].map((o) => [[300, 200, 1], [1000, 140, 1.3], [1560, 260, 0.9]].map(([x, y, s], i) => <g key={`${o}${i}`} transform={`translate(${x + o} ${y}) scale(${s})`}><path d="M-120 20C-140 -10 -100 -36 -76 -24C-64 -64 0 -66 16 -34C40 -56 90 -40 86 -10C120 -10 130 20 104 20Z" fill={C} stroke={B} strokeWidth={6} /><path d="M-60 6H40" stroke={P} strokeWidth={7} strokeLinecap="round" /></g>))}</Pan>
      <Pan t={t} k={1}><path d={cur(690, 40, 1, 0.2)} fill="url(#h2)" /><path d={cur(690, 40, 1, 0.2)} fill="none" stroke={B} strokeWidth={6} /></Pan>
      <Pan t={t} k={2}><path d={cur(770, 22, 2, 0.6)} fill={P} />{[0, W].map((o) => TR.map((q, i) => <g key={`${o}${i}`} transform={`translate(${q.x + o} 790) scale(${q.s})`}><path d="M-9 0H9V-90H-9Z" fill={B} />{q.k ? <><circle cy={-160} r={92} fill={P} /><circle cx={8} cy={-154} r={92} fill="url(#h3)" /></> : <><path d="M0 -290L84 -60H-84Z" fill={C} /><path d="M6 -286L90 -56H-78Z" fill="url(#h3)" /></>}</g>))}</Pan>
      <rect y={850} width={W} height={230} fill={C} /><rect y={850} width={W} height={230} fill="url(#h1)" opacity={0.7} /><path d="M0 850H1920V866H0Z" fill={B} /><Pan t={t} k={4}>{Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 160} 950h70M${i * 160 + 90} 1000h34`} stroke={P} strokeWidth={9} strokeLinecap="round" />)}</Pan>
      <g transform={`translate(960 ${916 - bob}) rotate(${st * 1.4})`}>
        <g stroke="url(#h3)" transform="translate(84 -16)">{Walker}</g><g stroke={P} transform="translate(8 9)">{Walker}</g><g stroke={B}>{Walker}</g><path d="M-90 -452H-10" stroke={P} strokeWidth={30} strokeLinecap="round" />
        {/* bakul bunga */}
        {[[10, -330, -16, 0], [58, -368, -4, 1], [104, -348, 10, 2], [146, -318, 22, 0], [34, -300, -24, 2], [124, -290, 14, 1]].map(([x, y, r, k], i) => <g key={i} transform={`translate(${x + wave(t, 5, 0.1 + i * 0.05) * 6} ${y}) rotate(${r + wave(t, 5, 0.15 + i * 0.06) * 6})`}><path d={`M0 6V${110}`} stroke={B} strokeWidth={8} /><path d="M0 60C20 40 34 40 44 24C46 50 30 70 0 76Z" fill={B} />{k === 1 ? <g>{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-24} rx={14} ry={24} fill={C} stroke={B} strokeWidth={5} />)}<circle r={13} fill={P} /></g> : <Tulip c={k ? C : P} o={B} />}</g>)}
        <path d="M-6 -250H168L148 -130H18Z" fill={C} /><path d="M-6 -250H168L148 -130H18Z" fill="url(#h1)" /><path d="M-6 -250H168L148 -130H18Z" fill="none" stroke={B} strokeWidth={9} strokeLinejoin="round" /><path d="M0 -214H162M8 -176H156M36 -250L48 -130M80 -250L82 -130M124 -250L116 -130" stroke={B} strokeWidth={5} /><path d="M-16 -254H178" stroke={B} strokeWidth={18} strokeLinecap="round" />
      </g>
      {[[890, 912], [1112, 912]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y - bob * 0.3})`}><circle cx={6} cy={7} r={48} fill={P} /><circle r={48} fill={B} /><circle r={28} fill={C} /><g transform={`rotate(${wh})`}><path d="M-26 0H26M0 -26V26" stroke={B} strokeWidth={8} /></g><circle r={9} fill={P} /></g>)}
      <ellipse cx={1010} cy={972} rx={240} ry={13} fill="url(#h3)" />
      <Pan t={t} k={5}>{[0, W].map((o) => TU.map((q, i) => <g key={`${o}${i}`} transform={`translate(${q.x + o} 1090) scale(${q.s}) rotate(${wave(t, 2, q.p) * 5})`}><path d="M0 0V-90" stroke={B} strokeWidth={9} /><path d="M0 -10C-34 -30 -40 -60 -44 -80C-14 -70 0 -40 0 -10ZM0 -6C30 -24 38 -50 40 -66C14 -58 0 -34 0 -6Z" fill={B} /><g transform="translate(0 -92)"><Tulip c={q.k ? P : C} o={B} /></g></g>))}</Pan>
      <rect width={W} height={H} fill="url(#gn)" opacity={0.7} />
    </svg></AbsoluteFill>
  );
};
