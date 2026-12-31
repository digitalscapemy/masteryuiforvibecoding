import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Still life antik: manometer raksa dalam kotak mahogani, turus perak naik turun berdenyut, manset kain dan lampu hangat. */
const R = mulberry32(131);
const GRN = Array.from({length: 34}, () => [R(), R(), R()]);
export const D131MercuryBox: React.FC = () => {
  const t = useT(), base = 0.5 - 0.5 * Math.cos(TAU * t), lvl = 0.12 + 0.74 * base + 0.024 * wave(t, 12) * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 0.42) / 0.5))), top = 830 - 640 * lvl, fl = 0.92 + 0.05 * wave(t, 3) + 0.03 * wave(t, 7, 0.3);
  const wood = (x: number, y: number, w: number, h: number, id: string, seed: number, v = false) => <g><rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />{GRN.slice(seed, seed + 9).map((g, i) => v ? <path key={i} d={`M${x + g[0] * w} ${y}Q${x + g[0] * w + 10 * g[1]} ${y + h / 2} ${x + g[0] * w - 4} ${y + h}`} stroke="#2c0f0a" strokeWidth={1.5 + g[2] * 2} opacity={0.28} fill="none" /> : <path key={i} d={`M${x} ${y + g[0] * h}Q${x + w / 2} ${y + g[0] * h + 12 * (g[1] - 0.5)} ${x + w} ${y + g[0] * h + 3}`} stroke="#2c0f0a" strokeWidth={1.5 + g[2] * 2} opacity={0.28} fill="none" />)}</g>;
  return (
    <AbsoluteFill style={{background: '#231611'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.8" cy="0.28" r="0.95"><stop offset="0" stopColor="#8a6a44" /><stop offset="0.4" stopColor="#4a3524" /><stop offset="1" stopColor="#1a100c" /></radialGradient>
          <linearGradient id="m1" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#5a2013" /><stop offset="0.5" stopColor="#8c3b22" /><stop offset="1" stopColor="#a75231" /></linearGradient>
          <linearGradient id="m2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#a04a2b" /><stop offset="1" stopColor="#54200f" /></linearGradient>
          <linearGradient id="ds" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7a4a2b" /><stop offset="1" stopColor="#2c170d" /></linearGradient>
          <linearGradient id="hg" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#5d6670" /><stop offset="0.3" stopColor="#f6fafc" /><stop offset="0.5" stopColor="#aab4bd" /><stop offset="0.8" stopColor="#6c757f" /><stop offset="1" stopColor="#c9d1d8" /></linearGradient>
          <linearGradient id="br" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset="0.4" stopColor="#c6923c" /><stop offset="1" stopColor="#6e4a17" /></linearGradient>
          <linearGradient id="pn" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fbf3dd" /><stop offset="1" stopColor="#d9c69c" /></linearGradient>
          <linearGradient id="cf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5f7367" /><stop offset="0.5" stopColor="#43564b" /><stop offset="1" stopColor="#22302a" /></linearGradient>
          <radialGradient id="lp"><stop offset="0" stopColor="#ffe2a0" stopOpacity="0.7" /><stop offset="0.4" stopColor="#ffc46a" stopOpacity="0.22" /><stop offset="1" stopColor="#ffc46a" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#000" stopOpacity="0.7" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
          <radialGradient id="rb" cx="0.6" cy="0.3" r="0.8"><stop offset="0" stopColor="#7b6a62" /><stop offset="0.4" stopColor="#3a2e2a" /><stop offset="1" stopColor="#120c0a" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect y={880} width={W} height={200} fill="url(#ds)" /><path d="M0 882H1920" stroke="#c98f58" strokeWidth={3} opacity={0.5} />
        {GRN.map((g, i) => <path key={i} d={`M0 ${890 + g[0] * 180}Q960 ${884 + g[0] * 190 + 10 * g[1]} 1920 ${890 + g[0] * 180}`} stroke="#1a0c06" strokeWidth={1 + g[2] * 2} opacity={0.3} fill="none" />)}
        {/* buku lama kabur di kiri */}
        <g opacity={0.6}>{[['#3d2a22', 90, 300], ['#5a3a26', 142, 340], ['#33413a', 204, 280], ['#6a4a2a', 258, 320]].map(([c, x, h], i) => <g key={i}><rect x={x} y={882 - (h as number)} width={48} height={h} fill={c as string} /><path d={`M${(x as number) + 4} ${882 - (h as number) + 40}h40M${(x as number) + 4} ${882 - 46}h40`} stroke="#c6923c" strokeWidth={4} opacity={0.6} /></g>)}</g>
        <circle cx={1660} cy={250} r={720} fill="url(#lp)" opacity={fl} />
        <ellipse cx={1160} cy={962} rx={520} ry={52} fill="url(#sh)" />
        {/* tudung terbuka: panel dengan skala dan tiub */}
        {wood(960, 90, 400, 790, 'm1', 0, true)}<rect x={988} y={118} width={344} height={750} fill="url(#pn)" stroke="#3a150c" strokeWidth={6} />
        {[[976, 104], [1344, 104], [976, 850], [1344, 850]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill="url(#br)" />)}
        {Array.from({length: 31}, (_, i) => { const y = 830 - i * 21.3, b = i % 5 === 0; return <g key={i}><path d={`M1116 ${y}h${b ? -62 : -34}M1204 ${y}h${b ? 62 : 34}`} stroke="#3b2417" strokeWidth={b ? 5 : 2.6} /></g>; })}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={1026} cy={830 - i * 106.5} r={7} fill={i > 4 ? '#a33a2a' : '#3b2417'} />)}
        <rect x={1128} y={150} width={64} height={712} rx={30} fill="#3a2a1e" opacity={0.25} /><rect x={1138} y={150} width={44} height={712} rx={22} fill="#eef3f2" opacity={0.75} />
        <path d={`M1146 862V${top + 6}Q1160 ${top - 12} 1174 ${top + 6}V862Z`} fill="url(#hg)" /><path d={`M1144 ${top}Q1160 ${top - 14} 1176 ${top}`} stroke="#fff" strokeWidth={3} fill="none" />
        <rect x={1138} y={150} width={44} height={712} rx={22} fill="none" stroke="#c4cdca" strokeWidth={3} /><path d="M1146 170V850" stroke="#fff" strokeWidth={5} opacity={0.85} strokeLinecap="round" />
        <rect x={1122} y={132} width={76} height={40} rx={8} fill="url(#br)" /><rect x={1116} y={828} width={88} height={52} rx={8} fill="url(#br)" /><circle cx={1160} cy={130} r={13} fill="url(#br)" />
        <path d={`M1160 ${top}h-170`} stroke="#a33a2a" strokeWidth={2.4} opacity={0.0} />
        {/* badan kotak */}
        <path d="M850 880H1470L1500 1000H820Z" fill="#2a0f08" /><path d="M862 884H1458L1480 950H840Z" fill="#4c1a18" />
        {wood(820, 950, 680, 92, 'm2', 12)}<path d="M820 950H1500" stroke="#e39a68" strokeWidth={4} opacity={0.7} /><rect x={1128} y={964} width={64} height={46} rx={6} fill="url(#br)" /><circle cx={1160} cy={990} r={8} fill="#3a240c" />
        <g transform="translate(1160 912)"><rect x={-250} y={-26} width={500} height={52} rx={22} fill="#30100f" opacity={0.7} /></g>
        {/* tiub getah ke manset dan pam */}
        <g fill="none" strokeLinecap="round"><path d="M1188 868C1300 900 1350 860 1430 880C1540 905 1560 960 1600 968" stroke="#130b09" strokeWidth={26} /><path d="M1188 862C1300 894 1350 854 1430 874C1540 899 1560 954 1600 962" stroke="#6b5148" strokeWidth={7} opacity={0.8} /></g>
        <ellipse cx={1690} cy={1032} rx={190} ry={24} fill="url(#sh)" /><g transform={`translate(1690 962) scale(${1 - 0.05 * Math.max(0, wave(t, 6)) * (t < 0.5 ? 1 : 0)} ${1 - 0.17 * Math.max(0, wave(t, 6)) * (t < 0.5 ? 1 : 0)})`}><path d="M-100 0C-96 -46 -50 -72 10 -70C80 -66 118 -34 118 0C118 34 80 66 10 70C-50 72 -96 46 -100 0Z" fill="url(#rb)" /><path d="M-40 -48Q20 -66 76 -40" stroke="#ffd9a0" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.5} /></g><rect x={1572} y={944} width={36} height={36} rx={6} fill="url(#br)" />
        <ellipse cx={560} cy={1030} rx={330} ry={30} fill="url(#sh)" />
        <g transform="translate(560 940)"><path d="M-260 70C-300 10 -270 -70 -180 -82H150C240 -76 280 0 250 70Z" fill="url(#cf)" /><path d="M150 -82C90 -70 78 60 128 70H250C280 0 240 -76 150 -82Z" fill="#31413a" /><path d="M162 -58C124 -44 116 40 150 52C196 52 220 -40 162 -58Z" fill="#1a2420" /><path d="M172 -36C150 -26 146 24 164 32C190 30 200 -26 172 -36Z" fill="#5f7367" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${-246 + i * 23} ${-60 + Math.max(0, 40 - i * 14)}V64`} stroke="#22302a" strokeWidth={2} opacity={0.35} />)}<path d="M-170 -62H130" stroke="#b9c9b8" strokeWidth={4} strokeDasharray="14 9" opacity={0.6} /><path d="M-60 -84V70" stroke="#8a5a34" strokeWidth={24} /><rect x={-82} y={-34} width={44} height={48} rx={6} fill="none" stroke="url(#br)" strokeWidth={9} /></g>
        <path d="M800 950C780 930 800 900 860 900" stroke="#130b09" strokeWidth={22} fill="none" strokeLinecap="round" />
        {Array.from({length: 26}, (_, i) => { const u = (i * 0.618 + t) % 1; return <circle key={i} cx={1000 + ((i * 197) % 860) + wave(t, 1, i * 0.2) * 24} cy={860 - u * 760} r={1.6 + (i % 3) * 0.8} fill="#ffe0a2" opacity={0.6 * Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
