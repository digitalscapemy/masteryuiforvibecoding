import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Corak vektor bersambung: ikon jentera dan alat ladang dalam susunan bata, mengalir pepenjuru satu petak penuh; setiap ikon berayun atau berputar bergilir. */
const N = '#17294d', M = '#f2b431', C = '#fdf3da', R = '#e4573d', T = '#2f8f8a';
const TX = 240, TY = 216;
const Icon: React.FC<{k: number; a: number}> = ({k, a}) => {
  const s = Math.sin(TAU * a);
  switch (k) {
    case 0: return <g><path d="M-62 14V-34H-14L-4 -74H46V-10H66V24H-62Z" fill={R} /><path d="M4 -64H36V-20H-6Z" fill={C} /><path d="M-46 -34V-62" stroke={N} strokeWidth={9} strokeLinecap="round" />{[[34, 26, 38], [-42, 40, 24]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${-a * 360})`}><circle r={r} fill={N} /><circle r={r * 0.55} fill={M} /><path d={`M0 ${-r * 0.4}V${r * 0.4}M${-r * 0.4} 0H${r * 0.4}`} stroke={N} strokeWidth={5} /></g>)}<circle cx={-52 - (a * 10) % 1 * 0} cy={-78 - ((a * 3) % 1) * 16} r={9} fill={C} opacity={1 - ((a * 3) % 1)} /></g>;
    case 1: return <g transform={`rotate(${-38 + s * 10})`}><path d="M-7 -74H7V20H-7Z" fill={C} /><path d="M-24 -84H24V-70H-24Z" fill={C} /><path d="M-32 14H32V48C32 70 14 82 0 90C-14 82 -32 70 -32 48Z" fill={T} /><path d="M0 24V74" stroke={N} strokeWidth={5} strokeLinecap="round" /></g>;
    case 2: return <g transform={`rotate(${s * 8} 0 60)`}><path d="M-60 60V-10L0 -66L60 -10V60Z" fill={R} /><path d="M-74 0L0 -72L74 0" stroke={C} strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" /><rect x={-24} y={4} width={48} height={56} fill={C} /><path d="M-24 4L24 60M24 4L-24 60" stroke={R} strokeWidth={6} /></g>;
    case 3: return <g transform={`rotate(${32 + s * 12})`}><path d="M-7 -20H7V88H-7Z" fill={M} /><path d="M-40 -20H40V-8H-40Z" fill={C} />{[-36, -12, 12, 36].map((x) => <path key={x} d={`M${x - 5} -20V-72L${x} -84L${x + 5} -72V-20Z`} fill={C} />)}</g>;
    case 4: return <g transform={`rotate(${s * 14 - 8} -20 0)`}><path d="M-42 -20H28L36 56H-50Z" fill={T} /><path d="M32 30L76 -20" stroke={T} strokeWidth={15} strokeLinecap="round" /><path d="M66 -40L94 -16" stroke={C} strokeWidth={13} strokeLinecap="round" /><path d="M-40 -14C-84 -20 -84 40 -46 40" stroke={C} strokeWidth={10} fill="none" /><path d="M-28 -20C-20 -52 12 -52 18 -20" stroke={C} strokeWidth={10} fill="none" /><path d="M-46 14H32" stroke={N} strokeWidth={5} opacity={0.5} /></g>;
    case 5: return <g transform={`rotate(${a * 90})`}><path d={Array.from({length: 12}, (_, i) => { const p = (q: number, r: number) => `${Math.sin(((i + q) / 12) * TAU) * r} ${-Math.cos(((i + q) / 12) * TAU) * r}`; return `${i ? 'L' : 'M'}${p(-0.3, 52)}L${p(-0.2, 70)}L${p(0.2, 70)}L${p(0.3, 52)}`; }).join('') + 'Z'} fill={M} /><circle r={24} fill={N} /></g>;
    case 6: return <g transform={`translate(0 ${s * 6})`}><path d="M-70 -34H48L34 34H-50Z" fill={M} /><path d="M-60 -34C-40 -66 14 -66 36 -34Z" fill={C} /><path d="M48 -34L86 -46M-24 34L-40 66M20 34L60 66" stroke={C} strokeWidth={10} strokeLinecap="round" /><circle cx={-46} cy={54} r={21} fill={N} stroke={C} strokeWidth={8} /></g>;
    default: return <g transform={`rotate(${s * 9} 0 74)`}><path d="M0 78C2 30 -2 0 0 -30" stroke={C} strokeWidth={8} fill="none" strokeLinecap="round" />{[-1, 1].map((q) => [0, 1, 2, 3].map((i) => <path key={`${q}${i}`} transform={`translate(0 ${20 - i * 24}) scale(${q} 1) rotate(-34)`} d="M2 0C12 -18 34 -20 46 -8C34 8 14 10 2 0Z" fill={M} />))}<path d="M0 -44C-14 -58 -12 -78 0 -92C12 -78 14 -58 0 -44Z" fill={M} /></g>;
  }
};

export const F282ToolPattern: React.FC = () => {
  const t = useT();
  // satu period = 4 lajur × 2 baris (ikon berulang setiap 4 lajur, corak baris setiap 2)
  const ox = -t * TX * 4, oy = -t * TY * 2;
  const cells: React.ReactNode[] = [];
  for (let r = -1; r < 9; r++) for (let c = -2; c < 14; c++) {
    const x = c * TX + (((r % 2) + 2) % 2) * (TX / 2) + ox, y = r * TY + oy; if (x < -190 || x > W + 190 || y < -190 || y > H + 190) continue;
    const k = (((c % 4) + 4) % 4) + (((r % 2) + 2) % 2) * 4, ph = (((c % 4) + 4) % 4) / 4 + (((r % 2) + 2) % 2) / 8;
    cells.push(<g key={`${r}_${c}`} transform={`translate(${x} ${y}) rotate(-6) scale(${1.02 + 0.05 * wave(t, 3, ph)})`}><Icon k={k} a={2 * t + ph} /></g>);
    cells.push(<g key={`d${r}_${c}`} transform={`translate(${x + TX / 2} ${y - 4})`}><path d="M0 -13L4 -4L13 0L4 4L0 13L-4 4L-13 0L-4 -4Z" fill={k % 2 ? T : R} transform={`rotate(${t * 180}) scale(${1.1 + 0.4 * wave(t, 2, ph)})`} /></g>);
  }
  return <AbsoluteFill style={{background: N}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}><rect width={W} height={H} fill={N} />{Array.from({length: 14}, (_, i) => <path key={i} d={`M${-600 + i * 240} 1100L${200 + i * 240} -20`} stroke="#1f3563" strokeWidth={70} />)}{cells}</svg></AbsoluteFill>;
};
