import React from 'react';
import {f1, H, Lg, lit, mulberry32, sm, Svg, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Fasad blok flat pastel: galah jemuran buluh dengan kain beralun, koridor berpasu, lif bergerak di menara tengah, pokok hujan di bawah. */
const CO = ['#f7c7b6', '#bfe0d2', '#f9e3a8', '#c5d3ef', '#f3b8c2'], CL = ['#e8595b', '#f2b33a', '#3f8fb0', '#ffffff', '#5fa86f', '#7d6fb8', '#ef8f5a', '#2f4a6b'];
type Cd = {k: number; c: string; c2: string; w: number};
const POLES = (() => { const r = mulberry32(61), o: {x: number; y: number; s: 1 | -1; c: Cd[]; ph: number}[] = []; for (let j = 0; j < 8; j++) for (let i = 0; i < 10; i++) { if (i === 5 || r() > 0.52) continue; o.push({x: 40 + i * 186 + (i > 5 ? 0 : 0) + 44, y: 60 + j * 112, s: 1, ph: r(), c: times(3 + Math.floor(r() * 3), () => ({k: Math.floor(r() * 4), c: CL[Math.floor(r() * 8)], c2: CL[Math.floor(r() * 8)], w: 20 + r() * 12}))}); } return o; })();
export const K481HdbLaundry: React.FC = () => {
  const t = useT();
  const fl = [0, 3, 6, 2, 5, 0], q = t * 5, k = Math.floor(q) % 5, lf = fl[k] + (fl[k + 1] - fl[k]) * sm((q % 1 - 0.3) / 0.6), LX = 970;
  const Cloth: React.FC<{d: Cd; ph: number}> = ({d, ph}) => { const s = 5 * wave(t, 2, ph), a = 4 * wave(t, 1, ph + 0.2), w = d.w; if (d.k === 0) return <path d={`M${-w * 0.62} 0L${-w} 14L${-w * 0.7} 24L${-w * 0.5} 17Q${f1(-w * 0.5 + s * 0.4)} 36 ${f1(-w * 0.5 + s)} ${f1(52 + a)}H${f1(w * 0.5 + s)}Q${f1(w * 0.5 + s * 0.4)} 36 ${w * 0.5} 17L${w * 0.7} 24L${w} 14L${w * 0.62} 0Q0 9 ${-w * 0.62} 0Z`} fill={d.c} />; if (d.k === 1) return <path d={`M${-w * 0.45} 0H${w * 0.45}L${f1(w * 0.52 + s)} ${f1(62 + a)}H${f1(w * 0.1 + s)}L0 22L${f1(-w * 0.1 + s)} ${f1(62 + a)}H${f1(-w * 0.52 + s)}Z`} fill={d.c} />; return <g><path d={`M${-w * 0.7} 0H${w * 0.7}Q${f1(w * 0.7 + s * 0.4)} 30 ${f1(w * 0.7 + s)} ${f1(56 + a)}Q${f1(s)} ${f1(62 + a)} ${f1(-w * 0.7 + s)} ${f1(54 + a)}Q${f1(-w * 0.7 + s * 0.4)} 30 ${-w * 0.7} 0Z`} fill={d.c} />{d.k === 2 ? <path d={`M${f1(-w * 0.7 + s * 0.2)} 16H${f1(w * 0.7 + s * 0.2)}M${f1(-w * 0.7 + s * 0.6)} 38H${f1(w * 0.7 + s * 0.6)}`} stroke={d.c2} strokeWidth={6} /> : <path d={`M0 4Q${f1(s * 0.4)} 30 ${f1(s)} ${f1(56 + a)}`} stroke={d.c2} strokeWidth={7} fill="none" />}</g>; };
  return (
    <Svg bg="#dff0f2">
      <defs><Lg id="sh" x2={1} s={[[0, '#ffffff', 0.35], [0.5, '#ffffff', 0], [1, '#2f4a6b', 0.2]]} /><Lg id="bt" s={[[0, '#cfe6c8', 0], [0.25, '#cfe6c8', 0.96], [1, '#a9d0a4']]} /></defs>
      <rect width={W} height={H} fill="#f6f3ec" />
      {times(10, (i) => i === 5 ? null : <rect key={i} x={40 + i * 186 + 4} width={178} height={H} fill={CO[(i < 5 ? i : i + 1) % 5]} opacity={0.62} />)}
      {times(9, (j) => { const y = 8 + j * 112; return (
        <g key={j}><rect y={y - 14} width={W} height={20} fill="#fffdf8" /><rect y={y + 4} width={W} height={5} fill="#b9c4c9" opacity={0.6} />
          {times(10, (i) => { if (i === 5) return null; const x = 40 + i * 186, c = CO[(i < 5 ? i : i + 1) % 5], n = (i * 7 + j * 5) % 4, gl = 0.35 + 0.3 * wave(t, 1, i * 0.13 + j * 0.21); return (
            <g key={i} transform={`translate(${x} ${y})`}><rect x={16} y={20} width={64} height={56} fill="#4f6f86" /><rect x={16} y={20} width={64} height={56} fill={n === 1 ? '#ffe3a0' : '#a9cbd8'} opacity={f1((n === 1 ? 0.8 : gl) * 100) / 100} /><path d="M48 20v56M16 40h64" stroke="#ffffff" strokeWidth={4} />{n === 2 && <path d={`M18 22h${f1(16 + 2 * wave(t, 1, i * 0.2))}v52h-16zM62 22h16v52h-16z`} fill={lit(c, -0.25)} />}{n === 3 && times(5, (m) => <path key={m} d={`M20 ${26 + m * 10}h56`} stroke="#ffffff" strokeWidth={3} opacity={0.8} />)}
              <rect x={102} y={16} width={52} height={80} fill={lit(c, -0.36)} /><rect x={108} y={22} width={40} height={74} fill={lit(c, -0.12)} /><circle cx={142} cy={60} r={3} fill="#ffffff" /><rect x={10} y={76} width={76} height={16} fill={lit(c, -0.14)} />{(i + j) % 3 === 0 && times(3, (m) => <g key={m} transform={`translate(${24 + m * 24} 76)`}><path d="M-8 0H8L5 12H-5Z" fill="#c9674a" />{times(5, (z) => <path key={z} transform={`rotate(${f1(-50 + z * 25 + 5 * wave(t, 2, z * 0.1 + m * 0.2))})`} d="M0 2Q-5 -9 0 -20Q5 -9 0 2Z" fill={z % 2 ? '#4f9a5a' : '#7fbf6a'} />)}</g>)}</g>); })}
        </g>); })}
      {times(11, (i) => <rect key={i} x={40 + i * 186 - 6} width={12} height={H} fill="#fffdf8" />)}
      {/* menara lif */}
      <g><rect x={LX} width={186} height={H} fill="#e8795a" /><rect x={LX} width={18} height={H} fill="#f2a085" /><rect x={LX + 168} width={18} height={H} fill="#b8553c" /><rect x={LX + 52} width={82} height={H} fill="#8fb8c4" /><path d={times(30, (i) => `M${LX + 52} ${i * 37}h82`).join('')} stroke="#ffffff" strokeWidth={3} opacity={0.6} /><path d={`M${LX + 93} 0V${f1(30 + lf * 112)}`} stroke="#4a5f6b" strokeWidth={4} /><g transform={`translate(${LX + 58} ${f1(20 + lf * 112)})`}><rect width={70} height={88} rx={5} fill="#2f4a5f" /><rect x={6} y={8} width={27} height={74} fill="#ffe3a0" /><rect x={37} y={8} width={27} height={74} fill="#ffe3a0" /></g>{times(9, (j) => <rect key={j} x={LX + 26} y={34 + j * 112} width={16} height={16} rx={4} fill={Math.abs(lf - j) < 0.5 ? '#fff2b0' : '#b8553c'} />)}</g>
      {/* galah */}
      {POLES.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y + 30})`}><path d="M-16 40L112 22" stroke="#c9a566" strokeWidth={8} strokeLinecap="round" /><path d="M-16 38L112 20" stroke="#f0d79c" strokeWidth={3} strokeLinecap="round" />{p.c.map((d, m) => { const x = 4 + m * (108 / p.c.length); return <g key={m} transform={`translate(${f1(x + 8)} ${f1(39 - (x + 24) * 0.14)}) scale(0.86)`}><Cloth d={d} ph={p.ph + m * 0.09 - p.x / 1900} /><path d="M-9 -4v10M9 -4v10" stroke="#5a4632" strokeWidth={3.4} /></g>; })}</g>)}
      <rect width={W} height={H} fill="url(#sh)" />
      {/* pokok + padang bawah: ruang teks */}
      <rect y={810} width={W} height={270} fill="url(#bt)" />
      {[[-20, 1], [330, 0.8], [1560, 0.9], [1900, 1.1]].map(([x, s], i) => <g key={i} transform={`translate(${x} 960) scale(${s}) rotate(${f1(1.2 * wave(t, 1, i * 0.25))})`}><path d="M-13 90C-8 30 -12 -10 -30 -50L-18 -54C-6 -20 0 -10 4 -40L14 -40C14 10 12 40 18 90Z" fill="#7a5a44" />{[[-90, -70, 60], [-30, -110, 72], [50, -100, 70], [110, -64, 54], [10, -60, 60], [-60, -40, 46]].map(([a, b, r], m) => <circle key={m} cx={a} cy={b} r={r} fill={['#5fa86f', '#4f9460', '#78bd80'][m % 3]} />)}{times(12, (m) => <circle key={m} cx={-90 + ((m * 53) % 200)} cy={-120 + ((m * 37) % 90)} r={6} fill="#a9dba0" />)}</g>)}
      <Vig c="#2f4a5f" o={0.2} />
    </Svg>
  );
};
