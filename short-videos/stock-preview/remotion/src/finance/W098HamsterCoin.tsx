import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Claymation: hamster plastisin berlari dalam roda yang berupa syiling emas; roda berputar laju tetapi tidak ke mana-mana. */
const r = mulberry32(198), CX = 1230, CY = 500, R = 372;
const BED = Array.from({length: 120}, () => ({x: r() * W, y: 960 + r() * 110, a: r() * 180, l: 26 + r() * 50, c: ['#f0cf94', '#e0b36c', '#f7e0b4', '#cf9c54'][Math.floor(r() * 4)]}));
export const W098HamsterCoin: React.FC = () => {
  const s = useT(), t = Math.floor(s * 150 + 1e-6) / 150, st = t * 15, run = (p: number) => Math.sin(TAU * (st + p)), bob = 9 * Math.abs(run(0.1)), sq = 1 + 0.03 * run(0.3), rot = t * 360 * 2, jit = (k: number) => 0.8 * Math.sin(Math.floor(t * 150) * 2.4 + k);
  const leg = (x: number, y: number, p: number, c: string, w: number) => { const a = run(p), l = Math.max(0, run(p + 0.25)); return <g><path d={`M${x} ${y}Q${x + 20 * a} ${y + 36} ${x + 46 * a} ${y + 74 - 30 * l}`} stroke={c} strokeWidth={w} strokeLinecap="round" fill="none" /><ellipse cx={x + 46 * a + 12} cy={y + 78 - 30 * l} rx={25} ry={13} fill="#f7b9a8" /></g>; };
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#a9cfe8 0%, #cfe6f3 60%, #e9f3f7 86%)'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w98g" cx=".36" cy=".3" r=".85"><stop offset="0" stopColor="#ffe48f" /><stop offset=".5" stopColor="#f6b93a" /><stop offset="1" stopColor="#c9801c" /></radialGradient>
          <radialGradient id="w98i"><stop offset="0" stopColor="#fbe9bf" /><stop offset="1" stopColor="#e6c07a" /></radialGradient>
          <radialGradient id="w98h" cx=".4" cy=".25" r=".9"><stop offset="0" stopColor="#ffc890" /><stop offset=".5" stopColor="#f0994f" /><stop offset="1" stopColor="#c46a2a" /></radialGradient>
          <radialGradient id="w98w" cx=".4" cy=".3" r=".8"><stop offset="0" stopColor="#fffdf6" /><stop offset="1" stopColor="#ecd9bd" /></radialGradient>
          <linearGradient id="w98b" x1="0" x2="1"><stop offset="0" stopColor="#7fb0d6" /><stop offset=".4" stopColor="#cfe4f3" /><stop offset="1" stopColor="#5f93bd" /></linearGradient>
          <radialGradient id="w98s"><stop offset="0" stopColor="#5f4a2a" stopOpacity=".5" /><stop offset="1" stopColor="#5f4a2a" stopOpacity="0" /></radialGradient>
        </defs>
        {Array.from({length: 13}, (_, i) => <rect key={i} x={40 + i * 152} y={-20} width={24} height={1000} rx={12} fill="url(#w98b)" opacity={0.55} />)}{[70, 860].map((y) => <rect key={y} x={-20} y={y} width={1960} height={26} rx={13} fill="#7fb0d6" opacity={0.6} />)}
        <path d="M0 940Q500 910 1000 936T1920 930V1090H0Z" fill="#e6bd7c" />{BED.map((b, i) => <path key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.a})`} d={`M0 0q${b.l / 2} -10 ${b.l} 0`} stroke={b.c} strokeWidth={13} strokeLinecap="round" fill="none" />)}
        <g transform="translate(380 0)"><ellipse cx={6} cy={990} rx={170} ry={22} fill="url(#w98s)" /><path d="M-150 900H150L120 988H-120Z" fill="#e8735c" /><path d="M-136 910H60" stroke="#ffb09c" strokeWidth={13} strokeLinecap="round" /><ellipse cy={900} rx={150} ry={26} fill="#c9533f" />{[[-80, 894], [-30, 884], [20, 892], [74, 888], [-4, 904]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={30} ry={19} fill={i % 2 ? '#8a5a34' : '#a8703f'} />)}</g>
        <ellipse cx={CX} cy={966} rx={420} ry={34} fill="url(#w98s)" />
        <path d={`M${CX - 20} ${CY}L${CX - 236} 962M${CX + 20} ${CY}L${CX + 236} 962`} stroke="#4f86b5" strokeWidth={50} strokeLinecap="round" /><path d={`M${CX - 30} ${CY}L${CX - 246} 954`} stroke="#8fbfe0" strokeWidth={13} strokeLinecap="round" />
        <g transform={`translate(${CX + jit(1)} ${CY + jit(2)})`}>
          <circle r={R + 6} fill="#9a5f14" cx={12} cy={10} /><circle r={R} fill="url(#w98g)" /><circle r={R - 74} fill="#b8761c" /><circle r={R - 86} fill="url(#w98i)" />
          <g transform={`rotate(${rot})`}>{Array.from({length: 24}, (_, i) => <rect key={i} x={-8} y={-R + 4} width={16} height={26} rx={8} fill="#c9801c" transform={`rotate(${i * 15})`} />)}{Array.from({length: 20}, (_, i) => <rect key={i} x={-9} y={-R + 74} width={18} height={26} rx={7} fill="#a8661a" transform={`rotate(${i * 18})`} />)}{[0, 60, 120].map((a) => <rect key={a} x={-R + 90} y={-10} width={(R - 90) * 2} height={20} rx={10} fill="#d9a552" transform={`rotate(${a})`} />)}<circle r={64} fill="url(#w98g)" /><path d="M0 -40L12 -12L40 -10L18 8L25 36L0 20L-25 36L-18 8L-40 -10L-12 -12Z" fill="#c9801c" /></g>
          <path d={`M${-R * 0.84} ${-R * 0.42}A${R * 0.93} ${R * 0.93} 0 0 1 ${-R * 0.3} ${-R * 0.88}`} stroke="#fff6d2" strokeWidth={22} strokeLinecap="round" fill="none" opacity={0.75} />
          <ellipse cx={0} cy={272} rx={170} ry={14} fill="#7a4a12" opacity={0.35} />
          <g transform={`translate(${jit(3)} ${158 - bob}) scale(${sq} ${2 - sq})`}>
            {leg(-86, 26, 0.5, '#c46a2a', 36)}{leg(66, 24, 0, '#c46a2a', 30)}
            <circle cx={-148} cy={4} r={17} fill="#f7b9a8" /><ellipse cx={-20} cy={-10} rx={140} ry={88} fill="url(#w98h)" /><ellipse cx={-6} cy={34} rx={104} ry={46} fill="url(#w98w)" />
            {leg(-66, 34, 0, '#e58a42', 38)}{leg(84, 30, 0.5, '#f0994f', 31)}
            <g transform={`translate(112 ${-42 + 4 * run(0.2)}) rotate(${4 * run(0.4)})`}><circle cx={-34} cy={-70} r={29} fill="#d97f3a" /><circle cx={-32} cy={-68} r={16} fill="#f7b9a8" /><circle cx={26} cy={-74} r={27} fill="#e58a42" /><circle cx={28} cy={-72} r={15} fill="#f7b9a8" /><ellipse rx={80} ry={72} fill="url(#w98h)" /><ellipse cx={26} cy={26} rx={56} ry={39} fill="url(#w98w)" /><circle cx={24} cy={-14} r={14} fill="#2a1a12" /><circle cx={29} cy={-20} r={5} fill="#fff" /><ellipse cx={77} cy={8} rx={12} ry={9} fill="#e8735c" /><path d="M66 26q-8 12 -20 6" stroke="#8a4a2a" strokeWidth={5} strokeLinecap="round" fill="none" /><rect x={58} y={30} width={11} height={13} rx={3} fill="#fff" /><circle cx={-2} cy={22} r={16} fill="#ff9d8a" opacity={0.6} /></g>
          </g>
          {[0, 1, 2].map((i) => { const u = (t * 6 + i / 3) % 1; return <path key={i} transform={`translate(${60 - u * 170} ${-10 - u * 80 + i * 16})`} d="M0 -17C8 -5 13 2 13 9A13 13 0 0 1 -13 9C-13 2 -8 -5 0 -17Z" fill="#7fc4ec" opacity={Math.sin(u * Math.PI)} />; })}
        </g>
        <circle cx={CX} cy={CY} r={23} fill="#4f86b5" /><circle cx={CX - 6} cy={CY - 7} r={8} fill="#cfe4f3" />
        {[-1, 1].map((d) => [0, 1, 2].map((i) => <path key={`${d}${i}`} d={`M${CX + d * (R + 34 + i * 26)} ${CY - 90 + i * 16}Q${CX + d * (R + 56 + i * 28)} ${CY} ${CX + d * (R + 34 + i * 26)} ${CY + 90 - i * 16}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={(0.5 + 0.5 * wave(t, 10, -i * 0.2)) * 0.85} />))}
      </svg>
    </AbsoluteFill>
  );
};
