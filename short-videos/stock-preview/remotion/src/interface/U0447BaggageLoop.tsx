// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');

/** karusel bagasi dengan skrin anak panah | bagasi beredar, anak panah mengalir | lapangan terbang | tiga suku | riso | merah jambu, hijau | atas */
export const U0447BaggageLoop: React.FC = () => {
  const t = useT();
  const X = 960, Y = 690, RX = 640, RY = 190;
  const pos = (u) => [X + RX * Math.sign(Math.cos(TAU * u)) * Math.pow(Math.abs(Math.cos(TAU * u)), 0.7), Y + RY * Math.sin(TAU * u)];
  const P1 = '#f2557b', G1 = '#1f8a5f';
  const bag = (i) => { const u = fr(i / 9 + t), [x, y] = pos(u), s = 0.72 + 0.34 * (y - Y + RY) / (2 * RY), k = i % 3; return {y, e: <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={6} rx={84} ry={16} fill={G1} opacity={0.35} />{k === 0 ? <><rect x={-30} y={-166} width={60} height={30} rx={10} fill="none" stroke={G1} strokeWidth={10} /><rect x={-66} y={-140} width={132} height={142} rx={16} fill={P1} />{[-36, 0, 36].map((d) => <path key={d} d={`M${d} -128V-10`} stroke={G1} strokeWidth={6} opacity={0.6} />)}</> : k === 1 ? <><path d="M-26 -96Q0 -136 26 -96" fill="none" stroke={P1} strokeWidth={11} /><rect x={-88} y={-98} width={176} height={100} rx={20} fill={G1} /><path d="M-50 -98V2M50 -98V2" stroke="#f6efe0" strokeWidth={9} /></> : <><path d="M-54 -60Q-60 -150 0 -156Q60 -150 54 -60V2H-54Z" fill={P1} /><path d="M-54 -60Q-60 -150 0 -156Q60 -150 54 -60V2H-54Z" fill={`url(#dt)`} /><rect x={-36} y={-66} width={72} height={52} rx={12} fill={G1} opacity={0.9} /></>}</g>}; };
  return (
    <AbsoluteFill style={{background: '#f6efe0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="dt" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="5.5" cy="5.5" r="2.7" fill={G1} /></pattern><pattern id="dp" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="6.5" cy="6.5" r="2.4" fill={P1} /></pattern><pattern id="gr" width="60" height="60" patternUnits="userSpaceOnUse">{A(20, (i) => <circle key={i} cx={(i * 37) % 60} cy={(i * 23) % 60} r="1.3" fill="#fff" opacity=".4" />)}</pattern></defs>
        <rect width={W} height={H} fill="#f6efe0" /><path d="M0 0H1920V90H0Z" fill="url(#dp)" opacity={0.7} /><rect y={900} width={W} height={180} fill="url(#dp)" opacity={0.35} />{[250, 1670].map((x) => <rect key={x} x={x - 40} y={0} width={80} height={900} fill={G1} opacity={0.18} />)}
        <path d="M700 0V250M1220 0V250" stroke={G1} strokeWidth={14} /><rect x={560} y={230} width={800} height={150} rx={18} fill={G1} /><rect x={566} y={238} width={800} height={150} rx={18} fill="url(#dp)" opacity={0.35} /><clipPath id="sg"><rect x={580} y={250} width={760} height={110} /></clipPath><g clipPath="url(#sg)">{A(9, (i) => <path key={i} d="M-40 -34L0 0L-40 34H-10L30 0L-10 -34Z" fill={i % 3 === 0 ? P1 : '#f6efe0'} transform={`translate(${560 + fr(i / 9 + t * 1) * 860} 305)`} />)}</g>
        <path d={pts(A(80, (i) => { const [x, y] = pos(i / 80); return [X + (x - X) * 1.17, Y + (y - Y) * 1.38 + 46]; }))} fill={G1} /><path d={pts(A(80, (i) => { const [x, y] = pos(i / 80); return [X + (x - X) * 1.17, Y + (y - Y) * 1.38]; }))} fill="#f6efe0" stroke={G1} strokeWidth={8} /><path d={pts(A(80, (i) => { const [x, y] = pos(i / 80); return [X + (x - X) * 1.11, Y + (y - Y) * 1.24]; }))} fill={G1} opacity={0.85} />
        {A(54, (i) => { const u = i / 54 + t, [x, y] = pos(u); return <path key={i} d={pts([[X + (x - X) * 0.84, Y + (y - Y) * 0.7], [X + (x - X) * 1.1, Y + (y - Y) * 1.22]], false)} stroke="#f6efe0" strokeWidth={4} opacity={0.5} />; })}
        <path d={pts(A(80, (i) => { const [x, y] = pos(i / 80); return [X + (x - X) * 0.84, Y + (y - Y) * 0.7]; }))} fill={P1} /><path d={pts(A(80, (i) => { const [x, y] = pos(i / 80); return [X + (x - X) * 0.84, Y + (y - Y) * 0.7 - 30]; }))} fill="#f6efe0" stroke={P1} strokeWidth={8} /><path d={pts(A(80, (i) => { const [x, y] = pos(i / 80); return [X + (x - X) * 0.84, Y + (y - Y) * 0.7 - 30]; }))} fill="url(#dp)" opacity={0.4} />
        {A(9, bag).sort((a, b) => a.y - b.y).map((b) => b.e)}<rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
