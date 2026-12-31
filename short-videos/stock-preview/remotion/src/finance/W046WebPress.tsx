import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Linocut: mesin cetak web; kertas berjalan melalui penggelek besar, tercetak lajur kelabu dan graf jatuh, jatuh sebagai timbunan. */
const K = '#1c1a18', C = '#f0e4c8', R = '#d03a2b', r = mulberry32(146), SPD = 2400;
const N1 = [420, 700, 190], N2 = [830, 470, 220], N3 = [1230, 690, 180];
// laluan web kertas: dari gulungan kiri, naik ke silinder 2, turun ke silinder 3, keluar kanan
const PT: [number, number][] = (() => { const o: [number, number][] = [], arc = (c: number[], a: number, b: number, n = 30) => { for (let i = 0; i <= n; i++) { const q = a + (b - a) * i / n; o.push([c[0] + c[2] * Math.cos(q), c[1] + c[2] * Math.sin(q)]); } }; arc(N1, Math.PI * 1.0, Math.PI * 1.36); arc(N1, -2.0, -1.95, 2); arc(N2, -2.45, -0.62, 40); arc(N3, 2.45, 0.9, 34); o.push([1500, 905], [1960, 905]); return o; })();
const S = (() => { const a = [0]; for (let i = 1; i < PT.length; i++) a.push(a[i - 1] + Math.hypot(PT[i][0] - PT[i - 1][0], PT[i][1] - PT[i - 1][1])); return a; })(), TL = S[S.length - 1];
const at = (s: number) => { let i = 1; while (i < S.length - 1 && S[i] < s) i++; const u = (s - S[i - 1]) / (S[i] - S[i - 1] || 1); return [PT[i - 1][0] + (PT[i][0] - PT[i - 1][0]) * u, PT[i - 1][1] + (PT[i][1] - PT[i - 1][1]) * u, Math.atan2(PT[i][1] - PT[i - 1][1], PT[i][0] - PT[i - 1][0]) * 57.3]; };
const D = 'M' + PT.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
const CUT = Array.from({length: 300}, () => ({x: r() * W, y: r() * H, l: 10 + r() * 40, a: r() * 24 - 12, o: r()}));
const Roll: React.FC<{c: number[]; a: number; k: number}> = ({c, a, k}) => (
  <g transform={`translate(${c[0]} ${c[1]})`}><circle r={c[2] + 7} fill={K} /><circle r={c[2] - 6} fill={k === 1 ? R : C} /><g transform={`rotate(${a})`}>
    {Array.from({length: 40}, (_, i) => <path key={i} transform={`rotate(${i * 9})`} d={`M0 ${-c[2] + 14}l5 ${26 + (i % 3) * 10}h-10Z`} fill={K} />)}
    <circle r={c[2] * 0.58} fill={K} /><circle r={c[2] * 0.52} fill={k === 1 ? C : R} />{[0, 60, 120].map((q) => <path key={q} transform={`rotate(${q})`} d={`M${-c[2] * 0.52} -11H${c[2] * 0.52}V11H${-c[2] * 0.52}Z`} fill={K} />)}<circle r={c[2] * 0.2} fill={K} /><circle r={c[2] * 0.1} fill={C} />
  </g></g>
);
export const W046WebPress: React.FC = () => {
  const t = useT(), off = t * SPD, PG = 300, n = Math.ceil(TL / 12), step = 12;
  return (
    <AbsoluteFill style={{background: C}}>
      <svg width={W} height={H}>
        {CUT.map((c, i) => <path key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.a})`} d={`M0 0q${c.l / 2} -5 ${c.l} 0q${-c.l / 2} 4 ${-c.l} 0`} fill={i % 7 ? '#d9c9a3' : '#c4b184'} />)}
        <circle cx={1540} cy={300} r={190} fill={R} />{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15 + t * 15} 1540 300)`} d={`M1540 ${88 - (i % 2) * 14}l9 -70h-18Z`} fill={R} />)}
        <path d="M120 1000V640L250 560V900H640V330H700V250H960V330H1010V900H1080V560H1390V620H1440V1000Z" fill={K} />
        {Array.from({length: 26}, (_, i) => <path key={i} d={`M${150 + i * 48} ${960 - (i % 4) * 12}l5 ${-60 - (i * 37) % 90}l6 ${60 + (i * 37) % 90}Z`} fill={C} opacity={0.85} />)}
        {[[690, 280], [970, 280], [1110, 590], [1360, 590], [160, 660], [160, 960], [1400, 960]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill={C} />)}
        <Roll c={N1} a={t * 360 * 2} k={0} /><Roll c={N3} a={-t * 360 * 2} k={0} /><Roll c={N2} a={t * 360 * 2} k={1} /><Roll c={[1010, 250, 74]} a={-t * 360 * 5} k={0} /><Roll c={[1400, 540, 66]} a={t * 360 * 5} k={1} />
        <path d={D} fill="none" stroke={K} strokeWidth={56} strokeLinejoin="round" /><path d={D} fill="none" stroke={C} strokeWidth={43} strokeLinejoin="round" />
        {Array.from({length: n}, (_, i) => { const s = i * step + (off % step), g = (((s - off) % PG) + PG) % PG; if (s >= TL - 2 || s < 300) return null; const [x, y, a] = at(s); const el = g < 14 ? <rect x={-7} y={-21} width={6} height={42} fill={K} /> : g < 90 ? <g fill={K}><rect x={-6} y={-15} width={9} height={8} /><rect x={-6} y={-3} width={9} height={6} /><rect x={-6} y={8} width={9} height={6} /></g> : g > 120 && g < 240 ? <rect x={-6} y={-15 + ((g - 120) / 120) * 24 + (Math.floor(g / 24) % 2) * -6} width={13} height={8} fill={R} /> : g >= 252 && g < 290 ? <g fill={K}><rect x={-6} y={-13} width={10} height={6} /><rect x={-6} y={5} width={10} height={6} /></g> : null; return el && <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>{el}</g>; })}
        <rect y={1000} width={W} height={80} fill={K} />{Array.from({length: 40}, (_, i) => <path key={i} d={`M${i * 50} ${1020 + (i % 3) * 16}q26 -7 44 0q-20 5 -44 0Z`} fill={C} opacity={0.7} />)}
        {[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1; return <path key={i} transform={`translate(${250 + 30 * i} ${470 - u * 330}) scale(${0.4 + u * 1.1})`} d="M-40 20a30 30 0 0 1 6 -58a44 44 0 0 1 80 -4a32 32 0 0 1 4 62Z" fill={K} opacity={Math.sin(u * Math.PI) * 0.9} />; })}
        <rect x={215} y={470} width={70} height={110} fill={K} /><rect x={200} y={456} width={100} height={24} fill={K} />
      </svg>
    </AbsoluteFill>
  );
};
