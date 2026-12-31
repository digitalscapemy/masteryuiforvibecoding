import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const r = mulberry32(9);
const N = [[250, 190, -5, 0], [520, 150, 4, 1], [820, 205, -3, 2], [1080, 160, 6, 3], [330, 470, 5, 2], [650, 455, -6, 3], [1010, 480, 3, 0], [160, 760, 7, 1], [1240, 700, -7, 2]].map(([x, y, a, c], i) => ({x, y, a, c, p: [0.1, 0.5, 0.3, 0.72, 0.62, 0.16, 0.42, 0.84, 0.92][i], d: 5 + Math.floor(r() * 3), s: r()}));
const COL = [['#ffd84a', '#eab51e'], ['#ff8fb0', '#e2628a'], ['#8fe0c0', '#54bd97'], ['#ffb066', '#e88636']];
/** Kolaj kertas: monitor ditampal nota kata laluan; nota tertanggal jatuh satu demi satu, nota baru melekat. */
export const Y034StickyNotes: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#cfd6da'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="gr" width="6" height="6" patternUnits="userSpaceOnUse"><rect x="1" y="2" width="1.3" height="1.3" fill="#fff" opacity="0.5" /><rect x="4" y="4" width="1.3" height="1.3" fill="#4a5560" opacity="0.18" /></pattern>
          <linearGradient id="sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#40566e" /><stop offset="1" stopColor="#1e2c3f" /></linearGradient>
          <linearGradient id="fo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0.16" /><stop offset="0.25" stopColor="#000" stopOpacity="0" /><stop offset="0.8" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity="0.4" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#d5dbdc" />
        <path d="M0 0H1920V360L1700 420L1420 380L1120 450L800 390L420 460L0 400Z" fill="#e8dfce" /><path d="M1500 0L1920 0V640L1780 560L1660 300Z" fill="#c5d3d2" /><path d="M0 900L300 884L760 896L1300 880L1920 894V1080H0Z" fill="#a9785a" /><path d="M0 900L300 884L760 896L1300 880L1920 894V912L1300 900L760 914L300 902L0 918Z" fill="#d6a884" />
        {/* monitor */}
        <path d="M640 860L620 960H860L838 860Z" fill="#8b949b" /><path d="M520 950L540 976H944L960 950Z" fill="#a9b2b8" /><path d="M520 950L540 976H944L960 950L740 940Z" fill="#c4ccd0" />
        <path d="M118 96L1378 84L1390 868L106 880Z" fill="#39424b" opacity={0.25} transform="translate(18 22)" /><path d="M118 96L1378 84L1390 868L106 880Z" fill="#f4f1ea" /><path d="M118 96L1378 84L1390 868L106 880Z" fill="none" stroke="#fff" strokeWidth={6} /><path d="M158 134L1340 124L1350 806L148 818Z" fill="url(#sc)" />
        {Array.from({length: 7}, (_, i) => <rect key={i} x={210 + (i % 2) * 40} y={196 + i * 84} width={(420 + ((i * 173) % 460)) * (0.94 + 0.06 * wave(t, 2, i * 0.14))} height={22} rx={11} fill={i % 3 ? '#5f7f9c' : '#7fc6c4'} opacity={0.5} />)}<circle cx={748} cy={846} r={11} fill={wave(t, 4) > 0 ? '#58c98f' : '#3d8b66'} />
        {/* papan kekunci + cawan */}
        <g transform="translate(300 965) rotate(-1)"><rect width={860} height={90} rx={14} fill="#39424b" opacity={0.3} transform="translate(8 12)" /><rect width={860} height={90} rx={14} fill="#f4f1ea" />{Array.from({length: 36}, (_, i) => <rect key={i} x={18 + (i % 18) * 46} y={12 + Math.floor(i / 18) * 36} width={38} height={28} rx={5} fill={i % 7 === 3 ? '#ff8fb0' : '#c9d0d4'} />)}</g>
        <g transform="translate(1610 760)"><path d="M150 40q90 0 90 70t-100 70" fill="none" stroke="#2f8f8a" strokeWidth={26} /><path d="M-120 0H160L140 220H-100Z" fill="#2f8f8a" /><path d="M-120 0H-40L-50 220H-100Z" fill="#4fb5ad" /><ellipse cx={20} rx={140} ry={26} fill="#f4f1ea" /><ellipse cx={20} cy={4} rx={118} ry={18} fill="#6b4230" />{[0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 58} ${-30}q${26 * Math.sin(6.283 * (t * 2 + i * 0.2))} -50 0 -100t0 -90`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.4} />)}</g>
        {/* nota */}
        {[...N].sort((a, b) => ((t - a.p + 1) % 1 < 0.2 ? 1 : 0) - ((t - b.p + 1) % 1 < 0.2 ? 1 : 0)).map((n, i) => {
          const u = (((t - n.p) % 1) + 1) % 1, [c, d] = COL[n.c], peel = ss(0, 0.05, u), f = Math.min(1, Math.max(0, (u - 0.045) / 0.16)), back = ss(0.24, 0.3, u), S = 172;
          const fl = wave(t, 3, n.s) * 2.5;
          const body = (dx: number, dy: number, rot: number, s: number, lift: number, key: string) => (
            <g key={key} transform={`translate(${n.x + S / 2 + dx} ${n.y + dy}) rotate(${n.a + rot}) scale(${s})`}>
              <path d={`M${-S / 2} 0H${S / 2}L${S / 2 + 6} ${S}Q0 ${S + 14} ${-S / 2 - 2} ${S - 4}Z`} fill="#1a2430" opacity={0.28} transform={`translate(${8 + lift * 30} ${12 + lift * 40})`} />
              <path d={`M${-S / 2} 0H${S / 2}L${S / 2 + 2} ${S - 8 - lift * 24}Q0 ${S + 6 - lift * 40} ${-S / 2} ${S - lift * 16}Z`} fill={c} /><path d={`M${-S / 2} 0H${S / 2}L${S / 2 + 2} ${S - 8 - lift * 24}Q0 ${S + 6 - lift * 40} ${-S / 2} ${S - lift * 16}Z`} fill="url(#fo)" />
              {Array.from({length: n.d}, (_, k) => <circle key={k} cx={-S / 2 + 26 + k * ((S - 52) / (n.d - 1))} cy={66} r={9} fill="#2c3440" />)}<path d={`M${-S / 2 + 22} 104q18 -14 36 0t36 0t${20 + n.s * 20} -4`} stroke={d} strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M${-S / 2 + 22} 132h${70 + n.s * 40}`} stroke={d} strokeWidth={8} strokeLinecap="round" />
            </g>);
          return <g key={i}>{back > 0 && u >= 0.24 ? body(0, 0, fl * 0.4 - 10 * (1 - back), 1 + 0.5 * (1 - back), 0.12 * (1 + wave(t, 3, n.s)), 'b') : null}{u < 0.206 && body(190 * Math.sin(f * 7) * f * 0.5, peel * 8 + f * f * 1100, fl * 0.4 * (1 - peel) + 120 * f * (n.s - 0.4) + peel * 6, 1 + 0.12 * f, peel, 'a')}</g>;
        })}
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
