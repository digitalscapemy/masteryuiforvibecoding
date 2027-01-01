import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const S = 74, G = 80, NX = 24, NY = 13, r = mulberry32(759);
const key = new Map(CELLS.map(([i, j, n]) => [`${i},${(j as number) + 3}`, n as number]));
const PC = ['#3f6f9c', '#4a84a8', '#5f7fb8', '#3f8a94', '#6b78b0'], DC = ['#ff8a6b', '#ffd166', '#7fe3c4', '#ff9fc4'];
const TL = Array.from({length: NX * NY}, (_, k) => ({i: k % NX, j: Math.floor(k / NX), c: Math.floor(r() * 5), w: 20 + r() * 18, m: Math.floor(r() * 4)}));
/** Jubin jadual berkala berbalik menunjukkan 2028. */
export const N0759ElementTiles: React.FC = () => {
  const t = useT();
  const T = md(t + 0.5);
  return (
    <AbsoluteFill style={{background: '#1d2b4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#16223c" />{TL.map((o, k) => { const n = key.get(`${o.i - 0},${o.j}`), d = (o.i + o.j * 0.7) / 32, g = n !== undefined ? ss(0.02 + d * 0.3, 0.12 + d * 0.3, T) * (1 - ss(0.78 + d * 0.12, 0.87 + d * 0.12, T)) : 0, w = pulse(t, d * 1.1, 0.03), f = Math.cos(g * Math.PI), on = f < 0, x = o.i * G + G / 2 - 0, y = o.j * G + 60, sc = Math.max(0.05, Math.abs(f)); return <g key={k} transform={`translate(${x} ${y}) scale(${sc} ${1 + Math.sin(g * Math.PI) * 0.06})`}><rect x={-S / 2 + 3} y={-S / 2 + 4} width={S} height={S} rx={9} fill="#0b1326" opacity={0.6} /><rect x={-S / 2} y={-S / 2} width={S} height={S} rx={9} fill={on ? DC[n as number] : PC[o.c]} opacity={on ? 1 : 0.62 + w * 0.35} />{on ? <><rect x={-S / 2 + 7} y={-S / 2 + 7} width={S - 14} height={S - 14} rx={6} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} /><circle r={11} fill="#fff" opacity={0.85} /></> : <g opacity={0.6}><rect x={-27} y={-27} width={12} height={6} rx={3} fill="#fff" />{o.m === 0 ? <circle r={10} cy={-2} fill="none" stroke="#fff" strokeWidth={5} /> : o.m === 1 ? <path d="M0 -13L12 8H-12Z" fill="#fff" /> : o.m === 2 ? <rect x={-10} y={-12} width={20} height={20} rx={4} fill="#fff" /> : <path d="M0 -14L12 -7V7L0 14L-12 7V-7Z" fill="none" stroke="#fff" strokeWidth={5} />}<rect x={-o.w / 2} y={20} width={o.w} height={5} rx={2} fill="#fff" /></g>}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
