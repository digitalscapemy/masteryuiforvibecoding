import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Render kaca: saluran sitometer; sel berbaris satu demi satu, dilintasi laser, titisan dipesong kiri/kanan ke dua tiub. */
const r = mulberry32(371), CX = 1230, N = 12; // 12 sel setiap loop
const KD = Array.from({length: N}, () => Math.floor(r() * 3)), C = [['#a6f7c4', '#22b56a', '#0b5a35'], ['#ffb0bb', '#f0465f', '#8a1030'], ['#cfd9ff', '#6f86e8', '#28338f']];
const kd = (i: number) => KD[((i % N) + N) % N];
const DOT = Array.from({length: 190}, () => { const k = Math.floor(r() * 3), g = () => (r() + r() + r()) / 1.5 - 1; return [[70, 200], [230, 70], [90, 70]][k].map((c, j) => c + g() * (j ? 44 : 50)).concat(k, r()); });

export const D371FlowSorter: React.FC = () => {
  const t = useT(), g = t * N, k = Math.floor(g), f = g - k, SP = 118, LY = 410;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="a" cx="0.62" cy="0.4" r="0.85"><stop offset="0" stopColor="#2c5f9e" /><stop offset="0.5" stopColor="#133158" /><stop offset="1" stopColor="#060f20" /></radialGradient>
        <linearGradient id="gl"><stop offset="0" stopColor="#bfe6ff" stopOpacity="0.75" /><stop offset="0.12" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.3" stopColor="#bfe6ff" stopOpacity="0.1" /><stop offset="0.75" stopColor="#bfe6ff" stopOpacity="0.1" /><stop offset="0.92" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#7fb8e0" stopOpacity="0.75" /></linearGradient><linearGradient id="lq"><stop offset="0" stopColor="#5fb8f0" stopOpacity="0.45" /><stop offset="0.5" stopColor="#bfe9ff" stopOpacity="0.3" /><stop offset="1" stopColor="#3f8fd0" stopOpacity="0.5" /></linearGradient>
        {C.map((c, i) => <radialGradient key={i} id={`c${i}`} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="0.25" stopColor={c[0]} /><stop offset="0.65" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient>)}{C.map((c, i) => <radialGradient key={i} id={`h${i}`}><stop offset="0" stopColor={c[0]} stopOpacity="0.85" /><stop offset="1" stopColor={c[1]} stopOpacity="0" /></radialGradient>)}
        <linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9f1f7" /><stop offset="0.4" stopColor="#8fa3b5" /><stop offset="1" stopColor="#3d4f61" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />{Array.from({length: 14}, (_, i) => <circle key={i} cx={(i * 577) % 1920} cy={(i * 331) % 1080} r={40 + (i % 5) * 30} fill="#7fc4ff" opacity={0.05 + 0.02 * wave(t, 1, i * 0.1)} />)}
      {/* badan muncung kaca */}
      <path d={`M${CX - 190} -20V150C${CX - 190} 250 ${CX - 62} 260 ${CX - 58} 350V600H${CX + 58}V350C${CX + 62} 260 ${CX + 190} 250 ${CX + 190} 150V-20Z`} fill="url(#lq)" />
      {[-1, 1].map((d) => [0, 1, 2].map((j) => <path key={`${d}${j}`} d={`M${CX + d * (166 - j * 34)} -20V150C${CX + d * (162 - j * 32)} 240 ${CX + d * (46 - j * 9)} 260 ${CX + d * (44 - j * 9)} 350V600`} stroke="#dff4ff" strokeWidth={3} strokeDasharray="60 110" strokeDashoffset={-t * 170 * 8 + j * 50} fill="none" opacity={0.5} />))}
      {/* laser */}
      <g><rect x={520} y={LY - 64} width={200} height={128} rx={22} fill="url(#mt)" /><rect x={700} y={LY - 26} width={46} height={52} rx={8} fill="#22303f" /><rect x={548} y={LY - 40} width={90} height={14} rx={7} fill="#5fe0ff" opacity={0.7 + 0.3 * wave(t, 3)} /><path d={`M746 ${LY}H1700`} stroke="#4fd8ff" strokeWidth={26} opacity={0.16} /><path d={`M746 ${LY}H1700`} stroke="#7fe6ff" strokeWidth={9} opacity={0.75} /><path d={`M746 ${LY}H1700`} stroke="#fff" strokeWidth={3} /><rect x={1690} y={LY - 80} width={70} height={160} rx={16} fill="url(#mt)" /><rect x={1684} y={LY - 54} width={16} height={108} rx={8} fill="#7fe6ff" opacity={0.8} /></g>
      {/* sel berbaris */}
      {Array.from({length: 9}, (_, i) => { const id = k - i + 4, y = LY + (i - 4 + f) * SP - SP * 0.5, w = y < 260 ? Math.max(0, (260 - y) / 260) : 0; if (y > 610) return null; const near = Math.exp(-(((y - LY) / 34) ** 2)), q = kd(id); return <g key={i} transform={`translate(${CX + w * 50 * Math.sin((((id % N) + N) % N) * 2.4)} ${y})`}>{near > 0.03 && <><circle r={150 * near} fill={`url(#h${q})`} /><path d={`M0 0L${430} ${-210}M0 0L430 ${210}M0 0L380 ${-60}`} stroke={C[q][0]} strokeWidth={6 * near} opacity={near * 0.7} /></>}<circle r={29} fill={`url(#c${q})`} /><circle cx={4} cy={5} r={11} fill={C[q][2]} opacity={0.5} /></g>; })}
      <path d={`M${CX - 190} -20V150C${CX - 190} 250 ${CX - 62} 260 ${CX - 58} 350V600H${CX + 58}V350C${CX + 62} 260 ${CX + 190} 250 ${CX + 190} 150V-20Z`} fill="url(#gl)" stroke="#dff4ff" strokeWidth={4} strokeOpacity={0.6} /><path d={`M${CX - 158} 0V140C${CX - 156} 230 ${CX - 42} 262 ${CX - 40} 350V570`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
      {/* plat pemesong */}
      {[-1, 1].map((d) => <g key={d} transform={`translate(${CX + d * 128} 700) rotate(${-d * 9})`}><rect x={-15} y={-70} width={30} height={150} rx={8} fill="url(#mt)" />{[0, 1, 2].map((i) => <path key={i} d={`M${-d * 26} ${-40 + i * 36}h${-d * 22}`} stroke={d < 0 ? '#22e07a' : '#ff5a70'} strokeWidth={6} strokeLinecap="round" opacity={0.4 + 0.5 * wave(t, 6, i * 0.3 + (d > 0 ? 0.5 : 0))} />)}</g>)}
      {/* titisan bersel dipesong */}
      {Array.from({length: 5}, (_, i) => { const id = k - i - 1 + 0 - 1, u = (i + f) / 5, q = kd(id + 0), dir = q === 0 ? -1 : q === 1 ? 1 : 0, y = 600 + 26 + u * 340, x = CX + dir * 235 * Math.max(0, (u - 0.12) / 0.88) ** 1.5; return <g key={i} transform={`translate(${x} ${y})`} opacity={Math.min(1, u * 12) * Math.min(1, (1 - u) * 7)}><path d="M0 -44C10 -26 34 -8 34 10A34 34 0 0 1 -34 10C-34 -8 -10 -26 0 -44Z" fill="#bfe9ff" opacity={0.55} stroke="#fff" strokeWidth={2.5} /><circle cy={8} r={21} fill={`url(#c${q})`} /><ellipse cx={-17} cy={-2} rx={5} ry={9} fill="#fff" opacity={0.9} /></g>; })}
      {/* tiub penerima */}
      {[[-235, 0], [0, 2], [235, 1]].map(([dx, q], i) => <g key={i} transform={`translate(${CX + dx} 930)`}><path d={`M-62 ${46 + 4 * wave(t, 2, i * 0.3)}Q0 ${46 - 5 * wave(t, 2, i * 0.3)} 62 ${46 - 4 * wave(t, 2, i * 0.3)}V200H-62Z`} fill={C[q][1]} opacity={0.4} />{Array.from({length: 9}, (_, j) => <circle key={j} cx={-42 + (j % 4) * 28} cy={90 + Math.floor(j / 4) * 32 + 3 * wave(t, 2, j * 0.13)} r={15} fill={`url(#c${q})`} />)}<path d="M-68 0V200H68V0" fill="url(#gl)" stroke="#dff4ff" strokeWidth={4} strokeOpacity={0.7} /><rect x={-80} y={-10} width={160} height={18} rx={9} fill="#dff4ff" opacity={0.8} /></g>)}
      {/* plot serakan */}
      <g transform="translate(110 560)"><rect width={330} height={300} rx={24} fill="#0a1a33" opacity={0.85} stroke="#5fa8e0" strokeWidth={3} /><path d="M40 24V262H306" stroke="#8fc8f0" strokeWidth={5} fill="none" strokeLinecap="round" /><g transform="translate(40 -6)">{DOT.map(([x, y, c, p], i) => <circle key={i} cx={Math.max(8, Math.min(262, x))} cy={266 - Math.max(8, Math.min(230, y))} r={4.5} fill={C[c][1]} opacity={0.45 + 0.5 * Math.max(0, wave(t, 2, p))} />)}</g></g>
    </svg>
  );
};
void TAU;
