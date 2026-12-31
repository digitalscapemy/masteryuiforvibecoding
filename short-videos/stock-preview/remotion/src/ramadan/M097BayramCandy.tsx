import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Pop corak: gula-gula bungkus raya berpusing bergilir dalam petak warna, panel tengah kosong. */
const C = 240, NX = 8, NY = 5, OY = -60;
const BG = ['#ff5d73', '#ffd23f', '#3bceac', '#7b5cf0', '#ff9f1c'], FG = [['#ffd23f', '#fff3b8', '#e0a800'], ['#7b5cf0', '#c3b2ff', '#5236c0'], ['#ff5d73', '#ffc0ca', '#cf2f49'], ['#3bceac', '#c0f5e6', '#1b957a'], ['#ffffff', '#ffe3ec', '#e2a4b8'], ['#0ead69', '#a8f0c8', '#087346']];
const ez = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c < 0.5 ? 8 * c ** 4 : 1 - (-2 * c + 2) ** 4 / 2; };

const Candy: React.FC<{k: number; c: string[]; a: number; sq: number}> = ({k, c, a, sq}) => (<g transform={`rotate(${a})`}>
  {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d={`M44 -12L${98 + sq * 8} -52L${92 + sq * 8} -26L${108 + sq * 8} -8L${94 + sq * 8} 8L${106 + sq * 8} 30L${94 + sq * 8} 52L44 12Z`} fill={c[0]} /><path d={`M50 -6L${90 + sq * 8} -30M52 0H${96 + sq * 8}M50 6L${90 + sq * 8} 32`} stroke={c[2]} strokeWidth={6} strokeLinecap="round" /><rect x={42} y={-15} width={12} height={30} rx={6} fill={c[2]} /></g>)}
  {k % 3 === 0 ? <><circle r={54} fill={c[0]} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} transform={`rotate(${i * 60})`} d="M0 0Q30 -14 47 -27A54 54 0 0 1 54 0Q30 6 0 0Z" fill={c[1]} />)}<circle r={9} fill={c[2]} /></>
    : k % 3 === 1 ? <><rect x={-60} y={-40} width={120} height={80} rx={36} fill={c[0]} /><g>{[-38, -12, 14, 40].map((x, i) => <path key={i} d={`M${x - 14} ${-38 + (i === 0 || i === 3 ? 7 : 0)}L${x - 1} ${-39 + (i === 0 || i === 3 ? 7 : 0)}L${x + 6} ${38 - (i === 0 || i === 3 ? 7 : 0)}L${x - 8} ${39 - (i === 0 || i === 3 ? 7 : 0)}Z`} fill={c[1]} />)}</g></>
      : <><rect x={-52} y={-46} width={104} height={92} rx={20} fill={c[0]} /><path d="M0 -36L11 -13L36 -11L17 6L23 31L0 18L-23 31L-17 6L-36 -11L-11 -13Z" fill={c[1]} /></>}
  <path d="M-34 -26Q-18 -40 6 -40" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.85} transform={`rotate(${-a})`} />
</g>);

export const M097BayramCandy: React.FC = () => {
  const t = useT(), px = 480, py = 300, pw = 960, ph = 480, b = wave(t, 2) * 5;
  return (
    <AbsoluteFill style={{background: '#ff5d73'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        {Array.from({length: NX * NY}, (_, n) => { const i = n % NX, j = Math.floor(n / NX), x = i * C, y = OY + j * C, bc = (i + j * 2) % 5; let fc = (i * 2 + j * 3 + 1) % 6; if ((bc === 0 && fc === 2) || (bc === 1 && fc === 0) || (bc === 2 && fc === 3) || (bc === 3 && fc === 1)) fc = 4; const u = (((2 * t - (i + j) / 13) % 1) + 1) % 1, r = ez(u / 0.5), half = Math.floor(2 * t - (i + j) / 13); const dir = (i + j) % 2 ? 1 : -1; const p = Math.sin(Math.min(1, u / 0.5) * Math.PI);
          return <g key={n} transform={`translate(${x} ${y})`}><rect width={C + 1} height={C + 1} fill={BG[bc]} />{(i + j) % 2 ? <circle cx={C / 2} cy={C / 2} r={96 + p * 12} fill="#fff" opacity={0.2} /> : <path d={`M${C / 2} ${8 - p * 6}L${C - 8 + p * 6} ${C / 2}L${C / 2} ${C - 8 + p * 6}L${8 - p * 6} ${C / 2}Z`} fill="#fff" opacity={0.2} />}
            <g transform={`translate(${C / 2 + 9} ${C / 2 + 12}) scale(${0.94 + p * 0.12})`} opacity={0.2}><g transform={`rotate(${-28 + dir * (180 * (r + half))})`}><rect x={-54} y={-46} width={108} height={92} rx={36} fill="#2a0f3c" /><path d="M-44 0L-104 -50V50ZM44 0L104 -50V50Z" fill="#2a0f3c" /></g></g>
            <g transform={`translate(${C / 2} ${C / 2 - p * 8}) scale(${0.94 + p * 0.12})`}><Candy k={i + j * 2} c={FG[fc]} a={-28 + dir * (180 * (r + half))} sq={p} /></g></g>; })}
        {/* panel */}
        <rect x={px + 14} y={py + 18} width={pw} height={ph} rx={60} fill="#2a0f3c" opacity={0.28} /><rect x={px - b} y={py - b} width={pw + b * 2} height={ph + b * 2} rx={60} fill="#fffaf0" /><rect x={px + 24} y={py + 24} width={pw - 48} height={ph - 48} rx={42} fill="none" stroke="#ff5d73" strokeWidth={8} strokeDasharray="4 24" strokeLinecap="round" pathLength={2800} strokeDashoffset={-28 * 6 * t} />
      </svg>
    </AbsoluteFill>
  );
};
