import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Makro menara lampu isyarat: hijau -> ambar -> merah -> kembali hijau. Bokeh kilang di belakang. */
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
const BOK = (() => { const r = mulberry32(12); return Array.from({length: 44}, () => ({x: r() * W, y: 60 + r() * 900, r: 24 + r() * 86, c: ['#6fb7c9', '#e0b46a', '#8fd0a8', '#d98a6a'][Math.floor(r() * 4)], o: 0.08 + r() * 0.2, k: 1 + Math.floor(r() * 3), p: r()})); })();
const X = 1340, SEG: [string, string, string, string][] = [['r', '#ff3b2e', '#7a120c', '#ffd2c8'], ['a', '#ffb020', '#7d4c06', '#fff0c4'], ['g', '#2fe07e', '#0c5a30', '#d4ffe4']];
export const Y424StackLight: React.FC = () => {
  const t = (useT() + 0.66) % 1;
  const L = [sm((t - 0.58) / 0.03) * (1 - sm((t - 0.93) / 0.03)) * (0.55 + 0.45 * Math.sign(wave(t, 14))), sm((t - 0.3) / 0.03) * (1 - sm((t - 0.58) / 0.03)) * (0.7 + 0.3 * wave(t, 8)), 1 - sm((t - 0.3) / 0.03) + sm((t - 0.94) / 0.03)];
  const tint = L[0] > 0.3 ? 0 : L[1] > 0.3 ? 1 : 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#1a262c'}}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#31454e" /><stop offset="0.6" stopColor="#1c2a31" /><stop offset="1" stopColor="#0d1418" /></linearGradient>
        <linearGradient id="me" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#12171a" /><stop offset="0.16" stopColor="#8b979e" /><stop offset="0.3" stopColor="#f0f4f6" /><stop offset="0.48" stopColor="#78858c" /><stop offset="0.8" stopColor="#2a3338" /><stop offset="0.94" stopColor="#5e6a71" /><stop offset="1" stopColor="#0c1012" /></linearGradient>
        {SEG.map(([k, c, d, w]) => <React.Fragment key={k}><linearGradient id={`off${k}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={d} stopOpacity="1" /><stop offset="0.3" stopColor={c} stopOpacity="0.55" /><stop offset="0.6" stopColor={d} /><stop offset="1" stopColor="#0c0f10" /></linearGradient><linearGradient id={`on${k}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={c} /><stop offset="0.45" stopColor={w} /><stop offset="0.6" stopColor={w} /><stop offset="1" stopColor={c} /></linearGradient><radialGradient id={`gl${k}`}><stop offset="0" stopColor={c} stopOpacity="0.7" /><stop offset="0.4" stopColor={c} stopOpacity="0.24" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient></React.Fragment>)}
        <radialGradient id="bk"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.85" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <linearGradient id="bs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b7980" /><stop offset="0.05" stopColor="#3a464c" /><stop offset="1" stopColor="#12181b" /></linearGradient>
        <linearGradient id="soft" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0b1114" stopOpacity="0" /><stop offset="0.5" stopColor="#0b1114" stopOpacity="0.55" /><stop offset="1" stopColor="#0b1114" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {[60, 340, 700, 1000, 1660].map((x, i) => <rect key={i} x={x - 30} width={[120, 170, 100, 150, 200][i]} height={H} fill="url(#soft)" />)}{[170, 420].map((y) => <path key={y} d={`M0 ${y}H1920`} stroke="#0b1114" strokeWidth={34} opacity={0.22} />)}
      {BOK.map((b, i) => <circle key={i} cx={b.x + 16 * wave(t, 1, b.p)} cy={b.y} r={b.r} fill={b.c} stroke={b.c} strokeWidth={3} opacity={b.o * (0.75 + 0.25 * wave(t, b.k, b.p))} />)}
      {SEG.map(([k], i) => <circle key={k} cx={X} cy={250 + i * 206} r={880} fill={`url(#gl${k})`} opacity={L[i] * 0.95} />)}
      <path d="M760 984H1920V1080H700Z" fill="url(#bs)" /><path d="M760 984H1920" stroke={SEG[tint][1]} strokeWidth={5} opacity={0.75} />
      {SEG.map(([k], i) => <ellipse key={k} cx={X} cy={1020} rx={520} ry={60} fill={`url(#gl${k})`} opacity={L[i]} />)}
      {/* tiang dan tapak */}
      <rect x={X - 44} y={760} width={88} height={190} fill="url(#me)" /><path d={`M${X - 170} 936H${X + 170}L${X + 190} 992H${X - 190}Z`} fill="url(#me)" />{[-140, 140].map((x) => <g key={x}><ellipse cx={X + x} cy={962} rx={17} ry={10} fill="#0c1012" /><ellipse cx={X + x} cy={958} rx={13} ry={7} fill="#c4ced3" /></g>)}
      <path d={`M${X - 148} 750H${X + 148}L${X + 110} 788H${X - 110}Z`} fill="url(#me)" />
      {/* segmen */}
      {SEG.map(([k, c], i) => { const y = 148 + i * 206; return <g key={k}>
        <path d={`M${X - 140} ${y}H${X + 140}V${y + 182}H${X - 140}Z`} fill={`url(#off${k})`} />
        <rect x={X - 34} y={y + 26} width={68} height={130} rx={24} fill="#0a0d0e" opacity={0.35 * (1 - L[i])} />
        <path d={`M${X - 140} ${y}H${X + 140}V${y + 182}H${X - 140}Z`} fill={`url(#on${k})`} opacity={L[i]} />
        {Array.from({length: 15}, (_, q) => { const u = -1 + (q + 0.5) / 7.5, x = X + 138 * Math.sin((u * Math.PI) / 2); return <path key={q} d={`M${x} ${y + 4}V${y + 178}`} stroke={q % 2 ? '#fff' : '#000'} strokeOpacity={q % 2 ? 0.22 : 0.2} strokeWidth={5} />; })}
        {[40, 90, 140].map((q) => <path key={q} d={`M${X - 140} ${y + q}H${X + 140}`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
        <path d={`M${X - 96} ${y + 16}V${y + 166}`} stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity={0.5} /><path d={`M${X + 116} ${y + 20}V${y + 160}`} stroke={c} strokeWidth={6} strokeLinecap="round" opacity={0.8} />
        <rect x={X - 150} y={y + 180} width={300} height={28} rx={5} fill="url(#me)" /><path d={`M${X - 148} ${y + 206}H${X + 148}`} stroke="#000" strokeOpacity={0.6} strokeWidth={4} />
      </g>; })}
      <path d={`M${X - 150} 150V126C${X - 150} 92 ${X - 90} 70 ${X} 70S${X + 150} 92 ${X + 150} 126V150Z`} fill="url(#me)" /><path d={`M${X - 108} 108C${X - 80} 92 ${X - 40} 86 ${X - 10} 86`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.7} />
      {/* kabel */}
      <path d={`M${X + 44} 880C${X + 200} 890 ${X + 220} 1010 ${X + 600} 1000`} stroke="#0c1012" strokeWidth={24} fill="none" /><path d={`M${X + 44} 875C${X + 206} 885 ${X + 226} 1003 ${X + 600} 993`} stroke="#5e6a71" strokeWidth={5} fill="none" />
    </svg>
  );
};
