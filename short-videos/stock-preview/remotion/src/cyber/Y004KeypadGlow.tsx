import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const SH = ['M0 -30L30 24H-30Z', 'M-26 -26H26V26H-26Z', 'M0 -32L32 0L0 32L-32 0Z', 'M-28 0A28 28 0 1 1 28 0A28 28 0 1 1 -28 0Z', 'M-10 -30H10V-10H30V10H10V30H-10V10H-30V-10H-10Z', 'M0 -32L28 -16V16L0 32L-28 16V-16Z', 'M0 30L-30 -24H30Z', 'M-30 -8H30V8H-30Z', 'M0 -32L9 -10L32 -10L13 5L20 28L0 14L-20 28L-13 5L-32 -10L-9 -10Z', 'M-30 -22H-10V-4H10V14H30V30H-10V12H-30Z', 'M-30 0A30 30 0 0 1 30 0Z', 'M-26 -26L26 26M26 -26L-26 26'];
const SEQ = [4, 0, 8, 5, 10, 3];
/** Pad kekunci neon: butang bentuk ditekan ikut turutan, enam lampu terisi, jalur akses jadi hijau. */
export const Y004KeypadGlow: React.FC = () => {
  const t = useT();
  const at = (i: number) => 0.08 + i * 0.09, ok = Math.min(1, Math.max(0, (t - 0.6) / 0.03)) * (1 - Math.min(1, Math.max(0, (t - 0.88) / 0.05)));
  const C = ok > 0.5 ? '#3dffb0' : '#ff3fb4';
  return (
    <AbsoluteFill style={{background: '#12062b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a0f66" /><stop offset="0.5" stopColor="#1b0a42" /><stop offset="1" stopColor="#081339" /></linearGradient>
          <radialGradient id="mg"><stop offset="0" stopColor={C} stopOpacity="0.6" /><stop offset="1" stopColor={C} stopOpacity="0" /></radialGradient>
          <radialGradient id="cy"><stop offset="0" stopColor="#29d8ff" stopOpacity="0.55" /><stop offset="1" stopColor="#29d8ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="pan" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4b3a86" /><stop offset="0.4" stopColor="#241a52" /><stop offset="1" stopColor="#110c2e" /></linearGradient>
          <linearGradient id="btn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b4aa8" /><stop offset="0.5" stopColor="#33266f" /><stop offset="1" stopColor="#1e1648" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 13}, (_, i) => <g key={i}><path d={`M${i * 160} 0V${H}`} stroke="#0a0420" strokeWidth={5} opacity={0.55} /><path d={`M${i * 160 + 4} 0V${H}`} stroke="#a26bff" strokeWidth={1.5} opacity={0.2} /></g>)}
        {[215, 430, 645, 860].map((y) => <path key={y} d={`M0 ${y}H${W}`} stroke="#0a0420" strokeWidth={5} opacity={0.5} />)}
        <circle cx={1500} cy={150} r={640} fill="url(#cy)" opacity={0.8 + 0.12 * wave(t, 2)} /><circle cx={560} cy={560} r={900} fill="url(#mg)" opacity={0.72 + 0.1 * wave(t, 3)} />
        {/* tiub neon latar */}
        {[0, 1, 2].map((i) => { const c = ['#29d8ff', '#ff3fb4', '#ffb23f'][i], d = `M1120 ${840 + i * 46}H1560L1660 ${740 + i * 46}H${W}`; return <g key={i} fill="none" strokeLinejoin="round"><path d={d} stroke={c} strokeWidth={26} opacity={0.16} /><path d={d} stroke={c} strokeWidth={9} /><path d={d} stroke="#fff" strokeWidth={3} opacity={0.85} /><path d={d} stroke="#fff" strokeWidth={9} strokeDasharray="70 900" strokeDashoffset={-t * 970 * (1 + (i % 2)) + i * 200} strokeLinecap="round" /></g>; })}
        <rect x={276} y={70} width={620} height={980} rx={60} fill="#05020f" opacity={0.55} />
        <rect x={250} y={44} width={620} height={980} rx={60} fill="url(#pan)" /><rect x={250} y={44} width={620} height={980} rx={60} fill="none" stroke={C} strokeWidth={5} /><rect x={250} y={44} width={620} height={980} rx={60} fill="none" stroke={C} strokeWidth={22} opacity={0.18} />
        {[[290, 84], [830, 84], [290, 984], [830, 984]].map(([x, y]) => <g key={x + y}><circle cx={x} cy={y} r={11} fill="#0a0620" /><path d={`M${x - 6} ${y - 6}l12 12`} stroke="#8d7be0" strokeWidth={3} /></g>)}
        <rect x={320} y={120} width={480} height={112} rx={26} fill="#080420" /><rect x={320} y={120} width={480} height={112} rx={26} fill="none" stroke="#6f5bd0" strokeWidth={3} />
        {SEQ.map((_, i) => { const k = Math.min(1, Math.max(0, (t - at(i)) / 0.02)) * (1 - Math.min(1, Math.max(0, (t - 0.9) / 0.03))); return <g key={i} transform={`translate(${372 + i * 75} 176)`}><circle r={20} fill="none" stroke="#6f5bd0" strokeWidth={4} /><circle r={34 * k} fill={C} opacity={0.3} /><circle r={17 * k} fill={ok > 0.5 ? '#baffdf' : '#ffd0ee'} /></g>; })}
        {SH.map((d, i) => {
          const x = 392 + (i % 3) * 168, y = 344 + Math.floor(i / 3) * 168, j = SEQ.indexOf(i), p = j < 0 ? 0 : pulse(t, at(j), 0.022), g = Math.max(p, ok * (0.35 + 0.25 * wave(t, 6, i * 0.08)));
          const c = ok > 0.5 ? '#3dffb0' : i % 2 ? '#29d8ff' : '#ff5fc4', k = j < 0 ? 0 : (t - at(j)) / 0.09;
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect x={-68} y={-58} width={136} height={136} rx={34} fill="#070318" /><g transform={`translate(0 ${10 * p})`}>
                <rect x={-68} y={-68} width={136} height={136} rx={34} fill="url(#btn)" /><rect x={-68} y={-68} width={136} height={136} rx={34} fill={c} opacity={0.55 * g} /><rect x={-65} y={-65} width={130} height={130} rx={31} fill="none" stroke={c} strokeWidth={3.5} opacity={0.55 + 0.45 * g} />
                <path d={d} fill={i === 11 ? 'none' : c} stroke={c} strokeWidth={i === 11 ? 13 : 3} strokeLinejoin="round" strokeLinecap="round" /><path d={d} fill={i === 11 ? 'none' : '#fff'} stroke="#fff" strokeWidth={i === 11 ? 6 : 0} strokeLinecap="round" opacity={0.25 + 0.75 * g} />
              </g>
              {k > 0 && k < 1 && <rect x={-68 - 60 * k} y={-68 - 60 * k} width={136 + 120 * k} height={136 + 120 * k} rx={34 + 40 * k} fill="none" stroke={c} strokeWidth={7 * (1 - k)} opacity={1 - k} />}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
