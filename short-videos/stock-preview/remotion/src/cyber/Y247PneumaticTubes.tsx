import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Line art: sistem tiub pneumatik menghantar kapsul fail; satu tiub pecah dan kapsul terlepas. */
const INK = '#1f2f46', RED = '#e2543f', BL = '#4f8fc4';
type Seg = number[][];
const P: {p: Seg; k: number; n: number}[] = [
  {p: [[-80, 200], [560, 200], [560, 470], [1100, 470], [1100, 200], [2000, 200]], k: 1, n: 4},
  {p: [[-80, 340], [330, 340], [330, 640], [820, 640], [820, 330], [1390, 330], [1390, 560], [2000, 560]], k: 1, n: 5},
  {p: [[-80, 700], [560, 700], [560, 770], [1240, 770], [1240, 640], [1640, 640], [1640, 370], [2000, 370]], k: 1, n: 4},
];
const RAD = 70;
const build = (p: Seg) => { const pts: number[][] = []; let d = `M${p[0]}`; pts.push(p[0]); for (let i = 1; i < p.length - 1; i++) { const a = p[i - 1], b = p[i], c = p[i + 1], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), r = Math.min(RAD, l1 / 2, l2 / 2), s = [b[0] - ((b[0] - a[0]) / l1) * r, b[1] - ((b[1] - a[1]) / l1) * r], e = [b[0] + ((c[0] - b[0]) / l2) * r, b[1] + ((c[1] - b[1]) / l2) * r]; d += `L${s}Q${b} ${e}`; pts.push(s); for (let k = 1; k <= 10; k++) { const u = k / 10, q = 1 - u; pts.push([q * q * s[0] + 2 * q * u * b[0] + u * u * e[0], q * q * s[1] + 2 * q * u * b[1] + u * u * e[1]]); } } d += `L${p[p.length - 1]}`; pts.push(p[p.length - 1]); const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return {d, pts, cum}; };
const B = P.map((q) => ({...q, ...build(q.p)}));
const at = (b: typeof B[0], u: number) => { const L = b.cum[b.cum.length - 1] * u; let i = 1; while (i < b.cum.length - 1 && b.cum[i] < L) i++; const a = b.pts[i - 1], c = b.pts[i], k = (L - b.cum[i - 1]) / (b.cum[i] - b.cum[i - 1] || 1); return [a[0] + (c[0] - a[0]) * k, a[1] + (c[1] - a[1]) * k, (Math.atan2(c[1] - a[1], c[0] - a[0]) * 180) / Math.PI]; };
const Cap: React.FC<{c: string}> = ({c}) => <g strokeLinejoin="round" stroke={INK} strokeWidth={5}><rect x={-44} y={-23} width={88} height={46} rx={16} fill="#fffaf0" /><path d="M-44 -7Q-44 -23 -28 -23H-22V23H-28Q-44 23 -44 7ZM44 -7Q44 -23 28 -23H22V23H28Q44 23 44 7Z" fill={c} /><path d="M-12 -8H12M-12 4H8" strokeWidth={4} fill="none" strokeLinecap="round" /></g>;
const BU = (() => { // fasa pecah pada tiub 2 di sekitar (1100..1180, 330)
  const b = B[1]; let best = 0, m = 1e9; for (let i = 0; i <= 2000; i++) { const [x, y] = at(b, i / 2000), d = Math.hypot(x - 1130, y - 330); if (d < m) { m = d; best = i / 2000; } } return best; })();
const FL = [[560, 335], [820, 480], [1100, 335], [330, 490], [1390, 445], [1640, 505], [900, 770]];

export const Y247PneumaticTubes: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f7efdc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="dt" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="2" fill={INK} opacity="0.13" /></pattern></defs>
        <rect width={W} height={H} fill="#f7efdc" /><rect width={W} height={H} fill="url(#dt)" />
        {/* bumi: garis lantai */}
        <path d="M0 960H1920" stroke={INK} strokeWidth={5} /><path d="M0 978H420M480 978H1180M1260 978H1920" stroke={INK} strokeWidth={2.5} opacity={0.5} />
        {B.map((b, i) => <g key={i} fill="none" strokeLinejoin="round"><path d={b.d} stroke={INK} strokeWidth={72} /><path d={b.d} stroke={i === 1 ? '#fbe6d6' : '#e3eef2'} strokeWidth={62} /></g>)}
        {B.map((b, i) => <path key={i} d={b.d} fill="none" stroke={BL} strokeWidth={3} strokeDasharray="4 34" strokeDashoffset={-t * 38 * 24} strokeLinecap="round" opacity={0.8} />)}
        {/* kapsul */}
        {B.map((b, i) => Array.from({length: b.n}, (_, j) => { const u = (j / b.n + t * 2 * b.k * 0.5 + i * 0.07) % 1; if (i === 1 && u > BU) return null; const [x, y, a] = at(b, u); return <g key={`${i}${j}`} transform={`translate(${x} ${y}) rotate(${a})`}><Cap c={i === 1 ? '#f0b545' : i ? '#7fb79a' : BL} /></g>; }))}
        {B.map((b, i) => <path key={i} d={b.d} fill="none" stroke="#fff" strokeWidth={9} opacity={0.75} transform="translate(-6 -17)" strokeDasharray="180 40 60 70" />)}
        {FL.map(([x, y], i) => { const v = i !== 6; return <g key={i} transform={`translate(${x} ${y}) rotate(${v ? 0 : 90})`}><rect x={-46} y={-11} width={92} height={22} rx={6} fill="#fffaf0" stroke={INK} strokeWidth={5} />{[-34, 34].map((d) => <circle key={d} cx={d} cy={0} r={3.4} fill={INK} />)}</g>; })}
        {/* pecahan */}
        <g><path d="M1086 286L1108 318L1092 344L1116 372L1180 376L1166 346L1186 318L1164 290Z" fill="#f7efdc" /><path d="M1084 292L1108 318L1092 344L1112 370M1186 292L1164 316L1182 346L1162 370" stroke={INK} strokeWidth={5} fill="none" strokeLinejoin="round" /><path d="M1070 300l-18 14M1072 352l-20 -8M1200 306l22 12M1198 352l16 -12" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          {[-62, -90, -118, -36, -146].map((a, i) => <path key={a} transform={`translate(1136 330) rotate(${a})`} d={`M${66 + 10 * wave(t, 6, i * 0.2)} 0H${104 + 16 * wave(t, 6, i * 0.2)}`} stroke={RED} strokeWidth={8} strokeLinecap="round" />)}</g>
        {/* kapsul terlepas dari pecahan */}
        {Array.from({length: 5}, (_, j) => { const u = (j / 5 + t + 0.07) % 1; if (u <= BU) return null; const q = (u - BU) / 0.2; if (q > 1) { return null; } const x = 1136 + 330 * q, y = 330 - 250 * q * 1.5 + 960 * q * q; return <g key={j} transform={`translate(${x} ${y}) rotate(${340 * q}) scale(${Math.min(1, (1 - q) * 9)})`}><Cap c="#f0b545" /></g>; })}
        {Array.from({length: 15}, (_, i) => { const u = (t * 5 + i / 5 + 0.35) % 1, k = i % 3; return <g key={i} transform={`translate(${1136 + (k * 90 + 60 + (i % 5) * 26) * u} ${330 - (200 + k * 70) * u * 1.5 + 860 * u * u}) rotate(${i * 60 + 420 * u}) scale(${Math.min(1, u * 6, (1 - u) * 6) * 0.8})`}><path d="M-22 -28H12L22 -18V28H-22Z" fill="#fffaf0" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" /><path d="M-11 -8H11M-11 6H11" stroke={k ? BL : RED} strokeWidth={4} /></g>; })}
        {/* bakul bawah pecahan */}
        <g transform="translate(1420 960)" fill="#fffaf0" stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M-104 -128L104 -128L84 0H-84Z" /><path d="M-96 -86H96M-90 -44H90M-52 -128L-44 0M0 -128V0M52 -128L44 0" strokeWidth={3} fill="none" /><rect x={-114} y={-142} width={228} height={20} rx={8} fill="#f0b545" /></g>
        {/* stesen penghantaran kiri */}
        <g transform="translate(170 960)" fill="#fffaf0" stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M-90 0V-128H90V0Z" /><path d="M-104 -128H104V-152H-104Z" fill={BL} /><circle cx={-44} cy={-84} r={23} /><path transform={`translate(-44 -84) rotate(${70 * wave(t, 2)})`} d="M0 5V-16" stroke={RED} strokeLinecap="round" /><path d="M6 -100H66M6 -80H48" strokeLinecap="round" /><rect x={-66} y={-44} width={132} height={26} rx={8} fill="#7fb79a" /></g>
        <g transform="translate(1740 960)" fill="#fffaf0" stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M-60 0V-96H60V0Z" /><path d="M-72 -96H72V-116H-72Z" fill="#7fb79a" /><path d="M-32 -64H32M-32 -40H12" strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
