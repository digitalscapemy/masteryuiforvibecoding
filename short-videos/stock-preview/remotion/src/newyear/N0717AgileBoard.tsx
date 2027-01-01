import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const C = ['#ffb8a8', '#ffe39a', '#a9e0cf', '#b8ccf5', '#e3c2ef'];
const Cd = ({c, k, done}: any) => <g><rect x={-180} y={-74} width={360} height={148} rx={16} fill="#8a7460" opacity={0.25} transform="translate(8 12)" /><rect x={-180} y={-74} width={360} height={148} rx={16} fill={c} /><rect x={-154} y={-48} width={150 + ((k % 5) % 3) * 40} height={17} rx={8} fill="#4a4038" opacity={0.75} /><rect x={-154} y={-16} width={260} height={11} rx={5} fill="#4a4038" opacity={0.3} /><rect x={-154} y={6} width={200 - ((k % 5) % 2) * 50} height={11} rx={5} fill="#4a4038" opacity={0.3} /><circle cx={-138} cy={44} r={15} fill="#fff" /><circle cx={-106} cy={44} r={15} fill="#4a4038" opacity={0.5} /><rect x={92} y={30} width={60} height={24} rx={12} fill="#fff" opacity={0.7} />{done > 0 && <g transform={`translate(144 -40) scale(${done})`}><circle r={24} fill="#2f9c78" /><path d="M-10 0L-3 9L12 -9" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}</g>;
const COLX = [430, 960, 1490];
/** Kad tugasan bergerak merentas lajur papan kerja. */
export const N0717AgileBoard: React.FC = () => {
  const t = useT();
  const q = md(t) * 5, s = Math.floor(q), v = q - s, mv = ss(0.3, 0.72, v);
  const cards = Array.from({length: 10}, (_, i) => { const pos = md(i - s, 10), to = pos - 1; return {i, pos, to}; });
  const slot = (p: number): number[] => (p < 0 ? [COLX[2], 1260] : p < 3 ? [COLX[2], 400 + (2 - p) * 180] : p < 6 ? [COLX[1], 400 + (p - 3) * 180] : p < 9 ? [COLX[0], 400 + (p - 6) * 180] : [COLX[0], 1260]);
  return (
    <AbsoluteFill style={{background: '#f0e6da'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#f0e6da" />{Array.from({length: 60}, (_, i) => <path key={i} d={`M${(i * 331) % 1900} ${(i * 173) % 1080}l${14 + (i % 4) * 6} ${(i % 3) * 4 - 4}`} stroke="#dccbb6" strokeWidth={4} strokeLinecap="round" />)}
<clipPath id="c"><rect x={0} y={250} width={W} height={740} /></clipPath>{COLX.map((x, i) => <g key={x}><rect x={x - 228} y={96} width={456} height={900} rx={34} fill="#8a7460" opacity={0.2} transform="translate(10 14)" /><rect x={x - 228} y={96} width={456} height={900} rx={34} fill={['#fff8ef', '#fffaf3', '#f4fbf4'][i]} /><rect x={x - 196} y={130} width={392} height={84} rx={22} fill={['#ef8466', '#eab23c', '#3fae88'][i]} /><rect x={x - 168} y={160} width={[150, 190, 110][i]} height={22} rx={11} fill="#fff" /><circle cx={x + 158} cy={171} r={24} fill="#fff" opacity={0.9} />{[0, 1, 2].slice(0, i + 1).map((k) => <circle key={k} cx={x + 158 + (k - i / 2) * 13} cy={171} r={5} fill={['#ef8466', '#eab23c', '#3fae88'][i]} />)}{[0, 1, 2].map((k) => <rect key={k} x={x - 184} y={322 + k * 180} width={368} height={156} rx={18} fill="none" stroke="#d9c8b2" strokeWidth={4} strokeDasharray="14 12" />)}</g>)}
<g clipPath="url(#c)">{cards.sort((a, b) => b.pos - a.pos).map(({i, pos, to}) => { const A = slot(pos), B = slot(to), cross = A[0] !== B[0], k = cl(mv * 1), x = A[0] + (B[0] - A[0]) * k, y = A[1] + (B[1] - A[1]) * k - (cross ? Math.sin(Math.PI * k) * 90 : 0), rt = cross ? Math.sin(Math.PI * k) * 7 : 0, d = pos < 3 && pos >= 0 ? 1 : pos === 3 ? ss(0.75, 0.95, v) : 0; return <g key={i} transform={`translate(${x} ${y}) rotate(${rt}) scale(${1 + (cross ? Math.sin(Math.PI * k) * 0.06 : 0)})`}><Cd c={C[i % 5]} k={i} done={d} /></g>; })}</g>
{COLX.map((x, i) => <g key={x} transform={`translate(${x} 92) rotate(${wave(t, 1, i * 0.3) * 3})`}><rect x={-60} y={-22} width={120} height={40} fill={['#ffd1c4', '#ffeab8', '#bfe8d8'][i]} opacity={0.9} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
