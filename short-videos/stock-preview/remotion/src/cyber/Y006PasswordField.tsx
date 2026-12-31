import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const bk = (k: number) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2);
const N = 12, mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const COL = [[255, 86, 110], [255, 178, 64], [86, 232, 160]];

/** Medan kata laluan kaca: titik ditaip satu demi satu, meter kekuatan naik, mangga tertutup. */
export const Y006PasswordField: React.FC = () => {
  const t = useT();
  const typed = (i: number) => bk((t - 0.05 - i * 0.036) / 0.035) * (1 - ss(0.86 + (N - i) * 0.006, 0.89 + (N - i) * 0.006, t));
  const n = Array.from({length: N}, (_, i) => Math.min(1, typed(i))).reduce((a, b) => a + b, 0), p = n / N;
  const col = p < 0.5 ? mix(COL[0], COL[1], p * 2) : mix(COL[1], COL[2], p * 2 - 1);
  const lock = ss(0.55, 0.62, t) - ss(0.84, 0.88, t), caret = 530 + n * 72;
  const blob = (x: number, y: number, r: number, id: string, ph: number) => <circle cx={x + wave(t, 1, ph) * 90} cy={y + wave(t, 1, ph + 0.25) * 60} r={r} fill={`url(#${id})`} />;
  return (
    <AbsoluteFill style={{background: '#1a1148'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2b1a78" /><stop offset="0.5" stopColor="#1c1560" /><stop offset="1" stopColor="#0c2a63" /></linearGradient>
          {[['a', '#ff5fc8'], ['b', '#3fc6ff'], ['c', '#8a5bff'], ['d', '#38f0b0']].map(([k, c]) => <radialGradient key={k} id={k}><stop offset="0" stopColor={c} stopOpacity="0.85" /><stop offset="0.5" stopColor={c} stopOpacity="0.35" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.36" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.12" /><stop offset="1" stopColor="#fff" stopOpacity="0.2" /></linearGradient>
          <linearGradient id="ed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.15" /><stop offset="1" stopColor="#fff" stopOpacity="0.6" /></linearGradient>
          <linearGradient id="ps" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0530" stopOpacity="0.55" /><stop offset="1" stopColor="#0a0530" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {blob(420, 760, 520, 'a', 0)}{blob(1530, 520, 560, 'b', 0.4)}{blob(980, 980, 480, 'c', 0.7)}{blob(1720, 1000, 380, 'd', 0.2)}
        {[[300, 560, 66, 0.1], [1660, 420, 46, 0.5], [1560, 930, 84, 0.8], [430, 950, 36, 0.3]].map(([x, y, r, ph], i) => <g key={i} transform={`translate(${x} ${y + wave(t, 1, ph) * 24})`}><circle r={r} fill="url(#gl)" stroke="url(#ed)" strokeWidth={2.5} /><ellipse cx={-r * 0.35} cy={-r * 0.45} rx={r * 0.28} ry={r * 0.16} fill="#fff" opacity={0.6} transform="rotate(-35)" /></g>)}
        <rect x={400} y={900} width={1120} height={90} rx={40} fill="url(#ps)" />
        <rect x={360} y={440} width={1200} height={460} rx={56} fill="#2c2380" opacity={0.42} /><rect x={360} y={440} width={1200} height={460} rx={56} fill="url(#gl)" stroke="url(#ed)" strokeWidth={3} />
        {/* medan */}
        <rect x={430} y={520} width={1060} height={150} rx={75} fill="#120b45" opacity={0.62} /><rect x={430} y={520} width={1060} height={150} rx={75} fill="none" stroke={col} strokeWidth={5} opacity={0.35 + 0.65 * p} />
        {Array.from({length: N}, (_, i) => { const k = Math.max(0, typed(i)); return <g key={i} transform={`translate(${530 + i * 72} 595) scale(${k})`}><circle r={21} fill="#fff" /><circle r={21} fill={col} opacity={0.35} /><circle cx={-6} cy={-7} r={6} fill="#fff" /></g>; })}
        <rect x={caret - 32} y={562} width={5} height={66} rx={2.5} fill="#fff" opacity={wave(t, 10) > 0 ? 0.95 : 0.15} />
        {/* mangga */}
        <g transform="translate(1425 600)"><path d={`M-20 -6V${-26 - 12 * (1 - lock)}a20 20 0 0 1 40 0V${-6 - 22 * (1 - lock)}`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" /><rect x={-32} y={-10} width={64} height={48} rx={12} fill={lock > 0.5 ? '#56e8a0' : '#fff'} /><circle cy={10} r={7} fill="#241a6b" /><rect x={-3} y={10} width={6} height={16} rx={3} fill="#241a6b" /></g>
        {/* meter kekuatan */}
        {[0, 1, 2, 3].map((i) => { const k = Math.min(1, Math.max(0, p * 4 - i)); return <g key={i}><rect x={470 + i * 250} y={738} width={230} height={26} rx={13} fill="#120b45" opacity={0.6} /><rect x={470 + i * 250} y={738} width={230 * k} height={26} rx={13} fill={col} /></g>; })}
        {[0, 1, 2].map((i) => { const k = ss(0.18 + i * 0.12, 0.22 + i * 0.12, t) - ss(0.88, 0.92, t); return <g key={i} transform={`translate(${500 + i * 330} 824)`}><circle r={19} fill="#120b45" opacity={0.6} /><circle r={19 * k} fill="#56e8a0" /><path d="M-8 0L-2 7L9 -7" fill="none" stroke="#1a1148" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={k} /><rect x={36} y={-8} width={190 - i * 34} height={16} rx={8} fill="#fff" opacity={0.3 + 0.4 * k} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
