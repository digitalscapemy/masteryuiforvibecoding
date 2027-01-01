import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Cat air: bunga payung yarrow berlapis lut; lalat bunga kekal terapung dengan sayap kabur, anjak pantas antara titik. */
const r = mulberry32(53), BL = R(26, () => [r() * W, r() * H, 90 + r() * 220, r()]), FL = (n: number, w: number) => R(n, (i) => { const u = (i * 0.618) % 1 * 2 - 1, v = r(); return {x: u * w, y: -Math.cos(u * 1.35) * 62 + v * 46, s: 0.8 + r() * 0.5, p: r()}; }).sort((a, b) => a.y - b.y); const YA: [number, number, number, {x: number; y: number; s: number; p: number}[]][] = [[1230, 690, 1.25, FL(62, 250)], [1640, 560, 1, FL(50, 220)], [880, 830, 0.85, FL(44, 210)], [1800, 860, 0.8, FL(36, 190)]];
export const G0753HoverflyYarrow: React.FC = () => {
  const t = useT();
  const PT = [[1180, 380], [1420, 300], [1040, 470], [1180, 380]], sg = t * 3, si = Math.floor(sg) % 3, sf2 = ss(0.72, 1, fr(sg)), fx = mix(PT[si][0], PT[si + 1][0], sf2) + 9 * wave(t, 5), fy = mix(PT[si][1], PT[si + 1][1], sf2) + 12 * wave(t, 4, 0.2), tl = -7 + (PT[si + 1][0] - PT[si][0]) * 0.05 * hp(sf2);
  const Wg = ({a, x}: {a: number; x: number}) => <g transform={`translate(${x} -46) rotate(${a})`}><path d="M0 0C-40 -70 -50 -190 10 -250C60 -210 60 -80 0 0Z" fill="#b9c9d6" opacity={0.32} stroke="#7f93a6" strokeWidth={2.5} /></g>;
  return (
    <Sv bg="#fbfaf0">
      <defs><G id="wb" r c={['#d9e8b0 .6', '#c9dfa0 .4 .7', '#c9dfa0 .55 .93', '#c9dfa0 0']} /><G id="wy" r c={['#ffe9a0 .6', '#ffe08a .35 .8', '#ffd76a .5 .94', '#ffd76a 0']} /><G id="wp" r c={['#c4dfe9 .55', '#b0d3e3 .35 .75', '#b0d3e3 .5 .94', '#b0d3e3 0']} /></defs>
      <rect width={W} height={H} fill="#fbfaf0" />{BL.map((b, i) => <ellipse key={i} cx={b[0] + 12 * wave(t, 1, b[3])} cy={b[1]} rx={b[2]} ry={b[2] * 0.74} fill={`url(#${['wb', 'wy', 'wp'][i % 3]})`} opacity={b[0] < 700 ? 0.32 : 0.6} transform={`rotate(${b[3] * 90} ${b[0]} ${b[1]})`} />)}
      {/* rumput pudar */}
      {R(44, (i) => { const x = 620 + ((i * 313) % 1340), h = 260 + ((i * 97) % 420), a = 26 * wave(t, 1, x / 1900); return <path key={i} d={`M${x} 1100C${x + 9} ${1090 - h * 0.5} ${x + a * 0.5 - 15} ${1090 - h * 0.8} ${x + a + 20} ${1090 - h}C${x + a} ${1090 - h * 0.7} ${x + 26} ${1090 - h * 0.4} ${x + 19} 1100Z`} fill={['#8fb35a', '#6f9a4a', '#b4c96a'][i % 3]} opacity={0.35} />; })}
      {YA.map(([x, y, s, f], n) => { const sw = 2.2 * wave(t, 1, n * 0.27); return <g key={n} transform={`rotate(${sw} ${x} 1200) translate(${x} ${y}) scale(${s})`}><path d="M8 20C20 200 -14 380 6 640" stroke="#6f9a4a" strokeWidth={15} fill="none" opacity={0.8} /><path d="M13 20C24 200 -8 380 11 640" stroke="#3f6f34" strokeWidth={4} fill="none" opacity={0.5} />{[-200, -130, -60, 60, 130, 200].map((q) => <path key={q} d={`M8 90Q${q * 0.4} 40 ${q} ${-4 - 20 * Math.cos(q / 150)}`} stroke="#7fa650" strokeWidth={8} fill="none" opacity={0.75} />)}{[170, 290].map((q, k) => <g key={q} transform={`translate(8 ${q}) rotate(${k ? -58 : 52})`}>{R(11, (i) => [-1, 1].map((d) => <path key={`${i}${d}`} d={`M0 ${-12 - i * 15}q${d * 21} -6 ${d * (34 - i * 2)} -26`} stroke="#5f8f40" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />))}<path d="M0 0V-180" stroke="#5f8f40" strokeWidth={6} /></g>)}{f.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-15} rx={11.5} ry={13} fill={p.p > 0.6 ? '#fdf4f2' : '#ffffff'} stroke="#c3cbb4" strokeWidth={2} transform={`rotate(${a + p.p * 60})`} />)}<circle r={8.5} fill="#f2d76a" stroke="#c9a63c" strokeWidth={2} /><circle cx={2} cy={3} r={3.5} fill="#a8842c" opacity={0.6} /></g>)}<ellipse cx={40} cy={10} rx={200} ry={36} fill="#9fb06a" opacity={0.16} /></g>; })}
      {/* lalat bunga */}
      <g transform={`translate(${fx} ${fy}) rotate(${tl}) scale(0.95)`} strokeLinecap="round">
        {[-62, -38, -14, 12].map((a, i) => <Wg key={i} a={a + 10 * Math.sin(TAU * (t * 75 + i * 0.25))} x={-8} />)}
        <path d="M-30 10C-50 36 -44 62 -60 76M-4 16C-10 44 4 62 -6 84M26 10C40 34 36 54 56 66" stroke="#3a2c18" strokeWidth={6} fill="none" />
        <path d="M30 -24C90 -46 180 -36 236 8C190 44 90 40 30 18Z" fill="#f5b52c" stroke="#5a3a10" strokeWidth={4} />{[74, 116, 158, 196].map((x, i) => <path key={x} d={`M${x} ${-37 + i * 4}q17 34 0 ${68 - i * 9}l17 ${-4}q15 -30 0 ${-60 + i * 9}z`} fill="#2c1c10" />)}<path d="M50 -22C100 -36 160 -28 210 2" stroke="#fff0b8" strokeWidth={6} fill="none" opacity={0.7} />
        <ellipse cx={-4} cy={-8} rx={50} ry={38} fill="#6f5a34" stroke="#3a2c18" strokeWidth={4} /><path d="M-36 -26Q-4 -50 34 -26" stroke="#c9a860" strokeWidth={10} fill="none" opacity={0.7} /><path d="M26 -30q21 4 20 21q-15 9 -28 -3z" fill="#f2c94a" />
        <ellipse cx={-66} cy={-8} rx={28} ry={34} fill="#a8402a" stroke="#5a1f14" strokeWidth={4} /><ellipse cx={-74} cy={-19} rx={9} ry={12} fill="#f2a98a" opacity={0.85} /><path d="M-88 8q-21 2 -21 17q15 8 26 -6z" fill="#f2c94a" /><path d="M-90 -18l-21 -15" stroke="#3a2c18" strokeWidth={6} />
      </g>
      {R(20, (i) => <circle key={i} cx={700 + ((i * 263) % 1180)} cy={90 + ((i * 149) % 700) + 15 * wave(t, 1, i * 0.13)} r={3 + (i % 4) * 2.4} fill={i % 2 ? '#e8b93c' : '#8fae5a'} opacity={0.4} />)}
    </Sv>
  );
};
