import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lukisan minyak dari atas: mangkuk loyang di halaman batu, kelopak mawar dan lilin terapung beredar. */
const CX = 690, CY = 545, RB = 430;
const R = mulberry32(515);
type Dab = Record<string, string>;
const dabs = (n: number, pos: () => [number, number, number], len: [number, number], cols: string[]) => { const o: Dab = {}; for (let i = 0; i < n; i++) { const [x, y, a] = pos(), l = len[0] + R() * (len[1] - len[0]), c = cols[Math.floor(R() * cols.length)], b = (R() - 0.5) * l * 0.4; o[c] = (o[c] ?? '') + `M${(x - Math.cos(a) * l / 2).toFixed(0)} ${(y - Math.sin(a) * l / 2).toFixed(0)}q${(Math.cos(a) * l / 2 - Math.sin(a) * b).toFixed(0)} ${(Math.sin(a) * l / 2 + Math.cos(a) * b).toFixed(0)} ${(Math.cos(a) * l).toFixed(0)} ${(Math.sin(a) * l).toFixed(0)}`; } return o; };
const STONE = dabs(1500, () => [R() * W, R() * H, R() * 0.7 - 0.35], [30, 110], ['#5c5648', '#6d6654', '#4b473d', '#7d755f', '#57574b', '#8c8268', '#413e38']);
const LIGHT = dabs(260, () => { const u = R(), v = R(); return [1080 + u * 760, 60 + v * 560 + u * 100, R() * 0.6 - 0.3]; }, [40, 110], ['#b59a68', '#a38b60', '#c6ab78', '#94815c']);
const RIM = dabs(620, () => { const a = R() * TAU, r = RB + 4 + R() * 54; return [CX + Math.cos(a) * r, CY + Math.sin(a) * r, a + Math.PI / 2]; }, [26, 80], ['#b9822c', '#d9a545', '#8c5a1c', '#e9c26a', '#a06c22', '#f6dd98']);
const WATER = dabs(560, () => { const a = R() * TAU, r = Math.sqrt(R()) * (RB - 14); return [CX + Math.cos(a) * r, CY + Math.sin(a) * r, a + Math.PI / 2]; }, [30, 100], ['#0f3b38', '#14504a', '#0b2d2f', '#1c6158', '#104642', '#0a2529']);
const GROUT: number[][] = [[0, 250, W, 215], [0, 560, W, 600], [0, 880, W, 850], [330, 0, 300, 250], [900, 0, 930, 235], [1500, 0, 1480, 222], [150, 252, 170, 565], [1250, 228, 1230, 585], [1720, 218, 1740, 596], [400, 570, 380, 872], [1420, 592, 1450, 858], [120, 880, 100, H], [1100, 868, 1120, H], [1650, 855, 1640, H]];
const Strokes: React.FC<{d: Dab; w: number; o?: number}> = ({d, w, o = 1}) => <g fill="none" strokeLinecap="round" opacity={o}>{Object.entries(d).map(([c, p], i) => <path key={c} d={p} stroke={c} strokeWidth={w * (0.8 + (i % 3) * 0.2)} />)}</g>;
const PET = Array.from({length: 46}, (_, i) => ({r: 90 + ((i * 73) % 300) + R() * 26, a: R() * TAU, k: 1, s: 0.55 + R() * 0.55, q: R() * 360, sp: R() > 0.5 ? 1 : -1, c: Math.floor(R() * 4), p: R()})).map((p) => ({...p, k: p.r < 210 ? 2 : 1}));
const PC = [['#c4204b', '#ee5d7c', '#7d0f2e'], ['#e0607f', '#ffa9b8', '#a33352'], ['#f2c0c4', '#fff0ee', '#c98a92'], ['#a5163c', '#d8436a', '#5f0a22']];
const Petal: React.FC<{c: number}> = ({c}) => <g strokeLinecap="round" fill="none"><path d="M4 44C-44 30 -48 -22 -10 -42C-2 -32 10 -32 18 -42C52 -20 46 30 4 44Z" fill={PC[c][0]} /><path d="M-22 -18C-26 4 -16 22 0 34" stroke={PC[c][1]} strokeWidth={13} /><path d="M2 -20C2 0 4 14 8 28" stroke={PC[c][0]} strokeWidth={10} /><path d="M26 -20C32 0 26 18 14 32" stroke={PC[c][2]} strokeWidth={10} opacity={0.8} /><path d="M-10 -36C-4 -28 10 -28 16 -36" stroke={PC[c][1]} strokeWidth={6} /></g>;
const CAN = [{r: 250, a: 0.4}, {r: 250, a: 0.4 + TAU / 3}, {r: 250, a: 0.4 + (2 * TAU) / 3}, {r: 0, a: 0}];
export const M419FloatingPetalsBowl: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffe6a0" stopOpacity={0.9} /><stop offset="0.25" stopColor="#ffb44d" stopOpacity={0.5} /><stop offset="1" stopColor="#ff9a3c" stopOpacity={0} /></radialGradient>
          <radialGradient id="dp" cx="0.5" cy="0.5" r="0.5"><stop offset="0.7" stopColor="#031414" stopOpacity={0} /><stop offset="1" stopColor="#031414" stopOpacity={0.75} /></radialGradient>
          <radialGradient id="vg" cx="0.5" cy="0.48" r="0.75"><stop offset="0.4" stopColor="#0b0906" stopOpacity={0} /><stop offset="1" stopColor="#0b0906" stopOpacity={0.72} /></radialGradient>
          <clipPath id="wc"><circle cx={CX} cy={CY} r={RB} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="#5c5648" /><Strokes d={STONE} w={17} /><Strokes d={LIGHT} w={18} o={0.75} />
        {GROUT.map(([a, b, c, d], i) => <g key={i} fill="none" strokeLinecap="round"><path d={`M${a} ${b}Q${(a + c) / 2 + 8} ${(b + d) / 2 + 9} ${c} ${d}`} stroke="#26231e" strokeWidth={13} opacity={0.8} /><path d={`M${a + 5} ${b + 9}Q${(a + c) / 2 + 13} ${(b + d) / 2 + 18} ${c + 5} ${d + 9}`} stroke="#9a8e70" strokeWidth={5} opacity={0.6} /></g>)}
        <circle cx={CX + 46} cy={CY + 58} r={RB + 66} fill="#120e09" opacity={0.35} /><circle cx={CX + 26} cy={CY + 34} r={RB + 64} fill="#120e09" opacity={0.4} />
        <circle cx={CX} cy={CY} r={RB + 60} fill="#a06c22" /><Strokes d={RIM} w={15} />
        <path d={`M${CX - 400} ${CY - 266}A480 480 0 0 1 ${CX - 60} ${CY - 476}`} stroke="#fff1c0" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.85} />
        {Array.from({length: 40}, (_, i) => <circle key={i} cx={CX + Math.cos((i * TAU) / 40) * (RB + 34)} cy={CY + Math.sin((i * TAU) / 40) * (RB + 34)} r={10} fill={i % 2 ? '#7a4d16' : '#f3d582'} />)}
        <g clipPath="url(#wc)">
          <circle cx={CX} cy={CY} r={RB} fill="#0f3b38" />
          <g transform={`rotate(${t * 360} ${CX} ${CY})`}><Strokes d={WATER} w={15} /></g>
          {[0, 1, 2, 3].map((i) => { const p = (t * 2 + i / 4) % 1; return <circle key={i} cx={CX} cy={CY} r={40 + p * 390} fill="none" stroke="#6fc2ae" strokeWidth={7} opacity={0.42 * Math.sin(Math.PI * p)} strokeDasharray="70 34 120 26" />; })}
          {PET.map((p, i) => { const a = p.a + TAU * p.k * t, x = CX + Math.cos(a) * p.r, y = CY + Math.sin(a) * p.r; return <g key={i} transform={`translate(${x} ${y})`}><g transform={`rotate(${p.q + p.sp * 360 * t + 14 * wave(t, 2, p.p)}) scale(${p.s})`}><path d="M4 44C-44 30 -48 -22 -10 -42C-2 -32 10 -32 18 -42C52 -20 46 30 4 44Z" fill="#020e0e" opacity={0.5} transform="translate(9 11)" /><Petal c={p.c} /></g></g>; })}
          {CAN.map((c, i) => {
            const a = c.a + TAU * t, x = CX + Math.cos(a) * c.r, y = CY + Math.sin(a) * c.r, f = 1 + 0.07 * wave(t, 7, i * 0.3) + 0.05 * wave(t, 11, i * 0.2);
            return <g key={i} transform={`translate(${x} ${y})`}><circle r={190 * f} fill="url(#gl)" opacity={0.7} /><circle r={58} cx={8} cy={11} fill="#020e0e" opacity={0.5} />{Array.from({length: 8}, (_, k) => <path key={k} d="M0 0C-28 -26 -22 -60 0 -74C22 -60 28 -26 0 0Z" fill={k % 2 ? '#f5d9c0' : '#ffeedd'} stroke="#c98f6d" strokeWidth={3} transform={`rotate(${k * 45 + t * 360 * (i % 2 ? -1 : 1)})`} />)}<circle r={33} fill="#e9a94e" /><circle r={26} fill="#ffdf9c" /><ellipse rx={11 * f} ry={15 * f} fill="#fff8da" transform={`rotate(${wave(t, 3, i * 0.2) * 25})`} /><path d="M-24 -12C-16 -24 -4 -28 8 -26" stroke="#fff6d2" strokeWidth={6} fill="none" strokeLinecap="round" /></g>;
          })}
          <circle cx={CX} cy={CY} r={RB} fill="url(#dp)" />
        </g>
        {/* bunga jatuh di batu */}
        {[[1260, 880, 1.2, 1, 40], [1390, 940, 0.9, 0, 160], [1310, 780, 0.8, 2, 250], [140, 960, 1, 0, 10]].map(([x, y, s, c, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, i * 0.25) * 6}) scale(${s})`}><ellipse rx={44} ry={40} cx={10} cy={14} fill="#120e09" opacity={0.4} /><Petal c={c} /></g>)}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
