import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Panel jati berukir timbul; arah cahaya berpusing satu pusingan jadi bayang ukiran beralih, pahat menolak tatal di satu alur. */
const VINE = 'M-40 1010C120 960 220 860 210 730C200 610 80 590 66 690C56 770 150 800 178 742M210 760C330 760 470 690 480 540C488 400 350 350 312 450C284 530 372 584 420 528M478 560C600 580 760 520 780 370C796 240 660 170 606 270C566 350 650 416 708 362M782 400C880 410 980 340 1000 220C1016 120 920 40 850 100C800 150 850 220 906 196';
const LV: [number, number, number, number][] = [[205, 820, 150, 1.15], [120, 960, 200, 0.95], [330, 742, 200, 1.2], [250, 640, -60, 0.9], [470, 640, 130, 1.25], [560, 566, 190, 0.95], [500, 470, -40, 1.0], [640, 540, 170, 1.15], [770, 460, 120, 1.2], [860, 400, 190, 0.95], [790, 290, -40, 1.0], [960, 320, 130, 1.15], [1000, 190, 20, 1.05], [390, 330, -95, 0.95], [690, 150, -90, 0.95], [70, 580, -100, 1.0], [560, 240, -140, 0.8], [280, 420, -150, 0.8]];
const FL: [number, number, number][] = [[118, 716, 0.62], [366, 486, 0.72], [658, 312, 0.74], [880, 146, 0.6]];
const LEAF = 'M0 0C-30 -14 -52 -40 -46 -74C-62 -80 -64 -104 -44 -118C-50 -140 -30 -164 0 -190C30 -164 50 -140 44 -118C64 -104 62 -80 46 -74C52 -40 30 -14 0 0Z';
const GRAIN = (() => { const r = mulberry32(6); return Array.from({length: 46}, (_, i) => { const y = (i / 46) * H * 1.1 - 40, a = 8 + r() * 26; return {d: `M-20 ${y}C400 ${y + a} 700 ${y - a} 1100 ${y + a * 0.6}S1700 ${y - a} 1960 ${y + a}`, w: 1 + r() * 6, o: 0.06 + r() * 0.16, c: r() > 0.4 ? '#2a1005' : '#d58a4a'}; }); })();
const MOTE = (() => { const r = mulberry32(16); return Array.from({length: 60}, () => ({x: r() * W, y: r() * H, s: 1.5 + r() * 3.5, p: r(), k: 1 + Math.floor(r() * 2)})); })();
const PET = 'M0 -20C-40 -44 -46 -92 0 -124C46 -92 40 -44 0 -20Z';

export const M158CarvedPanel: React.FC = () => {
  const t = useT(), a = TAU * t - 2.2, lx = Math.cos(a) * 11, ly = Math.sin(a) * 9 - 3;
  const Rel: React.FC<{children: (c: string, o?: number) => React.ReactNode; d?: number}> = ({children, d = 1}) => <><g transform={`translate(${-lx * 1.9 * d} ${-ly * 1.9 * d})`} opacity={0.5}>{children('#160702')}</g><g transform={`translate(${lx * 0.55 * d} ${ly * 0.55 * d})`}>{children('#f3b877')}</g><g transform={`translate(${-lx * 0.35 * d} ${-ly * 0.35 * d})`}>{children('#5e2c12')}</g>{children('url(#wf)')}</>;
  const cut = 0.5 - 0.5 * Math.cos(TAU * t * 2), gx = 1010 - cut * 150, gy = 720 - cut * 60;
  return (
    <AbsoluteFill style={{background: '#4a2210'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7a3f1d" /><stop offset="0.5" stopColor="#5d2b12" /><stop offset="1" stopColor="#371607" /></linearGradient>
          <linearGradient id="wf" gradientUnits="userSpaceOnUse" x1="0" y1="-200" x2="0" y2="0"><stop offset="0" stopColor="#c67a3c" /><stop offset="1" stopColor="#a35a28" /></linearGradient>
          <radialGradient id="li" gradientUnits="userSpaceOnUse" cx={W * 0.42 + Math.cos(a) * 820} cy={H / 2 + Math.sin(a) * 480} r={1250}><stop offset="0" stopColor="#ffd08a" stopOpacity="0.5" /><stop offset="0.5" stopColor="#ff9d4a" stopOpacity="0.1" /><stop offset="1" stopColor="#0c0301" stopOpacity="0.55" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3f5f4" /><stop offset="0.5" stopColor="#9aa3a6" /><stop offset="1" stopColor="#4e5659" /></linearGradient>
          <linearGradient id="hd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0c07a" /><stop offset="0.5" stopColor="#c0813c" /><stop offset="1" stopColor="#6b3d16" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{GRAIN.map((g, i) => <path key={i} d={g.d} stroke={g.c} strokeWidth={g.w} strokeOpacity={g.o} fill="none" />)}
        {/* bingkai tali */}
        <Rel d={0.7}>{(c) => <path d={`M1240 -20C1200 200 1160 420 1010 600S560 900 420 1100`} stroke={c === 'url(#wf)' ? '#a8602c' : c} strokeWidth={26} fill="none" />}</Rel>
        <Rel d={0.35}>{(c) => <>{Array.from({length: 34}, (_, i) => { const p = i / 33, q = 1 - p; const x = q * q * q * 1240 + 3 * q * q * p * 1150 + 3 * q * p * p * 960 + p * p * p * 420, y = -20 * q * q * q + 3 * q * q * p * 330 + 3 * q * p * p * 860 + p * p * p * 1100; return <circle key={i} cx={x} cy={y} r={7} fill={c === 'url(#wf)' ? '#d08a48' : c} />; })}</>}</Rel>
        <Rel>{(c) => <path d={VINE} stroke={c === 'url(#wf)' ? '#b46b32' : c} strokeWidth={30} fill="none" strokeLinecap="round" />}</Rel>
        <Rel d={0.3}>{(c) => <path d={VINE} stroke={c === 'url(#wf)' ? '#8d4c20' : c} strokeWidth={6} fill="none" strokeLinecap="round" />}</Rel>
        {LV.map(([x, y, r, s], i) => { const q = (r * Math.PI) / 180, L = (k: number) => { const dx = lx * k, dy = ly * k; return `${(dx * Math.cos(-q) - dy * Math.sin(-q)) / s} ${(dx * Math.sin(-q) + dy * Math.cos(-q)) / s}`; }; return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
            <path d={LEAF} transform={`translate(${L(-2)})`} fill="#160702" opacity={0.5} /><path d={LEAF} transform={`translate(${L(0.55)})`} fill="#f6bf80" /><path d={LEAF} transform={`translate(${L(-0.4)})`} fill="#592910" /><path d={LEAF} fill="url(#wf)" />
            {[0.5, -0.4].map((k, j) => <path key={j} transform={`translate(${L(-k * 0.6)})`} d="M0 -8C-4 -70 4 -120 0 -168M0 -50L-26 -76M0 -50L26 -76M0 -92L-26 -114M0 -92L26 -114" stroke={j ? '#eab072' : '#552610'} strokeWidth={6} fill="none" strokeLinecap="round" />)}
          </g>); })}
        {FL.map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          {[0, 22.5].map((o, k) => <g key={k} transform={`scale(${1 - k * 0.3})`}>{Array.from({length: 8}, (_, j) => <path key={j} transform={`translate(${-lx * 1.6} ${-ly * 1.6}) rotate(${j * 45 + o})`} d={PET} fill="#160702" opacity={0.35} />)}{Array.from({length: 8}, (_, j) => <g key={j}><path transform={`translate(${lx * 0.6} ${ly * 0.6}) rotate(${j * 45 + o})`} d={PET} fill="#f6bf80" /><path transform={`translate(${-lx * 0.4} ${-ly * 0.4}) rotate(${j * 45 + o})`} d={PET} fill="#592910" /><path transform={`rotate(${j * 45 + o})`} d={PET} fill={k ? '#c98042' : '#b1662e'} /></g>)}</g>)}
          <circle cx={-lx} cy={-ly} r={24} fill="#160702" opacity={0.6} /><circle r={23} fill="#d9944f" /><circle cx={lx * 0.7} cy={ly * 0.7} r={10} fill="#ffd9a4" />
        </g>)}
        {/* pahat + tatal */}
        <path d={`M${gx} ${gy}L1062 742`} stroke="#d99a58" strokeWidth={24} strokeLinecap="round" opacity={0.75} /><path d={`M${gx} ${gy + 6}L1062 748`} stroke="#371607" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
        <g transform={`translate(${gx} ${gy}) rotate(22)`}>
          <path d="M20 40L800 90V150L20 70Z" fill="#0c0301" opacity={0.45} transform={`translate(${-lx * 2} ${20 - ly})`} />
          <path d={`M0 0C-${20 + cut * 26} -${30 + cut * 20} -${50 + cut * 30} -10 -${36 + cut * 16} 16C-${26 + cut * 8} 32 -10 22 -14 6`} stroke="#eab778" strokeWidth={13} fill="none" strokeLinecap="round" />
          <path d="M-6 -14C30 -20 120 -18 260 -16V16C120 18 30 22 -6 16C6 6 6 -4 -6 -14Z" fill="url(#st)" /><path d="M10 -6H256" stroke="#fff" strokeWidth={3} opacity={0.7} /><rect x={250} y={-26} width={30} height={52} rx={5} fill="#c9973c" /><path d="M278 -26C360 -46 520 -46 640 -34C664 -30 664 30 640 34C520 46 360 46 278 26Z" fill="url(#hd)" />
        </g>
        <rect width={W} height={H} fill="url(#li)" />
        {MOTE.map((m, i) => <circle key={i} cx={m.x + wave(t, m.k, m.p) * 30} cy={m.y + wave(t, 1, m.p * 3) * 24} r={m.s} fill="#ffdca6" opacity={0.18 + 0.16 * wave(t, m.k, m.p * 5)} />)}
      </svg>
    </AbsoluteFill>
  );
};
