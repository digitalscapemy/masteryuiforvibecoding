import React from 'react';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Osiloskop retro: denyut tenang diganggu serangan, kemudian pulih. Jejak hantu fosfor. */
const SX = 170, SY = 150, SW = 1130, SH = 640;
const RND = (() => { const r = mulberry32(5); return Array.from({length: 7}, () => r()); })();
const trace = (t: number, amp = 1) => {
  const o: string[] = [], n = 260;
  for (let i = 0; i <= n; i++) {
    const u = i / n, chaos = Math.min(1, pulse(t, 0.42 + u * 0.16, 0.13) * 1.35), ph = u * 3 - t * 6, q = ((ph % 1) + 1) % 1;
    const calm = 0.95 * Math.exp(-(((q - 0.42) / 0.028) ** 2)) - 0.36 * Math.exp(-(((q - 0.5) / 0.03) ** 2)) - 0.16 * Math.exp(-(((q - 0.36) / 0.02) ** 2)) + 0.14 * Math.exp(-(((q - 0.72) / 0.06) ** 2)) + 0.09 * Math.exp(-(((q - 0.2) / 0.04) ** 2));
    let no = 0; for (let k = 0; k < 6; k++) no += (0.27 / (1 + k * 0.25)) * wave(t, 11 + k * 6, u * (7 + k * 9) + RND[k]);
    const y = (calm * (1 - chaos) + no * chaos) * amp * SH * 0.4;
    o.push(`${(SX + u * SW).toFixed(1)} ${(SY + SH * 0.55 - y).toFixed(1)}`);
  }
  return 'M' + o.join('L');
};
const Knob: React.FC<{x: number; y: number; r: number; a: number; c?: string}> = ({x, y, r, a, c = '#e9dfc8'}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 1.5} fill="none" stroke="#3b3a33" strokeWidth={3} strokeDasharray={`3 ${r * 1.5 * 0.349 - 3}`} opacity={0.7} /><circle cx={5} cy={9} r={r * 1.08} fill="#16150f" opacity={0.5} /><circle r={r} fill="#2b2a25" /><circle r={r * 0.78} fill="url(#kn)" />
    <g transform={`rotate(${a})`}><rect x={-4} y={-r * 0.98} width={8} height={r * 0.62} rx={4} fill={c} /></g>
  </g>
);
export const Y411ScopeRecovery: React.FC = () => {
  const t = (useT() + 0.12) % 1, bad = Math.min(1, pulse(t, 0.5, 0.15) * 1.2), dt = 1 / 300;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#6f6a58'}}>
      <defs>
        <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3c4a45" /><stop offset="1" stopColor="#1f2926" /></linearGradient>
        <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9c2a8" /><stop offset="0.06" stopColor="#a9a389" /><stop offset="1" stopColor="#7b765f" /></linearGradient>
        <radialGradient id="sc" cx="0.5" cy="0.5" r="0.72"><stop offset="0" stopColor="#0d3a26" /><stop offset="0.7" stopColor="#062015" /><stop offset="1" stopColor="#020b07" /></radialGradient>
        <radialGradient id="kn" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#75736a" /><stop offset="1" stopColor="#23221d" /></radialGradient>
        <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.2" /><stop offset="0.35" stopColor="#fff" stopOpacity="0.02" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <radialGradient id="led"><stop offset="0" stopColor="#fff" /><stop offset="0.3" stopColor="#ff5a3c" /><stop offset="1" stopColor="#ff5a3c" stopOpacity="0" /></radialGradient>
        <radialGradient id="ledg"><stop offset="0" stopColor="#fff" /><stop offset="0.3" stopColor="#6dff9e" /><stop offset="1" stopColor="#6dff9e" stopOpacity="0" /></radialGradient>
        <clipPath id="cs"><rect x={SX} y={SY} width={SW} height={SH} rx={70} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#wl)" /><rect y={960} width={W} height={120} fill="#4a3322" /><rect y={960} width={W} height={7} fill="#94693f" />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 230 - 40} ${990 + (i % 3) * 26}q90 -14 200 4`} stroke="#2d1d12" strokeWidth={5} fill="none" opacity={0.6} />)}
      <ellipse cx={960} cy={985} rx={880} ry={30} fill="#0a0704" opacity={0.6} />
      {[210, 1620].map((x) => <rect key={x} x={x} y={920} width={130} height={58} rx={12} fill="#1b1a16" />)}
      <rect x={90} y={64} width={1740} height={880} rx={54} fill="url(#bd)" stroke="#4a4737" strokeWidth={6} /><rect x={112} y={84} width={1696} height={838} rx={40} fill="none" stroke="#e6e0c8" strokeOpacity={0.5} strokeWidth={4} />
      <rect x={SX - 38} y={SY - 38} width={SW + 76} height={SH + 76} rx={98} fill="#24231d" /><rect x={SX - 20} y={SY - 20} width={SW + 40} height={SH + 40} rx={84} fill="#0c0c09" />
      <rect x={SX} y={SY} width={SW} height={SH} rx={70} fill="url(#sc)" />
      <g clipPath="url(#cs)">
        {Array.from({length: 11}, (_, i) => <path key={i} d={`M${SX + (i * SW) / 10} ${SY}V${SY + SH}`} stroke="#58d996" strokeOpacity={i === 5 ? 0.4 : 0.16} strokeWidth={2} />)}
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${SX} ${SY + (i * SH) / 8}H${SX + SW}`} stroke="#58d996" strokeOpacity={i === 4 ? 0.4 : 0.16} strokeWidth={2} />)}
        {Array.from({length: 50}, (_, i) => <path key={i} d={`M${SX + (i * SW) / 50} ${SY + SH / 2 - 6}v12`} stroke="#58d996" strokeOpacity={0.4} strokeWidth={2} />)}
        {[5, 3, 1.5].map((k, i) => <path key={k} d={trace((t - k * dt + 1) % 1)} stroke="#3fe08a" strokeWidth={5} strokeOpacity={0.12 + i * 0.1} fill="none" strokeLinejoin="round" />)}
        <path d={trace(t)} stroke="#4dff9c" strokeWidth={20} strokeOpacity={0.16} fill="none" strokeLinejoin="round" /><path d={trace(t)} stroke="#6dffae" strokeWidth={9} strokeOpacity={0.5} fill="none" strokeLinejoin="round" /><path d={trace(t)} stroke="#e8fff0" strokeWidth={4} fill="none" strokeLinejoin="round" />
        <path d={`M${SX} ${SY + SH * 0.14}H${SX + SW}M${SX} ${SY + SH * 0.86}H${SX + SW}`} stroke="#ffcf5a" strokeWidth={3} strokeDasharray="18 14" opacity={0.35 + 0.6 * bad} />
      </g>
      <rect x={SX} y={SY} width={SW} height={SH} rx={70} fill="url(#gl)" />
      {/* panel kawalan */}
      <rect x={1384} y={130} width={386} height={760} rx={26} fill="#8f8a72" stroke="#5b5745" strokeWidth={5} />
      <Knob x={1486} y={250} r={56} a={-40 + 90 * bad} /><Knob x={1668} y={250} r={56} a={60 - 40 * wave(t, 1)} /><Knob x={1486} y={440} r={42} a={20 + 40 * wave(t, 1, 0.3)} c="#ffb35a" /><Knob x={1668} y={440} r={42} a={-70 + 30 * wave(t, 2)} c="#8fe6b4" />
      <path d="M1404 536H1750" stroke="#5b5745" strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <g key={i}><rect x={1420 + i * 84} y={572} width={58} height={42} rx={8} fill="#24231d" /><rect x={1424 + i * 84} y={570 + (i === 1 ? 6 : 0)} width={50} height={34} rx={6} fill={['#d9d2b8', '#e0764a', '#d9d2b8', '#6fae92'][i]} /></g>)}
      <circle cx={1486} cy={690} r={36} fill="url(#led)" opacity={0.12 + bad * (0.6 + 0.4 * wave(t, 20))} /><circle cx={1486} cy={690} r={14} fill={bad > 0.3 ? '#ff5a3c' : '#5a231a'} stroke="#24231d" strokeWidth={5} />
      <circle cx={1668} cy={690} r={36} fill="url(#ledg)" opacity={0.15 + 0.85 * (1 - bad)} /><circle cx={1668} cy={690} r={14} fill={bad > 0.3 ? '#1f4a30' : '#6dff9e'} stroke="#24231d" strokeWidth={5} />
      {[1460, 1577, 1694].map((x) => <g key={x}><circle cx={x} cy={812} r={34} fill="#24231d" /><circle cx={x} cy={812} r={25} fill="#c9a347" /><circle cx={x} cy={812} r={14} fill="#1a1912" /><circle cx={x} cy={812} r={5} fill="#efd58a" /></g>)}
      {Array.from({length: 14}, (_, i) => <path key={i} d={`M${560 + i * 30} 880v34`} stroke="#4a4737" strokeWidth={9} strokeLinecap="round" />)}
      {[[136, 108], [1784, 108], [136, 898], [1784, 898]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={13} fill="#4a4737" /><path d={`M${x - 8} ${y - 4}L${x + 8} ${y + 4}`} stroke="#c9c2a8" strokeWidth={4} /></g>)}
    </svg>
  );
};
