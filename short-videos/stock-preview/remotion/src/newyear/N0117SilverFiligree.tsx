import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT, wave} from '../lib';
import {Dig, Svg, word} from './kit0104';
/** Filigri perak: lingkaran halus mengisi 2028, manik dan dawai berpintal atas baldu biru. */
const G = word({y: 260, h: 480, font: 'round', gap: 38}), OFF = (g: (typeof G)[0], k: number) => g.pts(9).map((p) => ({x: p.x - Math.sin(p.a) * k, y: p.y + Math.cos(p.a) * k, a: p.a, u: p.u}));
const spiral = (n: number, r: number) => Array.from({length: n}, (_, i) => { const a = i * 0.36, q = r * (1 - i / n); return `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join(''), SP = spiral(38, 19), SS = spiral(26, 10.5);
const D = (P: {x: number; y: number}[]) => P.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('');
export const N0117SilverFiligree: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 40% 35%,#1e3c86,#0b1a48 60%,#050c26)'}}>
      <Svg>
        {Array.from({length: 54}, (_, i) => <path key={i} d={`M${(i % 9) * 240 + (Math.floor(i / 9) % 2) * 120 - 40} ${Math.floor(i / 9) * 200 + 40}m-44 0q22 -44 44 0q22 44 44 0m-44 -44q44 22 0 44q-44 22 0 44`} stroke="#3c5bb0" strokeWidth={3} fill="none" opacity={0.26} />)}
        {G.map((g) => { const C = g.pts(40), E = [OFF(g, -42), OFF(g, 42)]; return <g key={g.i}>
          <Dig g={[g]} w={104} c="#020616" dx={10} dy={16} opacity={0.5} /><Dig g={[g]} w={88} c="#142b6b" opacity={0.85} />
          {E.map((P, i) => <g key={i} fill="none" strokeLinejoin="round"><path d={D(P)} stroke="#4f5b70" strokeWidth={10} /><path d={D(P)} stroke="#c9d3e0" strokeWidth={7} /><path d={D(P)} stroke="#ffffff" strokeWidth={6} strokeDasharray="5 7" strokeDashoffset={-t * 24} /></g>)}
          {C.slice(0, g.ch === '2' ? undefined : -1).map((p, i) => { const s = i % 2 ? 1 : -1, x = p.x - Math.sin(p.a) * 17 * s, y = p.y + Math.cos(p.a) * 17 * s, r = (p.a * 180) / Math.PI, x2 = p.x + Math.sin(p.a) * 25 * s, y2 = p.y - Math.cos(p.a) * 25 * s; return <g key={i} fill="none" strokeLinecap="round"><g transform={`translate(${x} ${y}) rotate(${r + s * 30 + s * t * 360})`}><path d={SP} stroke="#56627a" strokeWidth={5} transform="translate(1.5 2)" /><path d={SP} stroke="#e6edf6" strokeWidth={3.4} /></g><g transform={`translate(${x2} ${y2}) rotate(${r - s * t * 360})`}><path d={SS} stroke="#56627a" strokeWidth={4} transform="translate(1 1.6)" /><path d={SS} stroke="#d5deea" strokeWidth={2.8} /></g></g>; })}
          {OFF(g, 0).filter((_, i) => i % 9 === 4).map((p, i) => <g key={i}><circle cx={p.x + 1.5} cy={p.y + 2.5} r={6.4} fill="#020616" opacity={0.6} /><circle cx={p.x} cy={p.y} r={5.6} fill="#dfe7f1" /><circle cx={p.x - 1.6} cy={p.y - 1.8} r={2} fill="#fff" /></g>)}
        </g>; })}
        {Array.from({length: 26}, (_, i) => { const P = G[i % 4].pts(9), p = P[(i * 37) % P.length], k = Math.max(0, wave(t, 2, i * 0.23)) ** 5; return <path key={i} d="M0 -26L3 -3L26 0L3 3L0 26L-3 3L-26 0L-3 -3Z" fill="#fff" transform={`translate(${p.x - 30} ${p.y - 30}) scale(${k})`} />; })}
      </Svg>
    </AbsoluteFill>
  );
};
