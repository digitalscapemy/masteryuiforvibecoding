import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Meriam buluh gaya komik pop art: letusan bergerigi, cincin asap halftone dan garis laju. */
const K = '#1a1420', R = '#ef2f3c', Y = '#ffd51f', C = '#19b5e8', P = '#fff8e6', G = '#3fae4a';
const MX = 1010, MY = 520, ANG = -19;
const boom = (seed: number, n: number, r0: number, r1: number) => { const r = mulberry32(seed); return 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU, q = i % 2 ? r0 * (0.9 + r() * 0.2) : r1 * (0.78 + r() * 0.44); return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q * 0.86).toFixed(1)}`; }).join('L') + 'Z'; };
const B1 = boom(3, 15, 200, 330), B2 = boom(8, 13, 140, 226), B3 = boom(12, 11, 76, 132);
const puff = 'M-70 34C-108 30 -108 -14 -72 -18C-74 -58 -20 -72 0 -44C22 -78 78 -58 70 -20C110 -20 112 30 72 34C54 58 -48 60 -70 34Z';
const PF = (() => { const r = mulberry32(31); return Array.from({length: 11}, (_, i) => ({a: -1.25 + (i / 10) * 1.9 + (r() - 0.5) * 0.2, d: 320 + r() * 260, s: 0.6 + r() * 0.75, c: [P, Y, C, P][i % 4], q: r()})); })();
const DB = (() => { const r = mulberry32(6); return Array.from({length: 20}, (_, i) => ({a: -0.95 + r() * 1.5, d: 300 + r() * 520, s: 12 + r() * 20, k: i % 3, c: [R, Y, P, C][Math.floor(r() * 4)], q: r()})); })();
const st5 = 'M' + Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU - Math.PI / 2, q = i % 2 ? 0.44 : 1; return `${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join('L') + 'Z';

export const M479PopArtCannon: React.FC = () => {
  const t = (useT() + 0.075) % 1, u = (t * 2) % 1, f = u - 0.08;
  const s = f < 0 ? 0 : f < 0.05 ? 1.18 * (1 - (1 - f / 0.05) ** 3) : f < 0.42 ? 1 + 0.18 * Math.exp(-(f - 0.05) * 26) * Math.cos((f - 0.05) * 60) : Math.max(0, 1 - ((f - 0.42) / 0.12) ** 2), show = f > 0 && f < 0.54;
  const rec = f > 0 ? Math.exp(-f * 9) * Math.cos(f * 26) * 1.0 * Math.min(1, f * 60) : -0.12 * Math.sin((u / 0.08) * Math.PI), shake = f > 0 ? 9 * Math.exp(-f * 18) * Math.sin(f * 190) : 0;
  const rot = (t * 360) / 12;
  return (
    <AbsoluteFill style={{background: Y}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="hr" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={9} cy={9} r={5.4} fill={R} /></pattern><pattern id="ho" width={24} height={24} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={12} cy={12} r={6.6} fill="#ffa51f" /></pattern>
          <pattern id="hc" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={7} cy={7} r={3.7} fill={C} /></pattern><pattern id="hg" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={8} cy={8} r={4.4} fill="#1f7a35" /></pattern>
          <radialGradient id="mg" gradientUnits="userSpaceOnUse" cx={MX} cy={MY} r={1150}><stop offset="0" stopColor="#000" /><stop offset=".25" stopColor="#222" /><stop offset="1" stopColor="#fff" /></radialGradient><mask id="mk"><rect width={W} height={H} fill="url(#mg)" /></mask>
          <linearGradient id="bv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9e05a" /><stop offset=".5" stopColor="#6fc04a" /><stop offset="1" stopColor="#2f8a3e" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill={Y} />
        <g transform={`translate(${shake} ${shake * 0.6})`}>
          <g transform={`rotate(${rot} ${MX} ${MY})`}>{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30} ${MX} ${MY})`} d={`M${MX} ${MY}L${MX + 1700} ${MY - 215}V${MY + 215}Z`} fill="#ffe873" />)}</g>
          <rect x={-40} y={-40} width={W + 80} height={H + 80} fill="url(#ho)" mask="url(#mk)" />
          {/* awan komik */}
          {[[1690, 170, 1.3, 0], [240, 130, 1.0, 0.4]].map(([x, y, k, p], i) => <g key={i} transform={`translate(${x + 16 * wave(t, 1, p)} ${y}) scale(${k})`}><path d={puff} transform="translate(10 12)" fill={K} /><path d={puff} fill={P} stroke={K} strokeWidth={7} /><path d={puff} fill="url(#hc)" opacity={0.6} transform="translate(4 16) scale(.86 .6)" /></g>)}
          {/* tanah */}
          <path d={`M-40 900Q460 850 960 896T1960 880V1120H-40Z`} fill={G} stroke={K} strokeWidth={9} /><path d={`M-40 940Q460 890 960 936T1960 920V1120H-40Z`} fill="url(#hg)" />
          {Array.from({length: 13}, (_, i) => <path key={i} transform={`translate(${60 + i * 152} ${900 + (i % 3) * 40})`} d={`M-22 0Q-22 -30 ${-30 + 5 * wave(t, 2, i * 0.13)} -44Q-10 -28 -6 0ZM-8 0Q0 -40 ${4 + 6 * wave(t, 2, i * 0.13)} -64Q14 -34 10 0ZM8 0Q20 -26 ${34 + 5 * wave(t, 2, i * 0.13)} -38Q30 -16 24 0Z`} fill="#6fd05a" stroke={K} strokeWidth={5} strokeLinejoin="round" />)}
          {/* cincin gegaran */}
          {show && [0, 1, 2].map((k) => { const q = (f - k * 0.05) / 0.4; return q > 0 && q < 1 ? <circle key={k} cx={MX} cy={MY} r={120 + 760 * (1 - (1 - q) ** 2)} fill="none" stroke={k % 2 ? P : K} strokeWidth={26 * (1 - q)} opacity={0.9} /> : null; })}
          {show && PF.map((p, i) => { const q = Math.min(1, f / 0.5), e = 1 - (1 - q) ** 3, z = p.s * Math.min(1, q * 7) * (1 - Math.max(0, (q - 0.6) / 0.4) ** 2) * 1.2; return <g key={i} transform={`translate(${MX + Math.cos(p.a) * p.d * e} ${MY + Math.sin(p.a) * p.d * e - 50 * q}) rotate(${40 * (p.q - 0.5) * q}) scale(${z})`}><path d={puff} transform="translate(9 11)" fill={K} /><path d={puff} fill={p.c} stroke={K} strokeWidth={7 / Math.max(0.5, p.s)} />{p.c !== Y && <path d={puff} fill="url(#hr)" opacity={p.c === C ? 0.35 : 0.5} transform="translate(8 14) scale(.8 .62)" />}</g>; })}
          {show && <g transform={`translate(${MX + 60} ${MY - 20}) scale(${s})`}><path d={B1} transform="translate(16 18)" fill={K} /><path d={B1} fill={R} stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d={B2} fill={Y} stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d={B2} fill="url(#hr)" opacity={0.55} transform="scale(.94)" /><path d={B3} fill={P} stroke={K} strokeWidth={6} strokeLinejoin="round" /></g>}
          {show && DB.map((p, i) => { const q = f / 0.52, e = 1 - (1 - q) ** 2.4; return <g key={i} transform={`translate(${MX + Math.cos(p.a) * (120 + p.d * e)} ${MY + Math.sin(p.a) * (120 + p.d * e) + 300 * q * q}) rotate(${500 * q * (p.q - 0.5)}) scale(${p.s * Math.min(1, q * 8) * Math.min(1, (1 - q) * 5)})`}>{p.k ? <path d={st5} fill={p.c} stroke={K} strokeWidth={0.22} strokeLinejoin="round" /> : <circle r={0.7} fill={p.c} stroke={K} strokeWidth={0.22} />}</g>; })}
          {/* penyokong + buluh */}
          <ellipse cx={560} cy={934} rx={430} ry={26} fill={K} opacity={0.35} />
          <g stroke={K} strokeWidth={9} strokeLinejoin="round"><path d="M700 560L640 930H676L724 640L780 930H816L748 560Z" fill="#c9793a" /><path d="M640 800H812V828H634Z" fill="#e59a4f" /></g>
          <g transform={`translate(${-46 * rec} ${10 * rec}) rotate(${ANG + 4 * rec} 720 600)`} strokeLinejoin="round">
            <path d="M210 536H1010V664H210Z" fill="url(#bv)" stroke={K} strokeWidth={10} /><path d="M216 620H1006V658H216Z" fill="url(#hg)" opacity={0.75} />{[320, 520, 720, 900].map((x) => <g key={x}><path d={`M${x - 13} 526Q${x + 8} 600 ${x - 13} 674H${x + 13}Q${x + 34} 600 ${x + 13} 526Z`} fill="#a4d64f" stroke={K} strokeWidth={8} /></g>)}
            <path d="M240 560H480M560 560H690M760 560H870" stroke={P} strokeWidth={12} strokeLinecap="round" /><ellipse cx={1010} cy={600} rx={26} ry={66} fill="#2a5a2c" stroke={K} strokeWidth={10} /><ellipse cx={1012} cy={600} rx={13} ry={42} fill={K} /><path d="M210 536Q184 600 210 664Z" fill="#8fce4e" stroke={K} strokeWidth={10} />
            <path d="M676 520H768V680H676Z" fill={R} stroke={K} strokeWidth={8} /><path d="M676 552H768M676 584H768M676 616H768M676 648H768" stroke={K} strokeWidth={5} />
            <g transform="translate(380 530)"><ellipse rx={22} ry={9} fill={K} /><path d={`M0 0C${-20 + 8 * wave(t, 12)} -30 -14 -56 ${4 + 10 * wave(t, 10)} -92C20 -60 ${26 + 6 * wave(t, 14)} -34 0 0Z`} fill="#ff8a1f" stroke={K} strokeWidth={6} /><path d={`M0 -6C-8 -24 -4 -38 ${3 + 5 * wave(t, 10)} -54C10 -36 12 -22 0 -6Z`} fill={Y} /></g>
          </g>
        </g>
        <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke={K} strokeWidth={14} /><rect x={0} y={0} width={W} height={H} fill="none" stroke={P} strokeWidth={14} />
      </svg>
    </AbsoluteFill>
  );
};
