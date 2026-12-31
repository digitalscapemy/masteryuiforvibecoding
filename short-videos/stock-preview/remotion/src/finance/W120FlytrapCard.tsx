import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: tumbuhan perangkap lalat menutup atas kad kredit, kemudian membuka semula. */
const r = mulberry32(71);
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const BLOT = Array.from({length: 15}, () => ({x: r() * W, y: r() * H, s: 150 + r() * 270, k: Math.floor(r() * 3), p: r()}));
const SPL = Array.from({length: 80}, () => ({x: r() * W, y: r() * H, s: 1 + r() ** 3 * 10, k: r()}));
const GRAIN = Array.from({length: 300}, () => ({x: r() * W, y: r() * H, l: 10 + r() * 30, o: r() * 0.07}));
/** Lapisan cat air: isi lut sinar berulang + tepi gelap. */
const Wash: React.FC<{d: string; c: string; e: string; o?: number}> = ({d, c, e, o = 0.62}) => <g><path d={d} fill={c} opacity={o} /><path d={d} fill={c} opacity={o * 0.5} transform="translate(5 4)" /><path d={d} fill="none" stroke={e} strokeWidth={4} opacity={0.65} strokeLinejoin="round" /><path d={d} fill="none" stroke={e} strokeWidth={11} opacity={0.14} strokeLinejoin="round" /></g>;

const Trap: React.FC<{o: number; t: number; big?: boolean}> = ({o, t, big}) => { // o = bukaan darjah tiap rahang
  const L = 330, teeth = (d: number) => Array.from({length: 10}, (_, i) => { const u = 0.1 + i * 0.095, x = L * u, y = -Math.sin(Math.PI * Math.min(1, u * 0.93 + 0.05)) * 132; const nx = 14 + i * 5, q = 66 + Math.sin(u * Math.PI) * 26; return <path key={i} d={`M${x - 9} ${y * 0.05}Q${x + nx * 0.3} ${q * 0.6} ${x + nx * 0.7 + wave(t, 2, i * 0.1) * 3} ${q}Q${x + nx * 0.6 + 8} ${q * 0.5} ${x + 11} ${y * 0.05}Z`} fill="#a9bb4e" stroke="#5a7022" strokeWidth={3} opacity={0.92} transform={d < 0 ? '' : ''} />; });
  const lobe = `M0 0C30 -120 120 -170 220 -140C300 -112 344 -50 ${L} 4C250 22 90 24 0 0Z`, inner = `M22 -4C50 -84 130 -122 214 -100C278 -82 312 -40 ${L - 14} 2C240 14 100 16 22 -4Z`;
  return (
    <g>
      <g transform={`rotate(${o})`}><g transform="scale(1 -1)">{teeth(1)}<Wash d={lobe} c="#8fae3e" e="#47611c" o={0.8} /><Wash d={inner} c="#e2577e" e="#97264b" o={0.75} />{[90, 150, 210, 265].map((x, i) => <circle key={i} cx={x} cy={-34 - (i % 2) * 30} r={7} fill="#97264b" opacity={0.5} />)}</g></g>
      {big && <g />}
      <g transform={`rotate(${-o})`}>{teeth(-1)}<Wash d={lobe} c="#9dbd48" e="#47611c" o={0.85} /><Wash d={inner} c="#f0799a" e="#a83358" o={0.8} />{[80, 130, 190, 250].map((x, i) => <g key={i}><circle cx={x} cy={-30 - (i % 2) * 34} r={8} fill="#a83358" opacity={0.55} /><path d={`M${x} ${-30 - (i % 2) * 34}l6 -26`} stroke="#a83358" strokeWidth={3} /></g>)}</g>
    </g>
  );
};

export const W120FlytrapCard: React.FC = () => {
  const t = useT(), cl = ss(0.3, 0.37, t) * (1 - ss(0.72, 0.96, t)), o = 47 * (1 - cl) + 9 + wave(t, 2) * 1.6 * (1 - cl), gulp = cl * wave(t, 6) * 1.6;
  const cardIn = ss(0.0, 0.26, t), vis = t < 0.36 ? 1 : 0, cy = -560 + 560 * cardIn;
  const HX = 640, HY = 520, sw = wave(t, 1) * 2.2;
  return (
    <AbsoluteFill style={{background: '#fbf7ec'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>{[['b0', '#cfe0a0'], ['b1', '#f7cbd2'], ['b2', '#fbe6b0']].map(([i, c]) => <radialGradient key={i} id={i}><stop offset="0" stopColor={c} stopOpacity=".55" /><stop offset=".72" stopColor={c} stopOpacity=".34" /><stop offset=".86" stopColor={c} stopOpacity=".46" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}</defs>
        <rect width={W} height={H} fill="#fbf7ec" />
        {BLOT.map((b, i) => <ellipse key={i} cx={b.x + wave(t, 1, b.p) * 14} cy={b.y} rx={b.s} ry={b.s * 0.75} fill={`url(#b${b.k})`} />)}
        {SPL.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.k > 0.5 ? '#9dbd48' : '#e98aa3'} opacity={0.35} />)}
        {/* daun latar */}
        {[[200, 1100, -34, 1.1], [380, 1110, -14, 1.3], [960, 1110, 20, 1.2], [1120, 1100, 42, 1], [80, 1080, -58, 0.8]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, i * 0.2) * 1.8}) scale(${s})`}><Wash d="M0 0C-70 -90 -84 -260 0 -400C84 -260 70 -90 0 0Z" c={i % 2 ? '#7f9f3c' : '#a8c25f'} e="#4d6722" o={0.5} /><path d="M0 -10V-370M0 -90l-40 -40M0 -90l40 -40M0 -170l-46 -44M0 -170l46 -44M0 -250l-36 -36M0 -250l36 -36" stroke="#4d6722" strokeWidth={4} opacity={0.4} fill="none" /></g>)}
        {/* perangkap kecil */}
        <path d="M560 1090C500 960 330 900 250 780" stroke="#7f9f3c" strokeWidth={26} fill="none" opacity={0.75} strokeLinecap="round" /><path d="M560 1090C500 960 330 900 250 780" stroke="#4d6722" strokeWidth={4} fill="none" opacity={0.6} />
        <g transform={`translate(256 800) rotate(${-124 + wave(t, 1, 0.3) * 3}) scale(.62)`}><Trap o={26 + wave(t, 1, 0.6) * 9} t={t} /></g>
        <path d="M640 1090C720 980 930 960 1060 870" stroke="#7f9f3c" strokeWidth={24} fill="none" opacity={0.75} strokeLinecap="round" /><path d="M640 1090C720 980 930 960 1060 870" stroke="#4d6722" strokeWidth={4} fill="none" opacity={0.6} />
        <g transform={`translate(1050 880) rotate(${-42 + wave(t, 1, 0.8) * 3}) scale(.6)`}><Trap o={30 + wave(t, 1, 0.1) * 11} t={t} /></g>
        {/* utama */}
        <g transform={`rotate(${sw} 600 1090)`}>
          <path d={`M600 1100C560 900 540 720 ${HX} ${HY}`} stroke="#8fae3e" strokeWidth={48} fill="none" opacity={0.8} strokeLinecap="round" /><path d={`M578 1100C540 900 520 720 ${HX - 18} ${HY + 10}M622 1100C584 900 566 740 ${HX + 20} ${HY + 20}`} stroke="#4d6722" strokeWidth={5} fill="none" opacity={0.6} />
          <g transform={`translate(${HX} ${HY}) rotate(-90) scale(1.28)`}>
            {/* rahang menghadap atas; kad jatuh di antara */}
            {(() => { const card = <g transform={`translate(${190 - cy * -1 * 0 - cy * 0.78} 0) rotate(${90 + (1 - cardIn) * 24}) scale(${1 - cl * 0.12})`} opacity={vis ? 1 : 0}><Wash d="M-112 -70H112V70H-112Z" c="#4aa3b8" e="#1d5a6b" o={0.85} /><path d="M-112 -42H112V-14H-112Z" fill="#1d5a6b" opacity={0.75} /><rect x={-88} y={8} width={44} height={32} fill="#f1c65b" opacity={0.95} /><path d="M20 26H88M20 46H70" stroke="#fff" strokeWidth={8} opacity={0.8} /></g>; return <>{card}<g transform={`translate(${gulp} 0) scale(${1 + gulp * 0.012})`}><Trap o={o} t={t} big /></g></>; })()}
          </g>
        </g>
        {t > 0.36 && t < 0.5 && Array.from({length: 9}, (_, i) => { const u = (t - 0.36) / 0.14, a = -Math.PI * (0.14 + i * 0.09); return <circle key={i} cx={HX + 10 + Math.cos(a) * (150 + u * 190)} cy={HY - 240 + Math.sin(a) * (130 + u * 150)} r={13 * (1 - u)} fill={i % 2 ? '#4aa3b8' : '#f1c65b'} opacity={0.75} />; })}
        {/* titis embun */}
        {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <ellipse key={i} cx={430 + i * 260} cy={780 + u * u * 300} rx={7} ry={11} fill="#7cc0cf" opacity={0.6 * Math.sin(Math.PI * u)} />; })}
        {GRAIN.map((g, i) => <path key={i} d={`M${g.x} ${g.y}h${g.l}`} stroke="#8a7a55" strokeWidth={1.4} opacity={g.o} />)}
        <circle r={0} cx={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
