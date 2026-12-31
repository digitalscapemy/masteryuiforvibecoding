import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Exploded view: empat lapisan penapis condong, zarah besar/sederhana/halus terhenti di lapisan berlainan. */
const r = mulberry32(310);
const ux = [0.62, -0.36], uy = [0, 1]; // satah lapisan condong
const pl = (x: number, y: number) => `${(x * ux[0]).toFixed(1)} ${(x * ux[1] + y * uy[1]).toFixed(1)}`;
const L = [{c: '#4c5fd7', d: '#2b3aa0', n: 'spun'}, {c: '#e9edff', d: '#b3bdf0', n: 'melt'}, {c: '#8fa2ff', d: '#5a6de0', n: 'char'}, {c: '#ffffff', d: '#cdd6f7', n: 'soft'}];
const S = 300;
const FIBR = L.map((_, k) => Array.from({length: k === 1 ? 80 : 34}, () => { const a = r() * Math.PI, x = (r() - 0.5) * 1.8 * S, y = (r() - 0.5) * 1.8 * S, l = 50 + r() * 150, x2 = Math.max(-S + 10, Math.min(S - 10, x + Math.cos(a) * l)), y2 = Math.max(-S + 10, Math.min(S - 10, y + Math.sin(a) * l)); return `M${pl(x, y)}Q${pl((x + x2) / 2 + (r() - 0.5) * 60, (y + y2) / 2 + (r() - 0.5) * 60)} ${pl(x2, y2)}`; }).join(''));
const PART = Array.from({length: 48}, (_, i) => { const stop = i % 5 === 0 ? 4 : i % 4; return {stop, x: (r() - 0.5) * 460, y: (r() - 0.5) * 460, p: r(), s: stop === 4 ? 5 : [26, 13, 9, 6][stop] * (0.85 + r() * 0.35), k: 1}; });
const STUCK = L.map((_, k) => Array.from({length: [9, 14, 14, 5][k]}, () => ({x: (r() - 0.5) * 500, y: (r() - 0.5) * 500, s: [22, 11, 8, 5][k] * (0.8 + r() * 0.4), p: r()})));
const COL = ['#ff6d5a', '#ffab3d', '#f05fa3', '#46c79a', '#7fdcff'];

export const D310MaskLayers: React.FC = () => {
  const t = useT(), gap = 262 + 34 * wave(t, 1), cy = (k: number) => 650 - k * 34, cx = (k: number) => 1100 + (k - 1.5) * gap;
  const posAt = (x: number) => { const k = (x - 1100) / gap + 1.5; return 650 - k * 34; };
  const drawP = (p: typeof PART[0], i: number, seg: number) => { // seg: ruang sebelum lapisan seg
    const q = (t * p.k + p.p) % 1, x0 = 330, xs = p.stop === 4 ? 2010 : cx(p.stop) - 8, x = x0 + (xs - x0) * Math.min(1, q / (p.stop === 4 ? 1 : 0.8));
    let s = 0; while (s < 4 && x > cx(s) - 8 + p.x * 0) s++;
    if (Math.min(s, 4) !== seg) return null;
    const o = Math.min(1, q * 7) * Math.min(1, (1 - q) * 6);
    return <g key={i} transform={`translate(${x + p.x * ux[0]} ${posAt(x) + p.x * ux[1] + p.y})`} opacity={o}><circle r={p.s} fill={COL[p.stop]} /><circle cx={-p.s * 0.3} cy={-p.s * 0.3} r={p.s * 0.3} fill="#fff" opacity={0.7} />{p.stop < 2 && [0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180 + q * 5) * p.s * 1.2} cy={Math.sin((a * Math.PI) / 180 + q * 5) * p.s * 1.2} r={p.s * 0.2} fill={COL[p.stop]} />)}</g>;
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6f7ff" /><stop offset="0.6" stopColor="#d5dbfb" /><stop offset="1" stopColor="#a3aef0" /></linearGradient>
        {L.map((l, k) => <linearGradient key={k} id={`l${k}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={l.c} stopOpacity={0.96} /><stop offset="1" stopColor={l.d} stopOpacity={0.94} /></linearGradient>)}
        <radialGradient id="s"><stop offset="0" stopColor="#2b3aa0" stopOpacity="0.35" /><stop offset="1" stopColor="#2b3aa0" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />
      <path d={`M0 860L${W} 700V${H}H0Z`} fill="#fff" opacity={0.28} />
      <ellipse cx={1100} cy={1010} rx={720} ry={60} fill="url(#s)" />
      {/* paksi susunan */}
      {[[-S, -S], [S, -S], [S, S], [-S, S]].map(([x, y], i) => <path key={i} d={`M${cx(-0.6) + x * ux[0]} ${cy(-0.6) + x * ux[1] + y}L${cx(3.6) + x * ux[0]} ${cy(3.6) + x * ux[1] + y}`} stroke="#5a6de0" strokeWidth={3} strokeDasharray="4 16" strokeLinecap="round" strokeDashoffset={-t * 40} />)}
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k}>
          {PART.map((p, i) => drawP(p, i, k))}
          {k < 4 && <g transform={`translate(${cx(k)} ${cy(k)})`}>
            <path d={`M${pl(-S, -S)}L${pl(S, -S)}L${pl(S, S)}L${pl(-S, S)}Z`} fill="#2b3aa0" opacity={0.2} transform="translate(26 22)" />
            <path d={`M${pl(S, -S)}l14 6V${S * 1 + -S * 0 + 192 - 0}`} fill="none" />
            <path d={`M${pl(-S, -S)}L${pl(S, -S)}L${pl(S, S)}L${pl(-S, S)}Z`} fill={L[k].d} stroke={L[k].d} strokeWidth={26} strokeLinejoin="round" transform="translate(10 6)" />
            <path d={`M${pl(-S, -S)}L${pl(S, -S)}L${pl(S, S)}L${pl(-S, S)}Z`} fill={`url(#l${k})`} stroke={L[k].c} strokeWidth={24} strokeLinejoin="round" />
            <path d={FIBR[k]} stroke={k % 2 ? '#8493e6' : '#dfe5ff'} strokeWidth={k === 1 ? 2.2 : 4} opacity={k === 1 ? 0.7 : 0.45} fill="none" strokeLinecap="round" />
            {k === 2 && Array.from({length: 49}, (_, i) => <circle key={i} cx={((i % 7) - 3) * 84 * ux[0]} cy={((i % 7) - 3) * 84 * ux[1] + (Math.floor(i / 7) - 3) * 84} r={9 + 5 * wave(t, 2, ((i % 7) + Math.floor(i / 7)) / 10)} fill="#fff" opacity={0.75} />)}
            <path d={`M${pl(-S, -S)}L${pl(S, -S)}L${pl(S, S)}L${pl(-S, S)}Z`} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={4} strokeDasharray="14 12" />
            {STUCK[k].map((p, i) => <circle key={i} cx={p.x * ux[0]} cy={p.x * ux[1] + p.y} r={p.s * (0.75 + 0.25 * wave(t, 1, p.p))} fill={COL[k]} stroke="#fff" strokeWidth={2} opacity={0.95} />)}
          </g>}
        </g>
      ))}
    </svg>
  );
};
