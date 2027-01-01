import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** 2028 dibina bulatan dan segi empat: bentuk berputar suku pusingan. */
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const C = ['#d8342b', '#1f4fa3', '#f2b61c', '#1c1b1f'];

export const N0903BauhausBlocks: React.FC = () => {
  const t = useT();
const q = (i: number) => { const k = md(t * 2 - i * 0.07), n = Math.floor(t * 2 - i * 0.07); return 180 * (n + ss(0.1, 0.55, k)); };
  return (
    <AbsoluteFill style={{background: '#efe7d8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#efe7d8" />
{rep(40, (i) => { const x = (i % 10) * 192, y = Math.floor(i / 10) < 2 ? Math.floor(i / 10) * 96 : 888 + (Math.floor(i / 10) - 2) * 96; return <g key={i} transform={`translate(${x + 96} ${y + 48})`}>{i % 3 === 0 ? <rect x={-96} y={-48} width={192} height={96} fill={C[i % 4]} opacity={0.14} /> : i % 3 === 1 ? <circle r={30 + 8 * wave(t, 1, i * 0.1)} fill={C[(i + 1) % 4]} opacity={0.2} /> : <path d="M-48 48L48 48L48 -48Z" fill={C[(i + 2) % 4]} opacity={0.16} transform={`rotate(${q(i * 0.5)})`} />}</g>; })}
{[0, 2].map((j) => <g key={j} transform={`translate(${170 + j * 405} 290)`}><path d="M0 125A165 165 0 0 1 330 125V165H0Z" fill={j ? C[1] : C[0]} transform={`translate(0 0)`} /><g transform={`translate(165 165) rotate(${q(j)})`}><circle r={62} fill="#efe7d8" /><path d="M-62 0A62 62 0 0 1 62 0Z" fill={C[2]} /></g><path d="M0 165H103V227H0Z" fill="#efe7d8" /><path d="M330 165L0 410H150L330 276Z" fill={C[3]} /><path d="M0 410H330V500H0Z" fill={j ? C[2] : C[1]} /></g>)}
<g transform="translate(740 540)"><ellipse rx={165} ry={250} fill={C[2]} /><path d="M0 -250A165 250 0 0 1 0 250Z" fill={C[0]} /><g transform={`rotate(${q(1)})`}><circle r={84} fill="#efe7d8" /><path d="M0 -84A84 84 0 0 1 0 84Z" fill={C[3]} /></g></g>
<g transform="translate(1550 540)"><circle cy={-132} r={118} fill={C[1]} /><circle cy={100} r={150} fill={C[0]} /><path d="M0 -50A150 150 0 0 1 0 250Z" fill={C[3]} /><g transform={`translate(0 -132) rotate(${q(3)})`}><circle r={54} fill="#efe7d8" /><path d="M-54 0A54 54 0 0 0 54 0Z" fill={C[2]} /></g><g transform={`translate(0 100) rotate(${-q(4)})`}><circle r={72} fill="#efe7d8" /><path d="M0 -72A72 72 0 0 1 0 72Z" fill={C[2]} /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
