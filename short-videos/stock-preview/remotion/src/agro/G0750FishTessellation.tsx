import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Ikan saling mengunci: dua baris (koral kanan, nila kiri) bergerak bertentangan melalui jurang tepat. */
const TP = 320, RH = 180;
export const G0750FishTessellation: React.FC = () => {
  const t = useT();
  // badan: lengkung sisik; ruang antara dua ikan sebaris = ikan baris bertentangan
  const B2 = `M0 0C40 -78 130 -90 200 -42C226 -24 246 -10 262 0L320 -60V60L262 0C246 10 226 24 200 42C130 90 40 78 0 0Z`;
  const Fi = ({a, b, c, w}: {a: string; b: string; c: string; w: number}) => <g><path d={`M0 0C40 -86 130 -92 200 -42C226 -24 242 -12 256 0C242 12 226 24 200 42C130 92 40 86 0 0Z`} fill={a} /><path d={`M246 0C270 -14 300 ${-54 + w} 322 ${-64 + w}C310 ${-24 + w} 310 ${24 + w} 322 ${64 + w}C300 ${54 + w} 270 14 246 0Z`} fill={b} /><path d="M6 8C50 84 130 90 198 42C226 24 240 12 254 0C180 34 80 40 6 8Z" fill={b} /><path d="M84 -66Q116 0 84 66" stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />{[120, 150, 180].map((x, i) => <path key={x} d={`M${x} ${-46 + i * 9}q19 ${46 - i * 9} 0 ${92 - i * 18}`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />)}<circle cx={46} cy={-16} r={15} fill={c} /><circle cx={43} cy={-16} r={7} fill="#1a1436" /><path d="M110 -72C130 -98 170 -96 190 -60" fill={b} /><path d={`M264 0L${306} ${-38 + w}M264 0L${306} ${38 + w}M264 0L${300} ${w}`} stroke={c} strokeWidth={5} strokeLinecap="round" opacity={0.8} /></g>;
  const rows = R(8, (j) => { const d = j % 2 ? -1 : 1, off = fr(t * 2) * TP; return {j, d, y: j * 142 + 44, off}; });
  return (
    <Sv bg="#ffe6cf">
      <rect width={W} height={H} fill="#ffe6cf" />
      {rows.map(({j, d, y, off}) => <g key={j}>{d < 0 && <rect y={y - 84} width={W} height={168} fill="#26236b" />}{d > 0 && <rect y={y - 84} width={W} height={168} fill="#ff7a66" />}</g>)}
      {rows.map(({j, d, y}) => <g key={j}>{[-1, 1].map((s) => s === 1 && <path key={s} d={wl(-10, W + 10, 120, (x) => y + 71 + 17 * Math.sin(TAU * (x / TP - 2 * t * 0) + j)) } stroke="#ffe6cf" strokeWidth={9} fill="none" />)}</g>)}
      {rows.map(({j, d, y, off}) => <g key={j}>{R(9, (i) => { const x = (i - 1) * TP + (d > 0 ? off : -off) + (j % 4 > 1 ? TP / 2 : 0), w = 9 * wave(t, 6, (i * 0 + j * 0.13)); return <g key={i} transform={d > 0 ? `translate(${x + 300} ${y}) scale(-0.92 0.8)` : `translate(${x} ${y}) scale(0.92 0.8)`}><Fi a={d > 0 ? '#ffd0b8' : '#5f6fd6'} b={d > 0 ? '#ffb08f' : '#3f4bb0'} c={d > 0 ? '#c9382c' : '#dfe6ff'} w={w} /></g>; })}</g>)}
    </Sv>
  );
};
