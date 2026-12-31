import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pelan teknikal bank dilukis garis demi garis, anak panah beban turun dan tiang tegasan menjadi merah. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const D = (d: string, a: number, w = 3) => ({d, a, w});
const LN = [D('M900 880H1740', 0), D('M920 850H1720V880', 0.01), D('M940 820H1700V850', 0.02), D('M960 820V400', 0.05, 4), D('M1680 820V400', 0.05, 4), D('M930 400H1710V350H930Z', 0.12, 4), D('M900 350L1320 170L1740 350Z', 0.17, 5), D('M1000 336L1320 200L1640 336Z', 0.2), D('M1320 238a34 34 0 1 1 -.1 0', 0.23), ...[980, 1090, 1200, 1390, 1500, 1610].flatMap((x, i) => [D(`M${x} 800V430H${x + 50}V800Z`, 0.06 + i * 0.015, 4), D(`M${x - 10} 820V800H${x + 60}V820M${x - 10} 400V430H${x + 60}V400`, 0.08 + i * 0.015), D(`M${x + 16} 800V430M${x + 33} 800V430`, 0.1 + i * 0.015, 1.6)]), D('M1270 820V560H1370V820M1320 560V820', 0.16)];
const DM = [D('M900 940H1740M900 920V960M1740 920V960', 0.22, 2), D('M1800 880V170M1780 880H1820M1780 170H1820M1780 350H1820', 0.24, 2), D('M1320 120V960', 0.26, 1.6)];
const F = many(4, 80, (r) => ({x: r() * W, y: r() * H, o: r() * 0.1, s: 40 + r() * 160}));

export const W215BankBlueprint: React.FC = () => {
  const t = (useT() + 0.5) % 1;
  const k = (a: number) => ss(a, a + 0.1, t) - ss(0.88 + a * 0.12, 0.96 + a * 0.12, t), st = ss(0.4, 0.55, t) - ss(0.78, 0.88, t);
  const P = (l: {d: string; a: number; w: number}, i: number, c: string, dash?: boolean) => <path key={i} d={l.d} pathLength={1} strokeDasharray="1 1.001" strokeDashoffset={1 - k(l.a)} stroke={c} strokeWidth={l.w} fill="none" strokeLinejoin="round" opacity={k(l.a) > 0.002 ? 1 : 0} />;
  return (
    <AbsoluteFill style={{background: '#174a86'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {G('bg', '#2468ad', '#174a86 .6', '#0d3163')}<pattern id="g1" width={40} height={40} patternUnits="userSpaceOnUse"><path d="M40 0H0V40" stroke="#9fd0ff" strokeWidth={1.4} fill="none" opacity={0.3} /></pattern><pattern id="g2" width={200} height={200} patternUnits="userSpaceOnUse"><path d="M200 0H0V200" stroke="#9fd0ff" strokeWidth={2.6} fill="none" opacity={0.35} /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        {F.map((f, i) => <circle key={i} cx={f.x} cy={f.y} r={f.s} fill={i % 2 ? '#fff' : '#06264f'} opacity={f.o * 0.35} />)}
        <rect x={40} y={40} width={W - 80} height={H - 80} fill="none" stroke="#d6ecff" strokeWidth={4} opacity={0.8} />
        <g opacity={0.95}>{LN.map((l, i) => P(l, i, '#eaf6ff'))}{DM.map((l, i) => P(l, i, '#a9d6ff'))}</g>
        {[1005, 1115, 1225, 1415, 1525, 1635].map((x, i) => { const s = st * (0.45 + 0.55 * Math.abs(Math.sin(i * 1.9 + 1))), m = i === 3 ? 1 : s * 0.7; return <g key={x} opacity={st}>
          <path d={`M${x - 25 - m * 16 * st} 800Q${x - 25 + (i === 3 ? 34 * st : 6 * st)} 615 ${x - 25} 430H${x + 25}Q${x + 25 + (i === 3 ? 34 * st : 6 * st)} 615 ${x + 25} 800Z`} fill={i === 3 ? '#ff5a4a' : '#ffb04a'} opacity={i === 3 ? 0.6 : 0.3 * m} />
          {[0, 1].map((q) => { const u = fr(t * 6 + q / 2 + i * 0.13); return <path key={q} transform={`translate(${x} ${40 + u * 90})`} d="M0 0V44M-13 28L0 46L13 28" stroke={i === 3 ? '#ff6a58' : '#ffd08a'} strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(u * Math.PI)} />; })}
        </g>; })}
        <g opacity={st}><circle cx={1415} cy={620} r={98 + wave(t, 6) * 7} fill="none" stroke="#ff6a58" strokeWidth={6} strokeDasharray="22 12" /><path d="M1398 560l24 34l-20 24l28 40" stroke="#fff" strokeWidth={6} fill="none" /></g>
        {(() => { const u = fr(t * 2), x = 900 + u * 840; return <g opacity={Math.sin(u * Math.PI)}><path d={`M${x} 140V900`} stroke="#d6ecff" strokeWidth={3} strokeDasharray="10 8" /><circle cx={x} cy={910} r={9} fill="#d6ecff" /></g>; })()}
        <g transform="translate(150 700)" stroke="#d6ecff" fill="none" strokeWidth={3}>{k(0.1) > 0.01 && <g opacity={k(0.1)}><circle cx={110} cy={110} r={104} /><circle cx={110} cy={110} r={74} /><path d={seq(20).map((i) => { const a = i / 20 * TAU, b = a + 0.16; return `M${110 + Math.cos(a) * 80} ${110 + Math.sin(a) * 80}L${110 + Math.cos(b) * 98} ${110 + Math.sin(b) * 98}`; }).join('')} transform={`rotate(${t * 90} 110 110)`} strokeWidth={0} /><path d="M110 -20V240M-20 110H240" strokeDasharray="18 7 4 7" /></g>}</g>
      </svg>
    </AbsoluteFill>
  );
};
