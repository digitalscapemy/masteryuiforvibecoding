import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pop-art: pembakar roti melontar dua keping roti berjem dan bermentega, titik halftone dan bentuk Memphis. */
const K = '#1a1a2e', sm = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * (3 - 2 * x); };
const BR = 'M-112 110V-20C-150 -34 -156 -104 -100 -118C-50 -140 50 -140 100 -118C156 -104 150 -34 112 -20V110Q112 124 98 124H-98Q-112 124 -112 110Z';
const Toast: React.FC<{k: number}> = ({k}) => <g><path d={BR} fill="#c9702a" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d={BR} fill="#ffcf82" transform="scale(0.84) translate(0 2)" /><path d={BR} fill="url(#td)" transform="scale(0.84) translate(0 2)" opacity={0.6} />
  {k ? <g><path d="M-70 -66C-30 -96 60 -90 78 -56C96 -20 60 0 76 40C84 76 40 80 20 66C-10 50 -40 92 -68 70C-90 44 -52 10 -74 -14C-90 -36 -90 -50 -70 -66Z" fill="#ff2e63" stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d="M-48 -52C-34 -64 -12 -68 6 -66" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" /><circle cx={24} cy={-20} r={10} fill="#b8123f" /><circle cx={-20} cy={22} r={8} fill="#b8123f" /><circle cx={40} cy={34} r={7} fill="#b8123f" /></g>
    : <g><path d="M-44 -34L30 -50L54 22L-20 44Z" fill="#ffe93b" stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d="M-30 -26L22 -38" stroke="#fff" strokeWidth={8} strokeLinecap="round" /><path d="M-20 44C-24 66 -6 72 -2 54M20 34C20 74 44 74 40 28" fill="#ffe93b" stroke={K} strokeWidth={7} strokeLinejoin="round" /></g>}</g>;
const SH = Array.from({length: 24}, (_, i) => ({x: (i * 397) % 1900 + 10, y: (i * 233) % 820 + 40, k: i % 5, a: i * 47, c: ['#ff2e63', '#08d9d6', '#ffe93b', '#7b2ff7', '#ff8c2e'][(i * 3) % 5]})).filter((s) => Math.abs(s.x - 1180) > 420 || s.y < 60);

export const F467ToasterPop: React.FC = () => {
  const t = useT(), CX = 1180, q = (t * 3 + 0.4) % 1, up = q < 0.12 ? 0 : (q - 0.12) / 0.72, air = up > 0 && up < 1 ? 4 * up * (1 - up) : 0, hit = Math.exp(-(((q - 0.13) / 0.035) ** 2)) + 0.6 * Math.exp(-(((q - 0.86) / 0.03) ** 2)), sq = 1 - 0.07 * hit, lev = q < 0.12 ? sm(q / 0.02 < 1 ? 1 : 1) : q < 0.16 ? 1 - (q - 0.12) / 0.04 : q > 0.86 ? sm((q - 0.86) / 0.1) : 0;
  const T = [{x: -88, h: 415, r: -1, k: 1}, {x: 88, h: 350, r: 1, k: 0}];
  return (
    <AbsoluteFill style={{background: '#08d9d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="ht" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="7.5" cy="7.5" r="5" fill="#05b3b8" /><circle cx="22.5" cy="22.5" r="5" fill="#05b3b8" /></pattern><pattern id="td" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3.4" fill="#ee9f44" /><circle cx="17" cy="17" r="3.4" fill="#ee9f44" /></pattern><clipPath id="sl"><path d={`M0 -100H${W}V640H0Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="#1fe0dc" /><rect width={W} height={H} fill="url(#ht)" />
        {/* letupan */}
        <g transform={`translate(${CX} 460) rotate(${t * 40}) scale(${1 + 0.05 * hit})`}><path d={'M' + Array.from({length: 36}, (_, i) => { const a = (i / 36) * TAU, r = i % 2 ? 390 : 520; return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('L') + 'Z'} fill="#ffe93b" stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d={'M' + Array.from({length: 36}, (_, i) => { const a = (i / 36) * TAU, r = i % 2 ? 300 : 410; return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('L') + 'Z'} fill="#fff" /></g>
        {SH.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y + 14 * wave(t, 2, i * 0.17)}) rotate(${s.a + 30 * wave(t, 1, i * 0.23)})`} stroke={K} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">{s.k === 0 ? <path d="M0 -26L24 18H-24Z" fill={s.c} /> : s.k === 1 ? <circle r={20} fill={s.c} /> : s.k === 2 ? <path d="M-48 0L-28 -20L-8 0L12 -20L32 0L52 -20" fill="none" strokeWidth={9} /> : s.k === 3 ? <path d="M-8 -26H8V-8H26V8H8V26H-8V8H-26V-8H-8Z" fill={s.c} /> : <path d="M-28 0A28 28 0 0 1 28 0Z" fill={s.c} />}</g>)}
        <path d="M0 890H1920V1080H0Z" fill="#7b2ff7" /><path d="M0 890H1920" stroke={K} strokeWidth={10} />{Array.from({length: 14}, (_, i) => <path key={i} d={`M${i * 150 - 20} 1080L${i * 150 + 60} 900H${i * 150 + 120}L${i * 150 + 40} 1080Z`} fill="#9a5cff" />)}
        <ellipse cx={CX + 14} cy={944} rx={400} ry={26} fill={K} opacity={0.5} />
        {/* roti */}
        <g clipPath="url(#sl)">{T.map((r, i) => <g key={i}>{air > 0.12 && <g stroke={K} strokeWidth={9} strokeLinecap="round" opacity={Math.min(1, air * 1.6)}>{[-60, 0, 60].map((d) => <path key={d} d={`M${CX + r.x + d} ${600 - air * r.h + 170}V${600 - air * r.h + 210 + 60 * (1 - Math.abs(up * 2 - 1))}`} />)}</g>}<g transform={`translate(${CX + r.x * (1 + air * 0.9)} ${612 + 58 * (up <= 0 || up >= 1 ? lev : 0) - air * r.h}) rotate(${up > 0 && up < 1 ? r.r * 360 * sm(up) : 0}) scale(${air > 0.02 ? 1 : 0.98})`}><Toast k={r.k} /></g></g>)}</g>
        {/* badan pembakar roti */}
        <g transform={`translate(${CX} 930) scale(${1 + (1 - sq) * 0.7} ${sq}) translate(${-CX} -930)`} strokeLinejoin="round"><path d={`M${CX - 330} 900V720C${CX - 330} 650 ${CX - 290} 622 ${CX - 220} 622H${CX + 220}C${CX + 290} 622 ${CX + 330} 650 ${CX + 330} 720V900Q${CX + 330} 916 ${CX + 310} 916H${CX - 310}Q${CX - 330} 916 ${CX - 330} 900Z`} fill="#ff2e63" stroke={K} strokeWidth={12} /><path d={`M${CX - 330} 846H${CX + 330}V900Q${CX + 330} 916 ${CX + 310} 916H${CX - 310}Q${CX - 330} 916 ${CX - 330} 900Z`} fill="#c4123f" stroke={K} strokeWidth={10} /><path d={`M${CX - 236} 640H${CX + 236}`} stroke={K} strokeWidth={34} strokeLinecap="round" /><path d={`M${CX - 226} 641H${CX + 226}`} stroke="#ff8c2e" strokeWidth={10} strokeLinecap="round" opacity={0.5 + 0.4 * wave(t, 9)} /><path d={`M${CX - 290} 820V730C${CX - 290} 700 ${CX - 270} 684 ${CX - 246} 678`} stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" />
          <path d={`M${CX + 342} 690V850`} stroke={K} strokeWidth={14} strokeLinecap="round" /><rect x={CX + 318} y={694 + 110 * lev} width={74} height={38} rx={13} fill="#ffe93b" stroke={K} strokeWidth={9} />
          <circle cx={CX + 170} cy={764} r={46} fill="#fff" stroke={K} strokeWidth={9} /><path d="M0 4V-30" stroke={K} strokeWidth={10} strokeLinecap="round" transform={`translate(${CX + 170} 764) rotate(${q * 360})`} />
          <g transform={`translate(${CX - 60} 762)`}><path d="M0 52V-54M0 34L-28 10M0 34L28 10M0 4L-26 -20M0 4L26 -20M0 -26L-20 -46M0 -26L20 -46" stroke="#ffe93b" strokeWidth={13} strokeLinecap="round" /></g><rect x={CX - 270} y={914} width={90} height={26} rx={9} fill={K} /><rect x={CX + 180} y={914} width={90} height={26} rx={9} fill={K} /></g>
        {/* remah */}
        {Array.from({length: 14}, (_, i) => { const a = -Math.PI * (0.12 + 0.76 * (i / 13)), v = 260 + ((i * 71) % 190), s = up; return s > 0 && s < 1 && <rect key={i} x={-9} y={-9} width={18} height={18} rx={4} fill="#ffb347" stroke={K} strokeWidth={5} transform={`translate(${CX + Math.cos(a) * v * s} ${620 + Math.sin(a) * v * 1.7 * s + 560 * s * s}) rotate(${s * 400 + i * 30}) scale(${Math.min(1, (1 - s) * 4)})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
