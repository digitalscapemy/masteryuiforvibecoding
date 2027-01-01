// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const N = 8, PIC = [
  <g key="0"><circle cx={0} cy={-40} r={54} fill="#ffb347" /><path d="M-130 70L-50 -10L10 50L60 10L130 76V130H-130Z" fill="#7a5fe0" /><path d="M-130 100L-20 50L130 110V130H-130Z" fill="#5a3fc0" /></g>,
  <g key="1">{[60, 110, 84, 150, 120].map((h, i) => <rect key={i} x={-104 + i * 44} y={110 - h} width={30} height={h} rx={10} fill={i === 3 ? '#ff8a4c' : '#7a5fe0'} />)}</g>,
  <g key="2"><circle r={92} fill="none" stroke="#e3dafc" strokeWidth={30} /><path d="M0 -92A92 92 0 1 1 -80 46" fill="none" stroke="#ff8a4c" strokeWidth={30} strokeLinecap="round" /></g>,
  <g key="3"><path d="M-44 -64L66 0L-44 64Z" fill="#7a5fe0" stroke="#7a5fe0" strokeWidth={24} strokeLinejoin="round" /></g>,
  <g key="4"><path d="M0 92C-150 -10 -90 -104 0 -40C90 -104 150 -10 0 92Z" fill="#ff6f8f" /></g>,
  <g key="5"><path d={'M-110 40C-70 -80 -40 -80 0 10S70 90 110 -50'} fill="none" stroke="#7a5fe0" strokeWidth={18} strokeLinecap="round" /><circle cx={110} cy={-50} r={19} fill="#ff8a4c" /></g>,
  <g key="6">{[0, 1, 2, 3].map((i) => <rect key={i} x={-98 + (i % 2) * 104} y={-98 + Math.floor(i / 2) * 104} width={92} height={92} rx={22} fill={['#7a5fe0', '#ffb347', '#ff6f8f', '#58c9b4'][i]} />)}</g>,
  <g key="7"><path d="M0 -104L30 -32L106 -28L46 20L66 94L0 52L-66 94L-46 20L-106 -28L-30 -32Z" fill="#ffb347" stroke="#ffb347" strokeWidth={10} strokeLinejoin="round" /></g>];
/** kad kaca melengkung berputar dalam arka: kad bergerak satu langkah. */
export const Z0937GlassCarousel: React.FC = () => {
  const t = useT();
  const s = t * N;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" u={[0, 0, W, H]} s={[[0, '#e9defc'], [0.5, '#cdbcf5'], [1, '#f6c9b8']]} /><LG id="gc" u={[-160, -230, 160, 230]} s={[[0, '#fff', 0.78], [0.5, '#fff', 0.38], [1, '#fff', 0.55]]} /><RG id="b1" s={[[0, '#ff9a5c', 0.75], [1, '#ff9a5c', 0]]} /><RG id="b2" s={[[0, '#7f5cf0', 0.65], [1, '#7f5cf0', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={620 + 120 * wave(t, 1)} cy={760} r={470} fill="url(#b1)" /><circle cx={1340 - 120 * wave(t, 1)} cy={560} r={480} fill="url(#b2)" />
        {rg(N + 1, (i) => { const k = i - N / 2 + (1 - fr(s)) - 0.5, id = ((i + Math.floor(s + 1e-6)) % N + N) % N, a = k * 15.5, near = Math.exp(-(k * k) / 1.1), sc = 0.86 + 0.24 * near; return [near, <g key={i} transform={`rotate(${a} 960 2060) translate(960 ${660 - 26 * near}) scale(${sc})`}><rect x={-158} y={-214} width={336} height={470} rx={44} fill="#4a2f9a" opacity={0.1 + 0.1 * near} transform="translate(6 26)" /><rect x={-168} y={-230} width={336} height={470} rx={44} fill="url(#gc)" stroke="#fff" strokeWidth={4} /><g transform="translate(0 -56)">{PIC[id]}</g><rect x={-120} y={132} width={170} height={18} rx={9} fill="#5a3fc0" opacity={0.55} /><rect x={-120} y={168} width={110} height={14} rx={7} fill="#5a3fc0" opacity={0.3} /><circle cx={110} cy={158} r={25} fill="#ff8a4c" /><path d="M103 147L120 158L103 169Z" fill="#fff" /><path d="M-136 -206h120" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.9} /></g>]; }).sort((a, b) => a[0] - b[0]).map((q) => q[1])}
        {rg(N, (i) => { const d = Math.abs(fr((i - s) / N + 0.5) - 0.5) * N, k = Math.max(0, 1 - d); return <rect key={i} x={960 - 16 * N + i * 32 - 8 * k + 6} y={1004} width={18 + 18 * k} height={14} rx={7} fill={k > 0.5 ? '#ff8a4c' : '#fff'} opacity={0.55 + 0.45 * k} />; })}
      </svg>
    </AbsoluteFill>
  );
};
