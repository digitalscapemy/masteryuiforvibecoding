import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Quilling: pokok sedekah daripada jalur kertas gulung, daun syiling emas mekar bergilir dari pangkal ke hujung. */
const R = mulberry32(2026);
const CX = 1220, BY = 900;
type Tip = {x: number; y: number; r: number; d: number; a: number; k: number};
const {BRN, TIPS} = (() => {
  const b: {d: string; w: number}[] = [], tips: Tip[] = [];
  const go = (x: number, y: number, a: number, l: number, dep: number) => {
    const c = (R() - 0.5) * 0.7, x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l, mx = x + Math.cos(a + c) * l * 0.55, my = y + Math.sin(a + c) * l * 0.55;
    b.push({d: `M${x.toFixed(1)} ${y.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, w: dep});
    if (dep <= 0) { tips.push({x: x2, y: y2, r: 28 + R() * 15, d: Math.hypot(x2 - CX, y2 - BY), a: R() * 360, k: Math.floor(R() * 4)}); return; }
    const n = dep > 2 ? 3 : 2;
    for (let i = 0; i < n; i++) go(x2, y2, a + (i - (n - 1) / 2) * (0.6 + R() * 0.2) + (R() - 0.5) * 0.24, l * (0.76 + R() * 0.12), dep - 1);
    if (dep < 4) for (let k = 0; k < 3; k++) tips.push({x: x2 + (R() - 0.5) * 110, y: y2 + (R() - 0.5) * 100, r: 22 + R() * 15, d: Math.hypot(x2 - CX, y2 - BY), a: R() * 360, k: Math.floor(R() * 4)});
  };
  go(CX, BY - 250, -Math.PI / 2, 130, 4);
  return {BRN: b, TIPS: tips.reduce<Tip[]>((o, q) => (q.y < BY - 300 && o.every((p) => Math.hypot(p.x - q.x, p.y - q.y) > (p.r + q.r) * 0.8) ? [...o, q] : o), [])};
})();
const DM = Math.max(...TIPS.map((q) => q.d));
const coil = (n: number, r: number, sq = 1) => Array.from({length: n * 18 + 1}, (_, i) => { const u = i / (n * 18), a = u * n * TAU, q = 3 + (r - 3) * u; return `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q * sq).toFixed(1)}`; }).join('');
const Strip: React.FC<{d: string; c: string; w?: number; s?: number}> = ({d, c, w = 5, s = 7}) => <g fill="none" strokeLinecap="round"><path d={d} stroke="#6b5836" strokeWidth={w} opacity={0.2} transform={`translate(${s} ${s * 1.3})`} /><path d={d} stroke="#6b5836" strokeWidth={w} opacity={0.2} transform={`translate(${s * 0.5} ${s * 0.65})`} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.28} opacity={0.6} transform={`translate(${-w * 0.2} ${-w * 0.22})`} /></g>;
const COIN = [['#d9a02c', '#f4cf6a'], ['#c98a1e', '#ecbd50'], ['#e3b54a', '#f9e09a'], ['#3f8d6c', '#8cc7a4']];
export const M415CoinLeafTree: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.62" cy="0.42" r="0.85"><stop offset="0" stopColor="#fffdf6" /><stop offset="1" stopColor="#ece3cf" /></radialGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff1b8" /><stop offset="0.5" stopColor="#e2ae3e" /><stop offset="1" stopColor="#b57b1b" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* bukit kertas gulung */}
        {Array.from({length: 7}, (_, i) => <Strip key={i} c={['#3f8d6c', '#5aa57f', '#86c09b', '#b5d9b9', '#d9a02c', '#8cc7a4', '#5aa57f'][i]} w={7} d={`M${CX - 520 - i * 34} ${BY + 40 + i * 21}C${CX - 260} ${BY - 40 + i * 19} ${CX + 220} ${BY - 40 + i * 19} ${CX + 500 + i * 26} ${BY + 40 + i * 21}`} />)}
        {Array.from({length: 11}, (_, i) => { const x = CX - 470 + i * 94, y = BY + 74 + 34 * ((i - 5) / 5) ** 2 + (i % 2) * 40; return <g key={i} transform={`translate(${x} ${y}) rotate(${(i % 2 ? -1 : 1) * 360 * t})`}><Strip d={coil(3, 24)} c={['#d9a02c', '#3f8d6c', '#c9583f'][i % 3]} w={4.6} s={4} /></g>; })}
        {/* batang */}
        {[-3, -2, -1, 0, 1, 2, 3].map((k) => <Strip key={k} w={7} c={['#7b4a28', '#98602f', '#b77a42'][Math.abs(k) % 3]} d={`M${CX + k * 27} ${BY + 6 + Math.abs(k) * 5}C${CX + k * 11} ${BY - 70} ${CX + k * 7} ${BY - 200} ${CX + k * 4.6} ${BY - 372}`} />)}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${CX + s * 104} ${BY + 8}) scale(${s} 1)`}><Strip d={coil(2.5, 20)} c="#98602f" w={5} s={4} /></g>)}
        {BRN.map((b, i) => <Strip key={i} d={b.d} c={b.w > 2 ? '#98602f' : '#b77a42'} w={4 + b.w * 2.6} s={5} />)}
        {/* daun syiling */}
        {TIPS.map((q, i) => {
          const p = (((t + 0.62 - (q.d / DM) * 0.34 - ((i * 0.618) % 1) * 0.07) % 1) + 1) % 1, u = Math.min(1, p / 0.12), v = Math.max(0, Math.min(1, (p - 0.8) / 0.09)), g = (1 - (1 - u) ** 3 * (1 - u * 1.2)) * (1 - v * v * (3 - 2 * v)), c = COIN[q.k], turn = Math.cos(TAU * Math.min(1, Math.max(0, (p - 0.3) / 0.2)));
          if (g < 0.01) return null;
          return (
            <g key={i} transform={`translate(${q.x} ${q.y}) scale(${g}) rotate(${q.a + (1 - u) * 200 + wave(t, 1, i * 0.21) * 10}) scale(${Math.sign(turn) * Math.max(0.08, Math.abs(turn))} 1)`}>
              {q.k < 3 ? <g><circle r={q.r} fill="#6b5836" opacity={0.22} cx={5} cy={7} /><circle r={q.r} fill="url(#gd)" /><circle r={q.r - 1.5} fill="none" stroke={c[0]} strokeWidth={5} /><path d={coil(3, q.r * 0.62)} fill="none" stroke={c[0]} strokeWidth={3.6} /><path d={coil(3, q.r * 0.62)} fill="none" stroke="#fff8dc" strokeWidth={1.2} /></g>
                : <g><path d={`M0 ${q.r * 1.3}C${-q.r * 1.1} ${q.r * 0.3} ${-q.r * 0.8} ${-q.r * 0.8} 0 ${-q.r * 1.3}C${q.r * 0.8} ${-q.r * 0.8} ${q.r * 1.1} ${q.r * 0.3} 0 ${q.r * 1.3}Z`} fill="#d5ecd8" stroke={c[0]} strokeWidth={5} /><path d={coil(3, q.r * 0.6, 1.4)} fill="none" stroke={c[0]} strokeWidth={3.6} /></g>}
            </g>
          );
        })}
        {/* kilauan */}
        {TIPS.filter((_, i) => i % 5 === 0).map((q, i) => { const g = Math.max(0, wave(t, 2, i * 0.27)) ** 3; return <path key={i} transform={`translate(${q.x + 10} ${q.y - 14}) scale(${g})`} d="M0 -34Q3 -3 34 0Q3 3 0 34Q-3 3 -34 0Q-3 -3 0 -34Z" fill="#fffbe6" stroke="#e2ae3e" strokeWidth={2} />; })}
      </svg>
    </AbsoluteFill>
  );
};
