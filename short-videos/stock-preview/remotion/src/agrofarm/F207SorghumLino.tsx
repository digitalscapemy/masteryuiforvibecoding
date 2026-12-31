import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cetakan lino: hutan sorgum merah dari bawah, savana kuning, kawanan burung melintas. */
const K = '#231511', R = '#c23a22', Y = '#f0b63a', C = '#f7e5b8', O = '#e07a2b';
const BIRDS = (() => { const r = mulberry32(5); return Array.from({length: 15}, (_, i) => ({x: r() * 520, y: r() * 210, s: 0.5 + r() * 0.55, p: r()})); })();
const STALKS = [{x: 250, h: 700, s: 1.05, l: -1, p: 0}, {x: 560, h: 560, s: 0.86, l: 1, p: 0.22}, {x: 1390, h: 620, s: 0.95, l: -1, p: 0.4}, {x: 1700, h: 760, s: 1.12, l: 1, p: 0.12}, {x: 985, h: 400, s: 0.72, l: 1, p: 0.6}, {x: 20, h: 470, s: 0.8, l: 1, p: 0.7}, {x: 1905, h: 480, s: 0.8, l: -1, p: 0.83}];
const HEAD = (() => { const r = mulberry32(17); const o: {x: number; y: number; r: number; k: number}[] = []; for (let i = 0; i < 17; i++) { const v = i / 16, w = 92 * Math.sin(Math.PI * (0.1 + v * 0.86)) ** 0.75; const n = Math.max(1, Math.round(w / 15)); for (let j = -n; j <= n; j++) o.push({x: j * w / n + (r() - 0.5) * 8, y: -v * 300 + Math.abs(j / n) * 26 + (r() - 0.5) * 8, r: 13.5 + r() * 4, k: r()}); } return o.sort((a, b) => a.y - b.y); })();
const cut = (x: number, y: number, l: number, w: number) => `M${x} ${y}q${l / 2} ${-w} ${l} 0q${-l / 2} ${w} ${-l} 0Z`;

const Stalk: React.FC<{q: typeof STALKS[0]; t: number}> = ({q, t}) => {
  const sw = (wave(t, 1, q.p) * 3.4 + wave(t, 2, q.p * 2) * 1.2) * q.l, h = q.h / q.s, bx = sw * 9;
  const leaf = (y: number, d: number, L: number, k: number) => { const f = wave(t, 2, q.p + k * 0.17) * 16, tx = d * L, ty = -y - L * 0.16 + f + 90; const mx = bx * (y / h) ** 2; return <g key={k}><path d={`M${mx} ${-y}C${mx + d * L * 0.25} ${-y - L * 0.5} ${mx + tx * 0.7} ${ty - L * 0.36} ${mx + tx} ${ty}C${mx + tx * 0.66} ${ty - L * 0.12} ${mx + d * L * 0.26} ${-y - L * 0.14} ${mx} ${-y + 34}Z`} fill={K} /><path d={`M${mx + d * 10} ${-y + 4}C${mx + d * L * 0.27} ${-y - L * 0.34} ${mx + tx * 0.66} ${ty - L * 0.26} ${mx + tx * 0.9} ${ty - 14}`} stroke={Y} strokeWidth={5} fill="none" strokeLinecap="round" />{[0.28, 0.42, 0.56, 0.7].map((u) => <path key={u} d={cut(mx + tx * u - 14, -y - L * 0.33 * Math.sin(Math.PI * u) - 4 + 60 * u, 30, 5)} fill={O} />)}</g>; };
  return (
    <g transform={`translate(${q.x} 1100) scale(${q.s})`}>
      <path d={`M-15 0Q-11 ${-h * 0.5} ${bx - 8} ${-h}H${bx + 8}Q13 ${-h * 0.5} 17 0Z`} fill={K} /><path d={`M-5 0Q-3 ${-h * 0.5} ${bx - 1} ${-h}`} stroke={O} strokeWidth={5} fill="none" strokeDasharray="70 14" />
      {[0.16, 0.34, 0.52, 0.7].map((v, i) => leaf(h * v, i % 2 ? q.l : -q.l, 330 - i * 34, i))}
      <g transform={`translate(${bx} ${-h}) rotate(${sw * 1.7})`}>
        <path d="M-7 12L-3 -290H3L7 12Z" fill={K} />
        <path d="M0 14C-74 10 -118 -70 -108 -150C-100 -240 -52 -318 0 -330C52 -318 100 -240 108 -150C118 -70 74 10 0 14Z" fill={K} />
        {HEAD.map((g, i) => <g key={i}><circle cx={g.x} cy={g.y} r={g.r} fill={g.k > 0.78 ? O : R} stroke={K} strokeWidth={4} /><path d={`M${g.x - g.r * 0.5} ${g.y - g.r * 0.28}q${g.r * 0.5} ${-g.r * 0.5} ${g.r} 0`} stroke={C} strokeWidth={3} fill="none" strokeLinecap="round" /></g>)}
      </g>
    </g>
  );
};

export const F207SorghumLino: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: C}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={Y} />
        {/* matahari di ufuk + cungkilan berombak memancar */}
        {Array.from({length: 15}, (_, i) => { const y = 40 + i * 44; let d = ''; for (let x = -200; x < 2100; x += 92) d += cut(x + (i % 2) * 46, y + Math.sin(x / 260 + i) * 12, 40 + ((x * 7 + i * 31) % 40 + 40) % 40, 5 + i * 0.25); return <path key={i} d={d} fill={C} transform={`translate(${wave(t, 1, i * 0.07) * 20} 0)`} opacity={0.85} />; })}
        <circle cx={985} cy={640} r={190} fill={C} /><circle cx={985} cy={640} r={166} fill={O} />
        {Array.from({length: 7}, (_, i) => <path key={i} d={cut(985 - 150 + i * 9, 560 + i * 26, 300 - i * 18, 6 + i)} fill={Y} />)}
        {/* rabung + akasia */}
        <path d="M0 720C200 690 360 712 560 700C800 684 1000 716 1240 698C1500 680 1700 716 1920 694V1080H0Z" fill={O} />
        <path d="M0 776C260 746 520 790 800 766C1100 742 1400 790 1920 754V1080H0Z" fill={R} />
        {Array.from({length: 90}, (_, i) => { const r = mulberry32(i + 7), x = r() * 1920, y = 740 + r() * 150; return <path key={i} d={cut(x, y, 50 + r() * 90, 4 + r() * 4)} fill={i % 3 ? K : Y} opacity={0.85} />; })}
        {[[760, 716, 1], [1210, 706, 0.66]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-7 4C-4 -40 -8 -66 -46 -102L-36 -108C-12 -88 0 -76 4 -60C10 -84 30 -98 58 -112L66 -104C30 -82 12 -56 9 4Z" fill={K} /><path d="M-128 -104C-110 -138 -60 -134 -40 -146C0 -168 60 -160 84 -140C120 -144 140 -118 132 -104C60 -94 -70 -94 -128 -104Z" fill={K} />{[-90, -40, 10, 60].map((q, j) => <path key={j} d={cut(q, -122 - (j % 2) * 8, 44, 6)} fill={O} />)}</g>)}
        {/* burung quelea */}
        <g transform={`translate(${-640 + t * 3200} 0)`}>
          {BIRDS.map((b, i) => { const f = Math.sin(TAU * (t * (14 + (i % 3)) + b.p)); return <g key={i} transform={`translate(${b.x} ${130 + b.y + wave(t, 3, b.p) * 14}) scale(${b.s})`}><path d="M-46 4C-24 -8 6 -14 28 -6L46 0L28 8C6 16 -20 14 -46 4Z" fill={K} /><path d={`M-10 -4C-24 ${-52 * f} -40 ${-70 * f} -56 ${-84 * f}C-20 ${-76 * f} 8 ${-46 * f} 14 -4Z`} fill={K} /><path d={`M-10 -2C-22 ${-40 * f} -32 ${-54 * f} -44 ${-66 * f}`} stroke={R} strokeWidth={5} fill="none" /><circle cx={30} cy={-3} r={2.6} fill={C} /></g>; })}
        </g>
        {[4, 5, 6, 1, 2, 0, 3].map((i) => <Stalk key={i} q={STALKS[i]} t={t} />)}
        <path d="M0 1080V1010C200 990 420 1034 640 1012C900 988 1200 1036 1500 1008C1700 992 1800 1016 1920 1004V1080Z" fill={K} />
        {Array.from({length: 34}, (_, i) => { const r = mulberry32(i + 70); return <path key={i} d={cut(r() * 1900, 1034 + r() * 40, 60 + r() * 60, 5)} fill={i % 2 ? O : R} />; })}
        {/* bintik dakwat tak rata */}
        {Array.from({length: 120}, (_, i) => { const r = mulberry32(i + 3000); return <circle key={i} cx={r() * W} cy={r() * H} r={1 + r() * 2.6} fill={C} opacity={0.55} />; })}
      </svg>
    </AbsoluteFill>
  );
};
