import React from 'react';
import {H, useT, W, wave} from '../lib';

/** Art deco: pokok hash binari simetri. Denyut naik dari 8 daun, bergabung setiap tahap, puncak bersinar. */
const LV = [1, 2, 4, 8], Y = [240, 450, 640, 810], X = (l: number, i: number) => 960 + (i - (LV[l] - 1) / 2) * (1480 / LV[l]), GD = '#d9b25a', LT = '#fbe7a8', BK = '#0c0d10', EM = '#0f6a55';
export const Y469MerkleTree: React.FC = () => {
  const t = (useT() + 0.7) % 1, act = (l: number) => { const c = 0.12 + (3 - l) * 0.22, d = t - c; return d > -0.05 && d < 0.26 ? Math.min(1, (d + 0.05) / 0.05) * (1 - Math.max(0, d - 0.06) / 0.2) : 0; }, top = act(0);
  const edge = (l: number, i: number) => { const x0 = X(l, i), y0 = Y[l], p = Math.floor(i / 2), x1 = X(l - 1, p), y1 = Y[l - 1], m = y0 - (y0 - y1) * 0.52; return {d: `M${x0} ${y0}V${m}H${x1}V${y1}`, L: Math.abs(y0 - y1) + Math.abs(x0 - x1)}; };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: BK}}>
      <defs>
        <radialGradient id="bg" cx="0.5" cy="0.22" r="0.9"><stop offset="0" stopColor="#1c4a40" /><stop offset="0.45" stopColor="#10241f" /><stop offset="1" stopColor="#08090b" /></radialGradient>
        <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3c4" /><stop offset="0.5" stopColor="#d9b25a" /><stop offset="1" stopColor="#8a6420" /></linearGradient>
        <radialGradient id="gl"><stop offset="0" stopColor="#fff3c0" stopOpacity="0.9" /><stop offset="1" stopColor="#e8b84a" stopOpacity="0" /></radialGradient><radialGradient id="em" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#9ff5d4" /><stop offset="0.4" stopColor="#1f9f7c" /><stop offset="1" stopColor="#063f31" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {/* sinar deco */}
      <g transform={`translate(960 ${Y[0]})`}>{Array.from({length: 49}, (_, i) => { const a = Math.PI * (i / 48), b = i % 4 === 0; return <path key={i} d={`M${-Math.cos(a) * 130} ${Math.sin(a) * 130 * 1}L${-Math.cos(a) * 1500} ${Math.sin(a) * 1500}`} stroke={GD} strokeWidth={b ? 4 : 1.6} opacity={(b ? 0.24 : 0.14) + 0.2 * top * (b ? 1 : 0.4)} />; })}</g>
      {/* bingkai */}
      {[36, 54].map((q, i) => <path key={q} d={`M${q + 90} ${q}H${W - q - 90}L${W - q} ${q + 90}V${H - q - 90}L${W - q - 90} ${H - q}H${q + 90}L${q} ${H - q - 90}V${q + 90}Z`} fill="none" stroke={GD} strokeWidth={i ? 2.5 : 7} />)}
      {[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([sx, sy], i) => <g key={i} transform={`translate(${sx > 0 ? 54 : W - 54} ${sy > 0 ? 54 : H - 54}) scale(${sx} ${sy})`}>{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M0 ${100 + k * 26}L${100 + k * 26} 0`} stroke={GD} strokeWidth={k === 2 ? 7 : 3} opacity={0.85 - k * 0.12} />)}</g>)}
      {/* bangunan sisi bertingkat */}
      {[-1, 1].map((s) => <g key={s} transform={`translate(960 0) scale(${s} 1)`} opacity={0.9}>{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={560 + k * 58} y={300 + k * 74 - (k === 1 ? 60 : 0)} width={44} height={250 - k * 40} fill="none" stroke={GD} strokeWidth={3} opacity={0.32} />)}</g>)}
      {/* sambungan */}
      {[1, 2, 3].flatMap((l) => Array.from({length: LV[l]}, (_, i) => { const e = edge(l, i), a = act(l), b = act(l - 1), c = 0.12 + (3 - l) * 0.22, u = Math.max(0, Math.min(1, (t - c - 0.04) / 0.18)); return <g key={`${l}-${i}`} fill="none"><path d={e.d} stroke="#6a5020" strokeWidth={13} /><path d={e.d} stroke={GD} strokeWidth={6} /><path d={e.d} stroke={BK} strokeWidth={1.6} />{u > 0 && u < 1 && <path d={e.d} stroke="#fff6cf" strokeWidth={10} strokeLinecap="round" strokeDasharray={`70 ${e.L + 80}`} strokeDashoffset={70 - u * (e.L + 70)} />}{(a > 0.02 || b > 0.02) && <path d={e.d} stroke={LT} strokeWidth={5} opacity={Math.max(a, b * 0.7) * 0.8} />}</g>; }))}
      {/* nod */}
      {[3, 2, 1].flatMap((l) => Array.from({length: LV[l]}, (_, i) => { const a = act(l), s = [0, 1.12, 0.94, 0.86][l] * (1 + 0.07 * a); return <g key={`${l}n${i}`} transform={`translate(${X(l, i)} ${Y[l]}) scale(${s})`}><circle r={130} fill="url(#gl)" opacity={a * 0.75} /><path d="M0 -62L54 -31V31L0 62L-54 31V-31Z" fill={BK} stroke="url(#gd)" strokeWidth={9} strokeLinejoin="round" /><path d="M0 -42L36 -21V21L0 42L-36 21V-21Z" fill={EM} stroke={GD} strokeWidth={3} />
        {l === 3 ? <g stroke={LT} strokeWidth={6} strokeLinecap="round">{[-16, 0, 16].map((y, k) => <path key={y} d={`M${-20} ${y}H${[(i * 5) % 22, (i * 7) % 19, (i * 3) % 23][k]}`} />)}</g> : <g transform={`rotate(${45 * a})`}><path d="M0 -24L24 0L0 24L-24 0Z" fill="url(#gd)" /><path d="M0 -10L10 0L0 10L-10 0Z" fill={BK} /></g>}</g>; }))}
      {/* tapak daun */}
      {Array.from({length: 8}, (_, i) => { const x = X(3, i); return <g key={i}><path d={`M${x} ${Y[3] + 54}V${Y[3] + 100}`} stroke={GD} strokeWidth={6} />{[0, 1, 2].map((k) => <rect key={k} x={x - 60 + k * 12} y={Y[3] + 100 + k * -13} width={120 - k * 24} height={10} fill={k === 1 ? EM : GD} />)}</g>; })}<rect x={150} y={926} width={1620} height={7} fill={GD} /><rect x={210} y={942} width={1500} height={3} fill={GD} />
      {Array.from({length: 41}, (_, i) => <path key={i} d={`M${200 + i * 38} 956L${219 + i * 38} 990L${238 + i * 38} 956`} stroke={GD} strokeWidth={3.5} fill="none" opacity={0.5 + 0.4 * wave(t, 2, -Math.abs(i - 20) * 0.05)} />)}
      {/* puncak */}
      <g transform={`translate(960 ${Y[0]})`}><circle r={330} fill="url(#gl)" opacity={0.18 + 0.75 * top} />{Array.from({length: 24}, (_, i) => <path key={i} d={`M-6 -122L0 ${-152 - (i % 2 ? 16 : 44) * (1 + 0.5 * top)}L6 -122Z`} fill={i % 2 ? LT : GD} transform={`rotate(${i * 15 + 15 * t})`} />)}<path d="M0 -112L79 -79L112 0L79 79L0 112L-79 79L-112 0L-79 -79Z" fill={BK} stroke="url(#gd)" strokeWidth={13} /><path d="M0 -84L59 -59L84 0L59 59L0 84L-59 59L-84 0L-59 -59Z" fill="none" stroke={GD} strokeWidth={3} /><path d="M0 -62L54 -16L33 50H-33L-54 -16Z" fill="url(#em)" stroke={LT} strokeWidth={4} strokeLinejoin="round" /><path d="M0 -62L-20 -14H20ZM-20 -14L0 50L20 -14M-54 -16L-20 -14M54 -16L20 -14" stroke={LT} strokeWidth={2.4} fill="none" opacity={0.75} /></g>
    </svg>
  );
};
