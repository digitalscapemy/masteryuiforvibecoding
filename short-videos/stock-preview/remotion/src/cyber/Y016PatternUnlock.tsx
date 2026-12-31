import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const CX = 640, CY = 540, D = 250, PT = [0, 4, 3, 7, 8, 5, 1].map((i) => [CX + ((i % 3) - 1) * D, CY + (Math.floor(i / 3) - 1) * D, i]);
const LEN = [0]; PT.forEach((p, i) => i && LEN.push(LEN[i - 1] + Math.hypot(p[0] - PT[i - 1][0], p[1] - PT[i - 1][1])));
const r = mulberry32(3), BW = 150, BH = 62;
const BRICK = Array.from({length: 18 * 15}, (_, i) => { const y = Math.floor(i / 15), x = i % 15; return [x * BW - (y % 2) * 75 - 60, y * BH, 24 + r() * 14, r()]; });

/** Corak buka kunci sembilan titik sebagai tiub neon di dinding bata: garis dilukis, bertukar hijau, padam. */
export const Y016PatternUnlock: React.FC = () => {
  const t = useT();
  const u = (t + 0.35) % 1, L = LEN[LEN.length - 1], d = L * Math.min(1, Math.max(0, (u - 0.04) / 0.42)), ok = ss(0.5, 0.52, u), off = 1 - ss(0.86, 0.94, u);
  const blink = ok > 0 && u < 0.6 ? (Math.floor(u * 50) % 2 ? 0.55 : 1) : 1, c = ok > 0.5 ? '#4dff9b' : '#ff3f9e', path = 'M' + PT.map((p) => `${p[0]} ${p[1]}`).join('L');
  const flick = 0.94 + 0.06 * wave(t, 13) * wave(t, 5), P = off * blink * flick;
  return (
    <AbsoluteFill style={{background: '#150a10'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="g" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={900}><stop offset="0" stopColor={c} stopOpacity="0.55" /><stop offset="0.45" stopColor={c} stopOpacity="0.2" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>
          <radialGradient id="v" cx="0.35" cy="0.5" r="0.85"><stop offset="0.3" stopColor="#0a0408" stopOpacity="0" /><stop offset="1" stopColor="#0a0408" stopOpacity="0.85" /></radialGradient>
          <radialGradient id="dg"><stop offset="0" stopColor="#7fe6ff" stopOpacity="0.5" /><stop offset="1" stopColor="#7fe6ff" stopOpacity="0" /></radialGradient>
          <radialGradient id="hd"><stop offset="0" stopColor="#fff" /><stop offset="0.3" stopColor={c} stopOpacity="0.8" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#120a0d" />
        {BRICK.map(([x, y, v, q], i) => <g key={i}><rect x={x + 3} y={y + 3} width={BW - 7} height={BH - 7} rx={5} fill={`rgb(${v + 26 + q * 20},${v + 2},${v + 6})`} /><path d={`M${x + 8} ${y + 6}H${x + BW - 10}`} stroke="#c98a8a" strokeWidth={2} opacity={0.14} /></g>)}
        <rect width={W} height={H} fill="url(#g)" opacity={(0.15 + 0.85 * Math.min(1, d / L)) * P} />
        <rect width={W} height={H} fill="url(#v)" />
        {/* panel akrilik */}
        <rect x={CX - 400} y={CY - 400} width={800} height={800} rx={70} fill="#fff" opacity={0.035} /><rect x={CX - 400} y={CY - 400} width={800} height={800} rx={70} fill="none" stroke="#7fe6ff" strokeWidth={22} opacity={0.14 * flick} /><rect x={CX - 400} y={CY - 400} width={800} height={800} rx={70} fill="none" stroke="#7fe6ff" strokeWidth={8} opacity={0.9} /><rect x={CX - 400} y={CY - 400} width={800} height={800} rx={70} fill="none" stroke="#eafcff" strokeWidth={3} />
        {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => <g key={`${a}${b}`}><circle cx={CX + a * 340} cy={CY + b * 340} r={10} fill="#8a8f98" /><circle cx={CX + a * 340 - 2} cy={CY + b * 340 - 2} r={5} fill="#e8edf2" /></g>)}
        <path d={`M${CX + 200} 140V60Q${CX + 200} 20 ${CX + 260} 20H1500Q1560 20 1560 -20`} fill="none" stroke="#050304" strokeWidth={9} />
        {Array.from({length: 9}, (_, i) => { const x = CX + ((i % 3) - 1) * D, y = CY + (Math.floor(i / 3) - 1) * D, j = PT.findIndex((p) => p[2] === i), on = j >= 0 && d >= LEN[j] && d > 0 ? P : 0, k = j >= 0 ? Math.min(1, Math.max(0, (d - LEN[j]) / 260)) : 0;
          return <g key={i}><circle cx={x} cy={y} r={95} fill="url(#dg)" opacity={0.6 * (1 - on)} /><circle cx={x} cy={y} r={19} fill="none" stroke="#7fe6ff" strokeWidth={7} opacity={1 - on * 0.9} /><circle cx={x} cy={y} r={19} fill="none" stroke="#fff" strokeWidth={2.5} opacity={1 - on} />
            {on > 0 && <><circle cx={x} cy={y} r={48} fill="none" stroke={c} strokeWidth={22} opacity={0.2 * on} /><circle cx={x} cy={y} r={48} fill="none" stroke={c} strokeWidth={8} opacity={on} /><circle cx={x} cy={y} r={48} fill="none" stroke="#fff" strokeWidth={3} opacity={on} /><circle cx={x} cy={y} r={17} fill="#fff" opacity={on} />{k < 1 && <circle cx={x} cy={y} r={50 + 70 * k} fill="none" stroke={c} strokeWidth={6 * (1 - k)} opacity={1 - k} />}</>}</g>; })}
        {d > 0 && <g fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${d} ${L + 50}`} opacity={P}><path d={path} stroke={c} strokeWidth={54} opacity={0.13} /><path d={path} stroke={c} strokeWidth={30} opacity={0.24} /><path d={path} stroke={c} strokeWidth={14} /><path d={path} stroke="#fff" strokeWidth={5.5} /></g>}
        {d > 0 && d < L && (() => { let i = 1; while (LEN[i] < d) i++; const k = (d - LEN[i - 1]) / (LEN[i] - LEN[i - 1]), x = PT[i - 1][0] + (PT[i][0] - PT[i - 1][0]) * k, y = PT[i - 1][1] + (PT[i][1] - PT[i - 1][1]) * k; return <circle cx={x} cy={y} r={90} fill="url(#hd)" />; })()}
      </svg>
    </AbsoluteFill>
  );
};
