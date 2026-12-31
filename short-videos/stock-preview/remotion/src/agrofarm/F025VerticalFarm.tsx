import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Ladang menegak sains fiksyen: rak LED ungu, lif robot memindahkan dulang antara tingkat, cahaya pertumbuhan menyapu. */
const RX = [640, 1056, 1472], RW = 372, LV = 5, LH = 172, Y0 = 96;
const PLT = (() => { const r = mulberry32(25); return Array.from({length: 3 * LV * 9}, () => ({s: 0.72 + r() * 0.4, k: Math.floor(r() * 3), p: r()})); })();
const sm = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * k * (k * (k * 6 - 15) + 10); };
const Sprig: React.FC<{k: number; s: number; w: number}> = ({k, s, w}) => { const c = [['#3ff0a0', '#1b9f78'], ['#ff6bd6', '#a02f9a'], ['#8cff7a', '#2f9a63']][k]; return (
  <g transform={`scale(${s})`}>{k === 1 ? [-62, -30, 0, 30, 62].map((a, i) => <path key={i} transform={`rotate(${a + w})`} d="M0 0C-16 -18 -18 -46 0 -64C18 -46 16 -18 0 0Z" fill={i % 2 ? c[1] : c[0]} />) : k === 0 ? [-70, 70, -44, 44, -18, 18, 0].map((a, i) => <path key={i} transform={`rotate(${a + w})`} d="M0 0C-24 -14 -26 -44 -12 -54Q0 -66 12 -54C26 -44 24 -14 0 0Z" fill={i % 2 ? c[1] : c[0]} stroke="#0b4a44" strokeWidth={2.500} />) : <><path d={`M0 0Q${w} -30 ${w * 1.5} -64`} stroke={c[1]} strokeWidth={5} fill="none" />{[-20, -38, -56].map((y, i) => <g key={i} transform={`translate(${w * -y * 0.022} ${y})`}><path d="M0 0C-12 -14 -28 -14 -34 -4C-24 6 -8 6 0 0ZM0 0C12 -14 28 -14 34 -4C24 6 8 6 0 0Z" fill={i % 2 ? c[1] : c[0]} /></g>)}</>}</g>); };

export const F025VerticalFarm: React.FC = () => {
  const t = useT();
  // lif: tingkat 4 -> 1 -> 3 -> 0 -> 4
  const seq = [4, 1, 3, 0, 4]; let ly = 4; for (let i = 0; i < 4; i++) ly += (seq[i + 1] - seq[i]) * sm(i / 4 + 0.05, i / 4 + 0.19, t); const LYY = Y0 + ly * LH + 118;
  const arm = Array.from({length: 4}, (_, i) => pulse(t, (i + 1) / 4 - 0.005, 0.03)).reduce((a, b) => a + b, 0);
  const rack = (refl = false) => <g>{RX.map((x, c) => <g key={c}>
    <rect x={x - 14} y={Y0 - 30} width={16} height={LV * LH + 40} fill="#241a55" /><rect x={x + RW - 2} y={Y0 - 30} width={16} height={LV * LH + 40} fill="#241a55" /><path d={`M${x - 11} ${Y0 - 28}V${Y0 + LV * LH + 8}M${x + RW + 1} ${Y0 - 28}V${Y0 + LV * LH + 8}`} stroke="#7a63ff" strokeWidth={3} />
    {Array.from({length: LV}, (_, l) => { const y = Y0 + l * LH, sweep = pulse(t, (l + c * 0.5) / 5 % 1, 0.11), on = 0.62 + 0.38 * sweep, b = c === 2 ? 1 : 0; return <g key={l}>
      <rect x={x} y={y} width={RW} height={LH - 14} fill="#150c36" /><rect x={x} y={y + 6} width={RW} height={LH - 40} fill={`url(#f25l${(l + c) % 3 === 1 ? 1 : 0})`} opacity={on} />
      <rect x={x + 6} y={y - 2} width={RW - 12} height={9} rx={4} fill={(l + c) % 3 === 1 ? '#7fd0ff' : '#ff8cf5'} /><rect x={x + 6} y={y} width={RW - 12} height={4} rx={2} fill="#fff" opacity={on} />
      {refl ? null : Array.from({length: 9}, (_, i) => { const p = PLT[(c * LV + l) * 9 + i]; return <g key={i} transform={`translate(${x + 26 + i * 40} ${y + 126})`}><Sprig k={(l + c) % 3} s={p.s * (0.86 + 0.22 * sweep)} w={4 * wave(t, 2, p.p)} /></g>; })}
      <rect x={x - 4} y={y + 122} width={RW + 8} height={26} rx={6} fill="#dfe0ff" /><rect x={x - 4} y={y + 136} width={RW + 8} height={12} rx={6} fill="#7a78c2" /><rect x={x + 8} y={y + 130} width={RW - 16} height={5} rx={2} fill="#59e6ff" opacity={0.8} /><path d={`M${x + 8} ${y + 132.500}H${x + RW - 8}`} stroke="#fff" strokeWidth={4} strokeDasharray="20 44" strokeDashoffset={(b ? 1 : -1) * 64 * 8 * t} strokeLinecap="round" />
    </g>; })}</g>)}</g>;
  return (
    <AbsoluteFill style={{background: '#0b0620'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="f25b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1c0f4a" /><stop offset="0.5" stopColor="#150a35" /><stop offset="1" stopColor="#070315" /></linearGradient>
          <linearGradient id="f25l0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff6df0" stopOpacity="0.85" /><stop offset="1" stopColor="#8a2be0" stopOpacity="0.15" /></linearGradient>
          <linearGradient id="f25l1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fb4ff" stopOpacity="0.85" /><stop offset="1" stopColor="#4438e0" stopOpacity="0.15" /></linearGradient>
          <radialGradient id="f25g"><stop offset="0" stopColor="#c44dff" stopOpacity="0.55" /><stop offset="1" stopColor="#c44dff" stopOpacity="0" /></radialGradient>
          <linearGradient id="f25f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b0620" stopOpacity="0.45" /><stop offset="1" stopColor="#0b0620" stopOpacity="0.96" /></linearGradient>
          <linearGradient id="f25m"><stop offset="0" stopColor="#6d6bb5" /><stop offset="0.4" stopColor="#f3f3ff" /><stop offset="1" stopColor="#5a578f" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#f25b)" />
        <ellipse cx={1240} cy={520} rx={1000} ry={640} fill="url(#f25g)" opacity={0.7 + 0.12 * wave(t, 1)} />
        {/* panel dinding kiri, ruang teks */}
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M0 ${120 + i * 150}H${470 - i * 12}`} stroke="#6b4be0" strokeWidth={2} opacity={0.28} />)}{Array.from({length: 4}, (_, i) => <path key={i} d={`M${90 + i * 120} 0V960`} stroke="#6b4be0" strokeWidth={2} opacity={0.18} />)}
        <g transform={`translate(0 ${2 * 962}) scale(1 -1)`} opacity={0.45}>{rack(true)}</g>
        <rect y={962} width={W} height={120} fill="url(#f25f)" /><rect y={960} width={W} height={4} fill="#b58cff" opacity={0.6} />
        {rack()}
        {/* lif robot */}
        <g><rect x={556} y={40} width={14} height={930} fill="url(#f25m)" /><rect x={596} y={40} width={14} height={930} fill="url(#f25m)" />
          <path d={`M583 40V${LYY - 40}`} stroke="#59e6ff" strokeWidth={4} strokeDasharray="12 10" strokeDashoffset={LYY} />
          <g transform={`translate(0 ${LYY})`}><circle cx={583} cy={-6} r={150} fill="url(#f25g)" /><rect x={536} y={-44} width={94} height={76} rx={16} fill="#f3f3ff" /><rect x={536} y={2} width={94} height={30} rx={14} fill="#8d8ad0" /><circle cx={583} cy={-16} r={15} fill="#150a35" /><circle cx={583} cy={-16} r={8} fill={arm > 0.3 ? '#8cff7a' : '#59e6ff'} />
            <g transform={`translate(${-190 * (1 - arm * 0.62)} 0)`}><path d={`M560 14H${640}`} stroke="#59e6ff" strokeWidth={9} /><rect x={410} y={6} width={150} height={20} rx={6} fill="#dfe0ff" /><rect x={410} y={16} width={150} height={10} rx={5} fill="#7a78c2" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${440 + i * 45} 8)`}><Sprig k={0} s={0.8} w={4 * wave(t, 3, i * 0.2)} /></g>)}</g></g></g>
        {/* siling + kabus */}
        <rect width={W} height={44} fill="#1a1040" /><path d={`M0 46H${W}`} stroke="#ff8cf5" strokeWidth={3} opacity={0.7} />{Array.from({length: 24}, (_, i) => <rect key={i} x={20 + i * 80} y={16} width={34} height={9} rx={4} fill={i % 2 ? '#ff8cf5' : '#7fd0ff'} opacity={0.3 + 0.7 * pulse(t * 2 % 1, i / 24, 0.08)} />)}
        {Array.from({length: 44}, (_, i) => { const u = ((1 + (i % 2)) * t + i * 0.177) % 1; return <circle key={i} cx={((i * 311) % W) + 30 * Math.sin(TAU * (u + i * 0.2))} cy={960 - 900 * u} r={1.500 + (i % 4)} fill={i % 3 ? '#e9b8ff' : '#9fe9ff'} opacity={0.5 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
