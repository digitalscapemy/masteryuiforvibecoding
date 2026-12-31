import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Ramp aksesibiliti berpilin dari atas: kerusi roda kecil meluncur turun, bayang silinder bergerak. Ruang teks kanan. */
const CX = 690, CY = 540, TURN = 2.5, R0 = 120, R1 = 500, WD = 62, N = 220;
const rad = (u: number) => R0 + (R1 - R0) * u, ang = (u: number) => u * TAU * TURN - Math.PI / 2;
const at = (u: number, o = 0): [number, number] => [CX + Math.cos(ang(u)) * (rad(u) + o), CY + Math.sin(ang(u)) * (rad(u) + o)];
const strip = (a: number, b: number, o0: number, o1: number, n: number) => { const p: string[] = []; for (let i = 0; i <= n; i++) p.push(at(a + ((b - a) * i) / n, o1).map((v) => v.toFixed(1)).join(' ')); for (let i = n; i >= 0; i--) p.push(at(a + ((b - a) * i) / n, o0).map((v) => v.toFixed(1)).join(' ')); return 'M' + p.join('L') + 'Z'; };
const SEG = Array.from({length: N}, (_, i) => { const u = i / N, k = Math.cos(ang(u) + 2.3), v = Math.round(238 + k * 14 - (1 - u) * 0); return {d: strip(u, (i + 1.3) / N, -WD / 2, WD / 2, 2), c: `rgb(${v},${v - 2},${v - 8})`}; });
const TREAD = Array.from({length: 74}, (_, i) => { const u = (i + 0.5) / 74; return `M${at(u, -WD / 2 + 8).join(' ')}L${at(u, WD / 2 - 8).join(' ')}`; }).join('');
const BODY = strip(0, 1, -WD / 2 - 7, WD / 2 + 7, 260), OUT = strip(0, 1, WD / 2, WD / 2 + 8, 260), INN = strip(0, 1, -WD / 2 - 8, -WD / 2, 260);
const Chair: React.FC<{c: string; r: number}> = ({c, r}) => <g><rect x={-20} y={-17} width={42} height={34} rx={9} fill={c} /><rect x={-24} y={-17} width={12} height={34} rx={5} fill="#24324f" /><rect x={-13} y={-25} width={34} height={8} rx={4} fill="#24324f" /><rect x={-13} y={17} width={34} height={8} rx={4} fill="#24324f" />{[-1, 1].map((s) => <g key={s}>{[0, 1, 2].map((i) => { const q = (((i / 3 + r) % 1) + 1) % 1; return <rect key={i} x={-11 + q * 28} y={s * 21 - 3} width={3} height={6} fill="#8ea0c4" />; })}</g>)}<rect x={20} y={-12} width={12} height={9} rx={3} fill="#8ea0c4" /><rect x={20} y={3} width={12} height={9} rx={3} fill="#8ea0c4" /></g>;
const Plant: React.FC<{x: number; y: number; s: number; t: number; ph: number}> = ({x, y, s, t, ph}) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx={18} cy={22} r={66} fill="#a65a4c" opacity={0.35} /><circle r={52} fill="#fff" /><circle r={42} fill="#6b4a3c" />{Array.from({length: 9}, (_, i) => <path key={i} transform={`rotate(${i * 40 + wave(t, 1, ph) * 6}) scale(${1 + 0.05 * wave(t, 2, i / 9)})`} d="M0 0C-26 -30 -24 -78 0 -98C24 -78 26 -30 0 0Z" fill={i % 3 ? '#2f9a83' : '#53bfa2'} />)}<circle r={9} fill="#ffd166" /></g>;
export const D411SpiralRamp: React.FC = () => {
  const t = useT(), sx = 26 + wave(t, 1) * 12, sy = 34 + wave(t, 1, 0.25) * 10, C = 7;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9c86" /><stop offset="1" stopColor="#f2745f" /></linearGradient><radialGradient id="pl"><stop offset="0" stopColor="#ffb7a4" /><stop offset="1" stopColor="#ef8069" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 170 - 60} 0V${H}M0 ${i * 170 - 60}H${W}`} stroke="#fff" strokeWidth={2} opacity={0.13} />)}
      <circle cx={CX + sx * 1.3} cy={CY + sy * 1.3} r={R1 + 66} fill="#b8483a" opacity={0.28} /><circle cx={CX} cy={CY} r={R1 + 52} fill="#ffc3b2" /><circle cx={CX} cy={CY} r={R1 + 44} fill="url(#pl)" />
      <path d={BODY} fill="#a13c30" opacity={0.3} transform={`translate(${sx} ${sy})`} /><path d={BODY} fill="#a13c30" opacity={0.3} transform={`translate(${sx * 0.5} ${sy * 0.5})`} /><path d={BODY} fill="#d9c9c0" transform="translate(5 9)" />
      {SEG.map((s, i) => <path key={i} d={s.d} fill={s.c} />)}<path d={TREAD} stroke="#d3cfc4" strokeWidth={3} strokeLinecap="round" />
      <path d={INN} fill="#fff" /><path d={OUT} fill="#fff" /><path d={strip(0, 1, WD / 2 - 5, WD / 2, 200)} fill="#b9a79c" opacity={0.5} />
      <path d={strip(0, 1, -2, 2, 260)} fill="none" stroke="#ff7a62" strokeWidth={5} strokeDasharray="26 22" strokeDashoffset={-t * 48 * 12} opacity={0.55} />
      <g transform={`translate(${CX} ${CY})`}><circle cx={sx * 0.4} cy={sy * 0.4} r={76} fill="#a13c30" opacity={0.3} /><circle r={72} fill="#fff" /><circle r={60} fill="#2f9a83" /><path d="M-14 -40H14V-14H40V14H14V40H-14V14H-40V-14H-14Z" fill="#fff" transform={`rotate(${wave(t, 1) * 0}) scale(${1 + 0.04 * wave(t, 2)})`} /></g>
      <g transform={`translate(${at(1)[0]} ${at(1)[1]}) rotate(${(ang(1) * 180) / Math.PI + 90})`}><rect x={-20} y={-WD / 2 - 8} width={130} height={WD + 16} rx={14} fill="#fff" /><rect x={-8} y={-WD / 2} width={108} height={WD} rx={10} fill="#ffd166" />{[14, 44, 74].map((x) => <path key={x} d={`M${x - 8} -16L${x + 8} 0L${x - 8} 16`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}</g>
      {Array.from({length: C}, (_, i) => { const u = (i + t) / C, v = 0.03 + u * 0.965, [x, y] = at(v), a = (ang(v) * 180) / Math.PI + 90 + 4, s = Math.min(1, u * 14, (1 - u) * 14); return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><g transform={`scale(${s * 1.3})`}><rect x={-20} y={-20} width={52} height={46} rx={12} fill="#5b4a48" opacity={0.3} transform={`rotate(${-a}) translate(8 10) rotate(${a})`} /><Chair c={['#2f9a83', '#ffb02e', '#4a7be0'][0]} r={t * 12} /></g></g>; })}
      <Plant x={1420} y={170} s={1} t={t} ph={0} /><Plant x={1290} y={930} s={0.8} t={t} ph={0.4} /><Plant x={90} y={930} s={0.95} t={t} ph={0.7} /><Plant x={110} y={130} s={0.8} t={t} ph={0.2} />
    </svg></AbsoluteFill>
  );
};
