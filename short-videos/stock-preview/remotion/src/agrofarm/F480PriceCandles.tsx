import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Neon: carta lilin harga komoditi tani bergerak, garis purata berkilau dan ikon gandum, jagung, kopi dan padi. */
const N = 40, D = 62, P = N * D; // tatal satu tempoh penuh setiap loop
const DAT = (() => { const r = mulberry32(480), c: {o: number; c: number; h: number; l: number; v: number}[] = []; const f = (i: number) => 560 - 118 * Math.sin((i / N) * 6.28318) - 66 * Math.sin((i / N) * 12.5664 + 1) - 40 * Math.sin((i / N) * 25.1327 + 2); for (let i = 0; i < N; i++) { const o = f(i) + (r() - 0.5) * 34, e = f(i + 1) + (r() - 0.5) * 34; c.push({o, c: e, h: Math.min(o, e) - 12 - r() * 44, l: Math.max(o, e) + 12 + r() * 44, v: 0.3 + r() * 0.7}); } return c; })();
const at = (i: number) => DAT[((i % N) + N) % N];
const MA = (i: number, w: number) => { let s = 0; for (let k = -w; k <= w; k++) s += at(i + k).c; return s / (2 * w + 1); };
const curve = (w: number, dy: number) => { const p = Array.from({length: N * 2 + 8}, (_, i) => [(i - 2) * D + 22, MA(i - 2, w) + dy]); let d = `M${p[0].join(' ')}`; for (let i = 1; i < p.length; i++) { const m = (p[i - 1][0] + p[i][0]) / 2; d += `C${m} ${p[i - 1][1].toFixed(1)} ${m} ${p[i][1].toFixed(1)} ${p[i][0]} ${p[i][1].toFixed(1)}`; } return d; };
const C1 = curve(1, 0), C2 = curve(5, 26);
const Icon: React.FC<{k: number}> = ({k}) => k === 0 ? <g><path d="M0 48V-46" /><path d="M0 -46C-9 -58 -7 -70 0 -76C7 -70 9 -58 0 -46" />{[0, 1, 2].map((i) => [-1, 1].map((d) => <path key={`${i}${d}`} d={`M0 ${-18 + i * 24}C${d * 6} ${-32 + i * 24} ${d * 22} ${-40 + i * 24} ${d * 27} ${-42 + i * 24}C${d * 28} ${-24 + i * 24} ${d * 16} ${-14 + i * 24} 0 ${-18 + i * 24}`} />))}</g>
  : k === 1 ? <g><path d="M0 -62C26 -44 28 20 0 46C-28 20 -26 -44 0 -62ZM-18 -34H18M-22 -14H22M-22 6H22M-15 26H15M-8 -54V38M8 -54V38" /><path d="M-4 52C-36 42 -46 6 -38 -20C-24 -4 -12 24 -4 52ZM4 52C36 42 46 6 38 -20C24 -4 12 24 4 52Z" /></g>
    : k === 2 ? <g transform="rotate(28)"><ellipse rx={34} ry={50} /><path d="M4 -49C-24 -20 24 18 -4 49" /></g>
      : <g><path d="M-6 52C-10 6 4 -40 40 -58" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${2 + i * 9} ${-8 - i * 14}C${16 + i * 9} ${-4 - i * 12} ${24 + i * 8} ${8 - i * 12} ${22 + i * 8} ${20 - i * 12}C${8 + i * 9} ${18 - i * 12} ${0 + i * 9} ${6 - i * 13} ${2 + i * 9} ${-8 - i * 14}`} />)}<path d="M-6 30C-30 20 -44 -6 -46 -30C-24 -22 -8 0 -6 30" /></g>;

export const F480PriceCandles: React.FC = () => {
  const t = useT(), off = t * P, G = '#3dffa2', R = '#ff4f7b', nowI = Math.floor((1390 + off - 22) / D), fx = (1390 + off - 22) / D - nowI, e = fx * fx * (3 - 2 * fx), py = MA(nowI, 1) + (MA(nowI + 1, 1) - MA(nowI, 1)) * e, up = MA(nowI + 1, 1) < MA(nowI, 1);
  const mt = off % P;
  return (
    <AbsoluteFill style={{background: '#070b1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.7" cy="0.5" r="0.85"><stop offset="0" stopColor="#16305c" /><stop offset="0.55" stopColor="#0b1633" /><stop offset="1" stopColor="#050814" /></radialGradient><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd34f" stopOpacity="0.28" /><stop offset="1" stopColor="#ffd34f" stopOpacity="0" /></linearGradient><radialGradient id="gw"><stop offset="0" stopColor="#ffe89a" stopOpacity="0.9" /><stop offset="1" stopColor="#ffc93a" stopOpacity="0" /></radialGradient><linearGradient id="lf"><stop offset="0" stopColor="#060a19" /><stop offset="0.24" stopColor="#060a19" stopOpacity="0.35" /><stop offset="0.45" stopColor="#060a19" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M0 ${190 + i * 96}H1920`} stroke="#5f8be0" strokeWidth={1.6} opacity={0.16} strokeDasharray="5 9" />)}<g transform={`translate(${-(mt % (D * 5))} 0)`}>{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * D * 5 + 22} 130V1010`} stroke="#5f8be0" strokeWidth={1.6} opacity={0.14} />)}</g>
        <g transform={`translate(${-mt} 0)`}>
          <path d={`${C1}V1010H${-2 * D}Z`} fill="url(#ar)" />
          {Array.from({length: N * 2}, (_, i) => { const x = i * D, b = x - mt; if (b < -80 || b > 1960) return null; const c = at(i), g = c.c < c.o, k = g ? G : R, top = Math.min(c.o, c.c), hh = Math.max(9, Math.abs(c.o - c.c)), vh = 120 * c.v * (0.82 + 0.18 * wave(t, 3, i / N * 3)), nr = Math.exp(-(((b + 22 - 1390) / 60) ** 2)); return <g key={i}><rect x={x + 5} y={1008 - vh} width={34} height={vh} rx={4} fill={k} opacity={0.24} /><path d={`M${x + 22} ${c.h}V${c.l}`} stroke={k} strokeWidth={12} opacity={0.16} strokeLinecap="round" /><path d={`M${x + 22} ${c.h}V${c.l}`} stroke={k} strokeWidth={4} strokeLinecap="round" /><rect x={x - 3} y={top - 8} width={50} height={hh + 16} rx={11} fill={k} opacity={0.17 + 0.25 * nr} /><rect x={x + 5} y={top} width={34} height={hh} rx={5} fill={g ? '#0d3f35' : '#451430'} stroke={k} strokeWidth={4.5} />{nr > 0.1 && <rect x={x + 5} y={top} width={34} height={hh} rx={5} fill={k} opacity={nr * 0.7} />}</g>; })}
          <path d={C2} stroke="#8a7bff" strokeWidth={5} fill="none" opacity={0.85} strokeDasharray="16 11" strokeLinecap="round" /><path d={C1} stroke="#ffc93a" strokeWidth={20} fill="none" opacity={0.16} /><path d={C1} stroke="#ffe07a" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
        <rect width={W} height={H} fill="url(#lf)" />
        {/* penunjuk semasa */}
        <path d={`M1390 130V1010`} stroke="#ffe89a" strokeWidth={2.5} strokeDasharray="7 9" opacity={0.6} /><path d={`M1390 ${py}H1920`} stroke="#ffe89a" strokeWidth={2.5} strokeDasharray="7 9" opacity={0.6} /><circle cx={1390} cy={py} r={74} fill="url(#gw)" /><circle cx={1390} cy={py} r={15} fill="#fff" /><circle cx={1390} cy={py} r={28 + 6 * wave(t, 10)} fill="none" stroke="#ffe89a" strokeWidth={4} />
        <g transform={`translate(1800 ${py})`}><rect x={-60} y={-32} width={130} height={64} rx={15} fill={up ? '#0d3f35' : '#451430'} stroke={up ? G : R} strokeWidth={5} /><path d={up ? 'M-20 14L4 -16L28 14Z' : 'M-20 -14L4 16L28 -14Z'} fill={up ? G : R} /></g>
        {/* cip ikon komoditi */}
        {[0, 1, 2, 3].map((k) => { const y = 160 + 11 * wave(t, 1, k * 0.25), x = 170 + k * 200, on = 0.55 + 0.45 * wave(t, 1, k * 0.25 + 0.4), c = ['#ffd34f', '#ffe97a', '#ff9d5c', '#7dffb8'][k]; return <g key={k} transform={`translate(${x} ${y})`}><circle r={82} fill={c} opacity={0.05 + 0.07 * on} /><circle r={70} fill="#0c1734" stroke={c} strokeWidth={4.5} opacity={0.95} /><circle r={70} fill="none" stroke={c} strokeWidth={14} opacity={0.12 + 0.16 * on} /><g transform="scale(0.66) translate(0 6)" fill="none" stroke={c} strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round"><Icon k={k} /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
