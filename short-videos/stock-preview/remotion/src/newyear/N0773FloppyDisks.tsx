import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Garis tengah digit bulat, kotak 100×160. */
const DP: Record<number, string> = {2: 'M7 46C7 -16 93 -16 93 44C93 82 48 112 6 160H97', 0: 'M50 0C80 0 94 34 94 80S80 160 50 160S6 126 6 80S20 0 50 0Z', 8: 'M50 74C26 74 13 58 13 37S27 0 50 0S87 16 87 37S74 74 50 74C22 74 6 93 6 117S24 160 50 160S94 141 94 117S78 74 50 74Z'};
const YR = [2, 0, 2, 8];
const K = ['#e5533c', '#2f6f9e', '#f0a02c', '#3c8f7c'];
/** Empat disket berlabel digit terapung lalu masuk ke pemacu, poster retro. */
export const N0773FloppyDisks: React.FC = () => {
  const t = useT();
  const T = md(t + 0.24);
  const D = ({d, c}: any) => <g><path d="M-150 -160H118L150 -128V160H-150Z" fill={c} /><path d="M-150 -160H118L150 -128V160H-150Z" fill="none" stroke="#2a2118" strokeWidth={9} strokeLinejoin="round" /><rect x={-78} y={-156} width={150} height={76} fill="#e9e4d4" stroke="#2a2118" strokeWidth={7} /><rect x={16} y={-144} width={34} height={52} fill="#2a2118" /><rect x={-116} y={-56} width={232} height={212} rx={10} fill="#fff6df" stroke="#2a2118" strokeWidth={7} /><rect x={-113} y={-53} width={226} height={22} fill={c} opacity={0.5} /><path d={DP[d]} transform="translate(-55 -16) scale(1.1 0.95)" fill="none" stroke="#2a2118" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#f2e3c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><clipPath id="s"><rect x={0} y={-400} width={W} height={1168} /></clipPath></defs><rect width={W} height={H} fill="#f2e3c4" />{Array.from({length: 24}, (_, i) => <path key={i} d={`M960 830L${960 + Math.cos((i + t * 2) * TAU / 24) * 2200} ${830 + Math.sin((i + t * 2) * TAU / 24) * 2200}L${960 + Math.cos((i + 0.5 + t * 2) * TAU / 24) * 2200} ${830 + Math.sin((i + 0.5 + t * 2) * TAU / 24) * 2200}Z`} fill="#ecd3a2" />)}
<rect y={960} width={W} height={120} fill="#2f6f9e" /><rect y={960} width={W} height={12} fill="#2a2118" />
<g clipPath="url(#s)">{YR.map((d, n) => { const q = md(T - n * 0.06), y = q < 0.55 ? 0 : q < 0.72 ? ss(0.55, 0.72, q) * 620 : q < 0.76 ? 620 : 620, up = q > 0.78 ? 1 - ss(0.78, 0.97, q) : 1, Y = q > 0.78 ? up * 620 : y, b = wave(t, 3, n * 0.25) * 12 * (1 - cl(Y / 100)); return <g key={n} transform={`translate(${354 + n * 404} ${400 + b + Y}) rotate(${wave(t, 2, n * 0.3) * 2.5 * (1 - cl(Y / 100))})`}><D d={d} c={K[n]} /></g>; })}</g>
<path d="M90 768H1830V972H90Z" fill="#e9dcc0" stroke="#2a2118" strokeWidth={11} strokeLinejoin="round" /><path d="M96 920H1824V966H96Z" fill="#cdbb94" />{YR.map((_, n) => { const q = md(T - n * 0.06), on = q > 0.68 && q < 0.84; return <g key={n} transform={`translate(${354 + n * 404} 0)`}><rect x={-172} y={754} width={344} height={34} rx={10} fill="#2a2118" /><rect x={-60} y={806} width={120} height={18} rx={9} fill="#2a2118" opacity={0.25} /><circle cx={-130} cy={868} r={15} fill={on && Math.floor(md(t * 60) * 2) ? '#ff4a2c' : '#7a3a28'} stroke="#2a2118" strokeWidth={6} /><rect x={84} y={850} width={76} height={36} rx={7} fill={K[n]} stroke="#2a2118" strokeWidth={6} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-70 ${848 + i * 14}H50`} stroke="#2a2118" strokeWidth={5} />)}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
