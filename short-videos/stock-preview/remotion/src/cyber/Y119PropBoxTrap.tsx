import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cetakan ukiran kayu: peti kayu disangga ranting, surat sebagai umpan, tali menunggu ditarik. */
const K = '#24150b', C = '#f2dfb0', Y = '#e2a32b', R = '#b5432a';
const r0 = mulberry32(119);
const cut = (x0: number, y0: number, x1: number, y1: number, n: number, w: number, sd: number) => { const r = mulberry32(sd); return Array.from({length: n}, () => { const u = r(), v = r(), L = 30 + r() * 120, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * v; return `M${x} ${y}Q${x + L / 2} ${y - w} ${x + L} ${y}Q${x + L / 2} ${y + w} ${x} ${y}Z`; }).join(''); };
const GROUND = cut(-60, 800, 1900, 1070, 210, 6, 5), PLANK = cut(-300, -20, 220, 40, 9, 3.4, 9);
const BLADES = Array.from({length: 90}, (_, i) => ({x: r0() * W, y: 790 + r0() * 290, h: 40 + r0() * 90, p: r0(), i}));
const LEAF = Array.from({length: 11}, () => ({y: 160 + r0() * 720, p: r0(), k: 1 + Math.floor(r0() * 2), s: 0.7 + r0() * 0.7}));

export const Y119PropBoxTrap: React.FC = () => {
  const t = useT();
  const g = wave(t, 2) * 1.3 + wave(t, 5, 0.2) * 0.5, tug = wave(t, 6) * 5 * Math.max(0, wave(t, 1));
  return (
    <AbsoluteFill style={{background: C}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={C} />
        <circle cx={420} cy={360} r={170} fill={Y} />
        {Array.from({length: 48}, (_, i) => <path key={i} transform={`translate(420 360) rotate(${i * 7.5 + wave(t, 1) * 3.75})`} d={`M${200 + (i % 3) * 14} -5L${430 + (i % 4) * 90 + wave(t, 1, i * 0.25) * 24} 0L${200 + (i % 3) * 14} 5Z`} fill={Y} />)}
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${260 + Math.abs(i - 6) * 9} ${240 + i * 20}Q420 ${234 + i * 20} ${580 - Math.abs(i - 6) * 9} ${240 + i * 20}Q420 ${246 + i * 20} ${260 + Math.abs(i - 6) * 9} ${240 + i * 20}Z`} fill={C} opacity={0.75} />)}
        {/* bukit */}
        <path d="M0 700C260 560 520 620 760 680C1040 740 1340 560 1920 640V820H0Z" fill={K} />{Array.from({length: 30}, (_, i) => <path key={i} d={`M${i * 66} ${690 - Math.sin(i * 0.36 + 0.4) * 50}q26 40 14 96q-22 -44 -14 -96Z`} fill={C} />)}
        <path d="M0 770C500 730 1300 740 1920 780V1080H0Z" fill="#7c8a35" /><path d={GROUND} fill={K} /><path d="M0 770C500 730 1300 740 1920 780" stroke={K} strokeWidth={9} fill="none" />
        {/* bayang */}
        <path d="M960 900L1640 880L1790 960L1130 1000Z" fill={K} />
        {/* dalam peti */}
        <g transform={`rotate(${g} 1700 890)`}>
          <path d="M1000 480L1660 640L1716 880L1120 600Z" fill={K} />
        </g>
        {/* umpan */}
        <g transform={`translate(1240 860) rotate(-4)`}><path d="M-150 60L150 60L170 74L-130 76Z" fill={K} /><path d="M-140 -94H140V70H-140Z" fill="#fff6dc" stroke={K} strokeWidth={9} /><path d="M-140 -94L0 14L140 -94M-140 70L-26 -6M140 70L26 -6" stroke={K} strokeWidth={8} fill="none" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${30 + i * 12} 62L${132} ${-20 + i * 9}`} stroke={K} strokeWidth={3} />)}<circle cy={16} r={26} fill={R} stroke={K} strokeWidth={7} /></g>
        {/* peti: muka hadapan dan sisi */}
        <g transform={`rotate(${g} 1700 890)`} strokeLinejoin="round">
          <path d="M1130 250L1760 330L1710 880L1010 500Z" fill={K} />
          {[0, 1, 2, 3].map((i) => { const a = i / 4, b = (i + 0.92) / 4, p = (u: number, l: boolean) => (l ? [1130 - 120 * u, 250 + 250 * u] : [1760 - 50 * u, 330 + 550 * u]); const [q, w, e, r] = [p(a, true), p(a, false), p(b, false), p(b, true)]; return <g key={i}><path d={`M${q}L${w}L${e}L${r}Z`} fill={i % 2 ? '#c98a3a' : '#d99a45'} stroke={K} strokeWidth={9} />{[0.2, 0.4, 0.6, 0.8].map((v, k) => { const y0 = q[1] + (r[1] - q[1]) * v, y1 = w[1] + (e[1] - w[1]) * v, x0 = q[0] + (r[0] - q[0]) * v; return <path key={k} d={`M${x0 + 40 + k * 60} ${y0 + (y1 - y0) * (0.08 + k * 0.1)}L${x0 + 330 + (k % 2) * 170} ${y0 + (y1 - y0) * (0.52 + (k % 2) * 0.26)}`} stroke={K} strokeWidth={3.5 + (k % 2) * 2} strokeLinecap="round" />; })}</g>; })}
          <path d="M1190 244L1070 512L1130 545L1262 254Z" fill="#b87a30" stroke={K} strokeWidth={9} /><path d="M1620 312L1560 800L1640 842L1710 324Z" fill="#b87a30" stroke={K} strokeWidth={9} />
          {[[1210, 280], [1110, 500], [1660, 370], [1610, 780]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={13} fill={K} /><circle cx={x - 3} cy={y - 3} r={4} fill={C} /></g>)}
          <path d="M1130 250L1300 170L1880 232L1760 330Z" fill="#edbb62" stroke={K} strokeWidth={9} /><path d="M1186 224L1810 290M1240 198L1846 260" stroke={K} strokeWidth={6} /><path d="M1760 330L1880 232L1850 740L1710 880Z" fill="#8a5520" stroke={K} strokeWidth={9} />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={i} d={`M${1766 - i * 4} ${370 + i * 54}L${1862 - i * 3} ${290 + i * 50}`} stroke={K} strokeWidth={i % 2 ? 9 : 4} />)}
        </g>
        {/* ranting */}
        <g transform={`rotate(${g * 0.6} 1040 960)`}><path d={`M1022 966L1036 ${506 + g * 9}L1062 ${510 + g * 9}L1060 966Z`} fill="#b87a30" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d="M1046 760L1096 716M1040 640L1000 604" stroke={K} strokeWidth={15} strokeLinecap="round" />{[560, 620, 700, 790, 850, 910].map((y) => <path key={y} d={`M1034 ${y}q14 8 6 30`} stroke={K} strokeWidth={4} fill="none" />)}
          {[0, 1, 2].map((i) => <path key={i} d={`M1018 ${908 + i * 13}Q1042 ${918 + i * 13} 1066 ${906 + i * 13}`} stroke={C} strokeWidth={8} fill="none" />)}</g>
        <path d={`M1022 922C${820} ${950 + tug * 3} ${420} ${900 + tug * 4} -20 ${944 + tug}`} stroke={K} strokeWidth={14} fill="none" /><path d={`M1022 922C${820} ${950 + tug * 3} ${420} ${900 + tug * 4} -20 ${944 + tug}`} stroke={C} strokeWidth={6} fill="none" strokeDasharray="16 8" />
        {BLADES.map((b) => { const s = wave(t, 2, b.p * 0.2 - b.x / 1900) * 16; return b.x > 1080 && b.x < 1420 && b.y > 830 ? null : <path key={b.i} d={`M${b.x - 7} ${b.y}Q${b.x} ${b.y - b.h * 0.6} ${b.x + s} ${b.y - b.h}Q${b.x + 9} ${b.y - b.h * 0.5} ${b.x + 8} ${b.y}Z`} fill={b.i % 3 ? K : '#a9b04a'} stroke={K} strokeWidth={b.i % 3 ? 0 : 4} />; })}
        {LEAF.map((l, i) => { const u = (t * l.k + l.p) % 1; return <g key={i} transform={`translate(${-80 + u * 2080} ${l.y + Math.sin(TAU * (u * 2 + l.p)) * 60}) rotate(${u * 720 + i * 50}) scale(${l.s})`}><path d="M-42 0C-20 -28 20 -28 44 0C20 28 -20 28 -42 0Z" fill={i % 2 ? R : Y} stroke={K} strokeWidth={6} /><path d="M-58 0H30M-14 0L0 -13M4 0L18 -12M-14 0L0 13M4 0L18 12" stroke={K} strokeWidth={5} /></g>; })}
        <path fillRule="evenodd" d={`M0 0H${W}V${H}H0ZM34 30L${W - 30} 36L${W - 36} ${H - 32}L30 ${H - 36}Z`} fill={K} />
      </svg>
    </AbsoluteFill>
  );
};
