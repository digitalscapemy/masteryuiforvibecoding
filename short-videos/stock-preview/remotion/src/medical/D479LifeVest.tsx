import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Papercut: jaket keselamatan oren mengembang dan terapung di antara lapisan ombak kertas, lampu berkelip, wisel berayun. Ruang teks kiri. */
const Cut: React.FC<{d: string; c: string; s?: number}> = ({d, c, s = 10}) => <g><path d={d} fill="#0a2540" opacity={0.26} transform={`translate(${s * 0.6} ${s})`} /><path d={d} fill={c} /></g>;
const wv = (y: number, a: number, k: number, ph: number, sharp = 0) => { let d = 'M-20 1100'; for (let x = -20; x <= W + 20; x += 20) { const q = TAU * (k * x / W + ph), s = Math.sin(q); d += `L${x} ${(y - a * (sharp ? 1 - 2 * Math.abs(Math.sin(q / 2)) : s)).toFixed(1)}`; } return d + `L${W + 20} 1100Z`; };
const WV = [[560, 22, 3, 1, '#8fd0ea'], [630, 26, 4, -1, '#5fb4dc'], [700, 28, 3, 1, '#3a93c8']] as const, WF = [[850, 30, 3, -1, '#2377b0'], [930, 32, 4, 1, '#175f96'], [1010, 30, 3, -1, '#0f4a7a']] as const;
export const D479LifeVest: React.FC = () => {
  const t = useT(), inf = 1 + 0.045 * wave(t, 2), X = 1280, Y = 610 + wave(t, 2, 0.1) * 16, r = wave(t, 1) * 5 + wave(t, 2, 0.3) * 2, bl = Math.min(1, pulse((t * 5) % 1, 0.3, 0.09)), O = '#ff7a2e', OD = '#e25a12', OL = '#ffa766';
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#ffe9c9,#ffd2a8 60%)'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <Cut d="M260 330A150 150 0 1 1 560 330A150 150 0 1 1 260 330Z" c="#fff4d9" s={12} /><Cut d="M300 330A110 110 0 1 1 520 330A110 110 0 1 1 300 330Z" c="#ffcf70" s={8} />
      {[[0.1, 170, 1.1], [0.55, 260, 0.8], [0.85, 110, 0.95]].map(([p, y, s], i) => <g key={i} transform={`translate(${((p + t) % 1) * (W + 560) - 280} ${y}) scale(${s})`}><Cut d="M-150 30C-184 2 -140 -34 -102 -22C-88 -72 -10 -72 12 -34C42 -62 110 -44 104 -6C148 -8 156 30 124 30Z" c="#fff" /></g>)}
      {[[900, 220, 0], [1010, 180, 0.3], [760, 300, 0.6]].map(([x, y, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 40} ${y + wave(t, 2, p) * 12}) scale(${1 - i * 0.12})`}><path d={`M-58 ${-14 + wave(t, 4, p) * 13}Q-30 -30 0 0Q30 -30 58 ${-14 + wave(t, 4, p) * 13}Q30 -12 0 14Q-30 -12 -58 ${-14 + wave(t, 4, p) * 13}Z`} fill="#fff" /></g>)}
      {WV.map(([y, a, k, d, c], i) => <Cut key={i} d={wv(y, a, k, d * t + i * 0.3)} c={c} s={-8} />)}
      {/* jaket */}
      <g transform={`translate(${X} ${Y}) rotate(${r})`}>
        <g transform={`scale(${inf} ${1 + (inf - 1) * 0.6})`}>
          <Cut d="M-66 -300C-120 -330 -190 -300 -200 -220C-210 -110 -250 -60 -262 40C-274 150 -250 260 -200 292C-140 316 -60 306 -14 290V-120C-30 -180 -44 -220 -66 -300ZM66 -300C120 -330 190 -300 200 -220C210 -110 250 -60 262 40C274 150 250 260 200 292C140 316 60 306 14 290V-120C30 -180 44 -220 66 -300Z" c={OD} s={15} />
          <Cut d="M-78 -286C-120 -308 -176 -280 -184 -214C-194 -110 -232 -56 -244 40C-254 140 -234 246 -190 274C-136 294 -70 288 -28 274V-110C-44 -170 -58 -216 -78 -286Z" c={O} s={7} /><Cut d="M78 -286C120 -308 176 -280 184 -214C194 -110 232 -56 244 40C254 140 234 246 190 274C136 294 70 288 28 274V-110C44 -170 58 -216 78 -286Z" c={O} s={7} />
          <path d="M-164 -230C-176 -130 -210 -60 -222 30" stroke={OL} strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M110 -250C140 -250 156 -230 160 -190" stroke={OL} strokeWidth={13} fill="none" strokeLinecap="round" />
          {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><Cut d="M56 -276L112 -286L92 -170L48 -176Z" c="#fff" s={5} /><path d="M62 -258L104 -265M58 -232L100 -238M55 -206L96 -210" stroke="#c9dbe6" strokeWidth={7} /></g>)}
          <Cut d="M-250 20H-26V74H-254Z" c="#fff" s={5} /><Cut d="M250 20H26V74H254Z" c="#fff" s={5} /><path d="M-248 34H-28M-250 58H-28M248 34H28M250 58H28" stroke="#c9dbe6" strokeWidth={6} />
          <Cut d="M-250 130H250V172H-250Z" c="#1d3550" s={6} /><Cut d="M-52 116H52V186H-52Z" c="#f7f2e6" s={6} /><path d="M-26 134H26V168H-26Z" fill="#1d3550" /><Cut d="M-226 214H226V250H-226Z" c="#1d3550" s={6} /><Cut d="M-46 202H46V262H-46Z" c="#f7f2e6" s={6} /><path d="M-22 218H22V246H-22Z" fill="#1d3550" />
          <g transform="translate(-140 -100)"><Cut d="M-14 -44H14V-14H44V14H14V44H-14V14H-44V-14H-14Z" c="#fff" s={5} /></g>
        </g>
        {/* lampu */}
        <g transform="translate(150 -206)"><circle r={110} fill="#fff6b8" opacity={0.55 * bl} /><circle r={62} fill="#fff6b8" opacity={0.7 * bl} /><Cut d="M-20 16V-10A20 20 0 0 1 20 -10V16Z" c={bl > 0.3 ? '#fffbe0' : '#ffd66b'} s={5} /><path d="M-26 14H26V28H-26Z" fill="#1d3550" /></g>
        {/* wisel */}
        <g transform={`translate(120 -60) rotate(${wave(t, 2, 0.4) * 13 - r})`}><path d="M0 0C10 30 -6 50 2 78" stroke="#fff" strokeWidth={7} fill="none" /><g transform="translate(4 96)"><Cut d="M-34 -16H40V6H14C10 34 -34 34 -36 2Z" c="#ffd23f" s={5} /><circle cx={-12} cy={4} r={8} fill="#a8780f" /></g></g>
      </g>
      {WF.map(([y, a, k, d, c], i) => <g key={i}><Cut d={wv(y, a, k, d * t + i * 0.27 + 0.1)} c={c} s={-9} /><path d={wv(y + 26, a, k, d * t + i * 0.27 + 0.1)} fill="#fff" opacity={0.06} /></g>)}
      {[[820, 880, 0], [1690, 890, 0.4], [420, 960, 0.7], [1180, 980, 0.2]].map(([x, y, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 36} ${y + wave(t, 2, p) * 11})`}><Cut d="M-46 0C-40 -26 -14 -26 -8 -8C0 -30 34 -28 40 0C20 10 -30 10 -46 0Z" c="#fff" s={5} /></g>)}
    </svg></AbsoluteFill>
  );
};
