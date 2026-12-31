import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Penggelek emping oat: dua silinder keluli berputar ke dalam, butir oat masuk celah dan keluar sebagai emping. */
const CX = 960, CY = 500, R = 270, GAP = 9;
const Roller: React.FC<{x: number; a: number; id: string}> = ({x, a, id}) => (
  <g transform={`translate(${x} ${CY})`}>
    <circle r={R + 10} fill="#02070d" opacity={0.5} cy={16} />
    <circle r={R} fill={`url(#${id})`} /><circle r={R - 5} fill="none" stroke="#eef7ff" strokeWidth={3} opacity={0.5} />
    {Array.from({length: 26}, (_, i) => <circle key={i} r={R - 12 - i * 6.4} fill="none" stroke={i % 2 ? '#fff' : '#101c28'} strokeWidth={1.1} opacity={0.1} />)}
    <g transform={`rotate(${a})`}>
      {Array.from({length: 72}, (_, i) => <path key={i} transform={`rotate(${i * 5})`} d={`M${R - 13} -1.5H${R}`} stroke="#1a2b3b" strokeWidth={3.4} opacity={0.6} />)}
      <circle r={222} fill="none" stroke="#0e1b29" strokeWidth={7} opacity={0.6} /><circle r={226} fill="none" stroke="#fff" strokeWidth={2} opacity={0.5} /><circle r={104} fill="none" stroke="#0e1b29" strokeWidth={9} opacity={0.55} /><circle r={109} fill="none" stroke="#fff" strokeWidth={2} opacity={0.5} />
      {Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d="M118 -5C150 -16 186 -14 212 2C184 -4 150 -4 120 5Z" fill="#142536" opacity={0.75} />)}
      {Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30 + 7}) translate(241 0)`}><circle r={8} fill="#1b2f40" /><circle r={5} fill="#b9cddc" /></g>)}
      <circle r={74} fill="#5f7689" /><circle r={74} fill="none" stroke="#e6f2fb" strokeWidth={4} opacity={0.7} />
      {Array.from({length: 6}, (_, i) => { const q = i * TAU / 6 + 0.52; return <g key={i} transform={`translate(${Math.cos(q) * 52} ${Math.sin(q) * 52})`}><circle r={11} fill="#22384b" /><path d="M-7 -4L0 -8L7 -4V4L0 8L-7 4Z" fill="#ffc45e" /></g>; })}
      <circle r={27} fill="#14222f" /><path d="M-7 -30H7V-18H-7Z" fill="#14222f" />
    </g>
    <circle r={R} fill="url(#sheen)" />
  </g>
);
const G = (() => { const r = mulberry32(8); return Array.from({length: 120}, () => ({x: (r() - 0.5), k: r(), rot: r() * 360, s: 0.85 + r() * 0.35, w: r() > 0.5 ? 1 : -1, c: Math.floor(r() * 3)})); })();
const Groat: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M-22 0C-16 -11 12 -12 23 -2C15 9 -14 11 -22 0Z" fill="url(#oat)" stroke="#8b5a1e" strokeWidth={1.4} /><path d="M-15 1C-4 4 8 3 17 -1" stroke="#8b5a1e" strokeWidth={2} fill="none" opacity={0.7} /><path d="M-13 -5C-4 -8 6 -8 12 -6" stroke="#fff6d8" strokeWidth={2.6} fill="none" strokeLinecap="round" /></g>;
const Flake: React.FC<{c: number}> = ({c}) => <g><path d="M-30 2C-34 -14 -14 -22 2 -20C20 -22 34 -10 30 4C26 18 8 22 -6 19C-20 20 -30 12 -30 2Z" fill={['#f7e2b4', '#efd19a', '#fcedc9'][c]} stroke="#b98a45" strokeWidth={1.6} /><path d="M-22 2C-8 -3 8 5 24 0M-12 -10C-4 -7 6 -11 16 -8M-12 11C0 8 8 13 16 9" stroke="#c39852" strokeWidth={1.8} fill="none" opacity={0.65} /><path d="M-22 -8C-10 -17 8 -17 20 -9" stroke="#fff" strokeWidth={3} opacity={0.75} fill="none" strokeLinecap="round" /></g>;

export const F216OatRollers: React.FC = () => {
  const t = useT(), a = t * 60 * 5;
  const pan = t * 1920;
  return (
    <AbsoluteFill style={{background: '#0c1c2c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.35" r="0.8"><stop offset="0" stopColor="#2f5674" /><stop offset="0.5" stopColor="#16324a" /><stop offset="1" stopColor="#07121e" /></radialGradient>
          <linearGradient id="r1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dfeaf3" /><stop offset="0.25" stopColor="#8fa6b8" /><stop offset="0.45" stopColor="#e9f3fa" /><stop offset="0.7" stopColor="#5d7487" /><stop offset="1" stopColor="#2b3f50" /></linearGradient>
          <linearGradient id="r2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfeaf3" /><stop offset="0.25" stopColor="#8fa6b8" /><stop offset="0.45" stopColor="#e9f3fa" /><stop offset="0.7" stopColor="#5d7487" /><stop offset="1" stopColor="#2b3f50" /></linearGradient>
          <radialGradient id="sheen" cx="0.5" cy="0.12" r="0.9"><stop offset="0" stopColor="#fff" stopOpacity="0.34" /><stop offset="0.4" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#020a12" stopOpacity="0.5" /></radialGradient>
          <linearGradient id="oat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbe0a0" /><stop offset="1" stopColor="#c48a3a" /></linearGradient>
          <linearGradient id="hop" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1d3345" /><stop offset="0.2" stopColor="#a9c0d1" /><stop offset="0.5" stopColor="#5b7488" /><stop offset="0.85" stopColor="#c6d9e6" /><stop offset="1" stopColor="#1d3345" /></linearGradient>
          <linearGradient id="belt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3c4d5b" /><stop offset="1" stopColor="#0d1822" /></linearGradient>
          <radialGradient id="warm"><stop offset="0" stopColor="#ffd889" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd889" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* panel belakang berivet */}
        {[0, 1, 2, 3].map((i) => <g key={i}><rect x={i * 480 + 8} y={-10} width={464} height={870} fill="#1a3951" opacity={0.45} stroke="#0a1926" strokeWidth={6} /><path d={`M${i * 480 + 14} 850V0`} stroke="#6f97b3" strokeWidth={2} opacity={0.4} />{[60, 300, 540, 780].map((y) => [34, 446].map((x) => <g key={y + '-' + x}><circle cx={i * 480 + x} cy={y} r={9} fill="#0b1b29" /><circle cx={i * 480 + x - 2} cy={y - 2} r={6} fill="#5f86a3" /></g>))}</g>)}
        <ellipse cx={CX} cy={560} rx={520} ry={420} fill="url(#warm)" />
        {/* rangka galas */}
        {[-1, 1].map((d) => <path key={d} d={`M${CX + d * (R + GAP) - 76} ${CY}H${CX + d * (R + GAP) + 76}V860H${CX + d * (R + GAP) - 76}Z`} fill="#122638" stroke="#4e6d84" strokeWidth={4} />)}
        <Roller x={CX - R - GAP} a={a} id="r1" /><Roller x={CX + R + GAP} a={-a} id="r2" />
        {/* butir turun ke celah */}
        {G.slice(0, 84).map((g, i) => { const u = (t * 5 + g.k) % 1, y = 150 + u * 340, w = u < 0.3 ? 96 : Math.max(5, (R + GAP - Math.sqrt(Math.max(0, R * R - (y - CY) ** 2))) - 8); return <g key={i} transform={`translate(${CX + g.x * 2 * Math.min(96, w)} ${y}) rotate(${g.rot * (1 - u) + 90 * u + u * 120 * g.w * (1 - u)})`}><Groat s={g.s * (1 - 0.3 * u)} /></g>; })}
        {/* emping keluar */}
        {G.slice(0, 70).map((g, i) => { const u = (t * 5 + g.k) % 1, y = CY + 6 + u * u * 270 + u * 90, x = CX + g.x * (16 + u * 330), f = Math.cos(u * TAU * (1 + (i % 2)) + g.rot); return <g key={i} transform={`translate(${x} ${y}) rotate(${g.rot + u * 200 * g.w}) scale(${Math.min(1, 0.3 + u * 2) * g.s * 1.05} ${(0.35 + 0.65 * Math.abs(f)) * Math.min(1, 0.3 + u * 2)})`}><Flake c={g.c} /></g>; })}
        {/* corong */}
        <path d={`M${CX - 330} -10L${CX - 116} 170H${CX - 104}V206H${CX + 104}V170H${CX + 116}L${CX + 330} -10Z`} fill="url(#hop)" stroke="#0a1926" strokeWidth={5} /><path d={`M${CX - 250} 4L${CX - 92} 140H${CX + 92}L${CX + 250} 4Z`} fill="#0b1b29" /><path d={`M${CX - 238} 14Q${CX} ${-20 + wave(t, 2) * 6} ${CX + 238} 14L${CX + 90} 136H${CX - 90}Z`} fill="#c48a3a" />
        {Array.from({length: 90}, (_, i) => { const r = mulberry32(i + 70), u = (t * 5 + r()) % 1, y = -10 + u * 150, hw = 226 - Math.max(0, y) * 1.05; return <g key={i} transform={`translate(${CX + (r() - 0.5) * 2 * (hw - 10)} ${y}) rotate(${r() * 360 + u * 30})`}><Groat s={1} /></g>; })}
        <path d={`M${CX - 112} 170H${CX + 112}V206H${CX - 112}Z`} fill="url(#hop)" stroke="#0a1926" strokeWidth={5} />
        {/* tali sawat dengan emping */}
        <g>
          {Array.from({length: 2}, (_, m) => <g key={m} transform={`translate(${pan - m * 1920} 0)`}>{Array.from({length: 120}, (_, i) => { const r = mulberry32(i + 300), x = r() * 1920, row = i % 3; return <g key={i} transform={`translate(${x} ${872 - row * 13 + r() * 8}) rotate(${(r() - 0.5) * 40}) scale(${1 + r() * 0.2} ${0.62})`} opacity={1}><Flake c={i % 3} /></g>; })}</g>)}
          <rect x={0} y={880} width={W} height={34} fill="url(#belt)" /><path d={`M0 897H${W}`} stroke="#6d8395" strokeWidth={5} strokeDasharray="50 30" strokeDashoffset={-pan} opacity={0.6} />
          {Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${i * 240} 958)`}><circle r={42} fill="#0a1520" /><circle r={36} fill="#4a6276" /><g transform={`rotate(${t * 360 * 6})`}>{[0, 60, 120].map((q) => <path key={q} transform={`rotate(${q})`} d="M-30 0H30" stroke="#1b2f40" strokeWidth={7} />)}</g><circle r={11} fill="#ffc45e" /></g>)}
          <rect y={1004} width={W} height={76} fill="#081420" /><path d={`M0 1006H${W}`} stroke="#3d5a70" strokeWidth={5} />
        </g>
        {Array.from({length: 40}, (_, i) => { const r = mulberry32(i + 500), u = (t * (1 + (i % 2)) + r()) % 1; return <circle key={i} cx={CX + (r() - 0.5) * 700 * (0.4 + u)} cy={860 - u * 360} r={1.5 + r() * 3} fill="#ffe9bd" opacity={Math.sin(Math.PI * u) * 0.55} />; })}
      </svg>
    </AbsoluteFill>
  );
};
