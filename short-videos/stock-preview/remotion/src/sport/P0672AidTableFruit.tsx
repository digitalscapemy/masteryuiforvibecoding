import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {ease, fr, G, seq, Sv} from './P0601StartCorral';

const OR = (q: number) => <g><circle r={92} fill="#f08a1d" /><circle r={84} fill="#ffd9a0" /><circle r={76} fill="#ffb03a" />{seq(10, (i) => <g key={i} transform={`rotate(${i * 36 + q})`}><path d="M6 -8Q24 -40 20 -68Q0 -78 -20 -68Q-24 -40 -6 -8Q0 -4 6 -8Z" fill="#ff9416" /><path d="M-8 -60Q-12 -40 -4 -22" stroke="#ffd08a" strokeWidth={4} fill="none" strokeLinecap="round" /></g>)}<circle r={8} fill="#ffe6c0" /></g>;
const WD = () => <g><path d="M-96 34A104 104 0 0 1 96 34Q0 74 -96 34Z" fill="#f08a1d" transform="rotate(180) translate(0 -20)" /><path d="M-86 -14H86A86 86 0 0 1 -86 -14Z" fill="#ffb03a" stroke="#ffe3b5" strokeWidth={9} />{seq(4, (i) => <path key={i} d="M0 -8L16 62Q0 70 -16 62Z" fill="#ff9416" transform={`rotate(${-60 + i * 40})`} />)}</g>;
const BN = () => <g><path d="M-118 -38C-96 40 20 92 118 26L126 44C40 124 -110 92 -138 -26Z" fill="#f2c21c" /><path d="M-118 -38C-96 40 20 92 118 26L122 34C30 104 -100 66 -128 -32Z" fill="#ffe067" /><path d="M-118 -38L-138 -26L-146 -58L-130 -64Z" fill="#8a6a2a" /><path d="M118 26L126 44L138 40L130 20Z" fill="#5d4620" /><path d="M-80 24C-20 70 50 74 100 48" stroke="#c99a12" strokeWidth={4} fill="none" opacity={0.6} /></g>;
const GL = ({c, d}: {c: string; d: string}) => <g><path d="M-46 -92H46V84Q0 98 -46 84Z" fill={c} /><path d="M-46 -92H46V-70H-46Z" fill={d} />{seq(8, (i) => <path key={i} d={`M${-40 + i * 11.5} -90V-72`} stroke="#fff" strokeWidth={3} opacity={0.5} />)}<path d="M-46 0Q-10 -34 46 -6V46Q-6 24 -46 52Z" fill="#fff" opacity={0.85} /><path d="M8 -52L-16 4H2L-8 46L22 -14H4Z" fill={d} /><path d="M-36 -62V76" stroke="#fff" strokeWidth={7} opacity={0.35} strokeLinecap="round" /></g>;
const CP = ({u}: {u: number}) => <g><circle r={74} fill="#fff" /><circle r={74} fill="none" stroke="#cfe3de" strokeWidth={7} /><circle r={60} fill="#58c1e8" />{[0, 0.5].map((o) => { const q = fr(u + o); return <circle key={o} r={58 * q} fill="none" stroke="#fff" strokeWidth={5 * (1 - q)} opacity={1 - q} />; })}<path d="M-38 -20A44 44 0 0 1 -6 -44" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.8} /></g>;
const SL = () => <g><path d="M-34 -58H34L42 -40V66Q0 78 -42 66V-40Z" fill="#fff" /><path d="M-42 -6H42V34H-42Z" fill="#2fa58a" /><rect x={-36} y={-80} width={72} height={24} rx={6} fill="#2fa58a" />{seq(7, (i) => <circle key={i} cx={-24 + (i % 4) * 16} cy={-74 + Math.floor(i / 4) * 9} r={3} fill="#fff" />)}</g>;
/** Meja bantuan dari atas: pisang, oren, gel dan air, berputar bergilir. */
export const P0672AidTableFruit: React.FC = () => {
  const t = useT(), IT = [0, 2, 1, 3, 4, 0, 5, 3, 1, 4, 2, 0, 3, 5, 0, 1, 2, 4, 3, 0, 5];
  const CL = [['#ff7a59', '#b93a22'], ['#8f6fe0', '#54379e'], ['#f4c430', '#a8760c']];
  return (
    <Sv bg="#bfe9db">
      <defs><G id="b" a={[0, 0, 1, 1]} s={[[0, '#d3f3e7'], [1, '#a5dfcc']]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(25, (i) => <rect key={i} x={i * 80} width={40} height={H} fill="#fff" opacity={0.18} />)}{seq(14, (i) => <rect key={i} y={i * 80} width={W} height={40} fill="#fff" opacity={0.18} />)}
      {IT.map((k, i) => { const row = Math.floor(i / 7), c = i % 7, x = 132 + c * 276, y = [170, 0, 910][row] || 910; if (row === 1 && (c > 0 && c < 6)) return null; const yy = row === 1 ? 540 : y, u = fr(t * 2 - c / 14 - row * 0.17), h = Math.sin(Math.PI * ease(u / 0.34)) * (u < 0.34 ? 1 : 0), rt = ease(u / 0.34) * (k === 0 ? 36 : k === 4 || k === 5 ? 0 : 360), base = [0, -18, 24, -14, 0, 12][k] * (i % 2 ? 1 : -1), s = (k === 1 ? 0.98 : 1.14) + 0.16 * h; return (
        <g key={i}><g transform={`translate(${x + 8 + 26 * h} ${yy + 14 + 34 * h}) rotate(${base + rt}) scale(${s})`} opacity={0.2 - 0.06 * h}>{k === 1 ? <path d="M-118 -38C-96 40 20 92 118 26L126 44C40 124 -110 92 -138 -26Z" fill="#12473a" /> : k === 3 ? <path d="M-46 -92H46V84Q0 98 -46 84Z" fill="#12473a" /> : k === 5 ? <path d="M-42 -80H42V70H-42Z" fill="#12473a" /> : k === 2 ? <path d="M-100 -24H100A100 92 0 0 1 -100 -24Z" fill="#12473a" /> : <circle r={k === 4 ? 74 : 90} fill="#12473a" />}</g>
          <g transform={`translate(${x} ${yy - 10 * h}) rotate(${base + rt}) scale(${s})`}>{k === 0 ? OR(0) : k === 1 ? <BN /> : k === 2 ? <WD /> : k === 3 ? <GL c={CL[i % 3][0]} d={CL[i % 3][1]} /> : k === 4 ? <CP u={t * 2 + i * 0.13} /> : <SL />}</g></g>); })}
      <path d={`M${460} 400H${1460}M460 680H1460`} stroke="#fff" strokeWidth={7} strokeDasharray="2 26" strokeLinecap="round" strokeDashoffset={-28 * 4 * t} opacity={0.85 + 0.1 * wave(t, TAU * 0 + 1)} />
    </Sv>
  );
};
