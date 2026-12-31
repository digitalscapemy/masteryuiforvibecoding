import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cukilan kayu biru: benteng pemecah ombak menahan gelombang besar, pelabuhan kecil berisi pelayan tetap tenang. */
const D = '#12305c', M = '#2f6ba8', L = '#8fc0dc', C = '#f3e9d2', R = mulberry32(273);
const ROCK = Array.from({length: 46}, (_, i) => { const r = Math.floor(i / 12), c = i % 12, n = 6 + Math.floor(R() * 3), s = 46 + R() * 16; return {x: 1010 + c * 34 - 180 + r * 9 + (r % 2) * 18, y: 640 + r * 74 + R() * 12, p: Array.from({length: n}, (_, k) => { const a = (k / n) * TAU + R() * 0.3; return [Math.cos(a) * s * (0.8 + R() * 0.3), Math.sin(a) * s * 0.78 * (0.8 + R() * 0.3)]; }), k: R()}; }).filter((q) => Math.abs(q.x - 1040) < 110 + (q.y - 600) * 0.5);
const CLD = Array.from({length: 9}, (_, i) => ({x: i * 230 + R() * 90, y: 90 + R() * 210, w: 180 + R() * 190, p: R()}));
const SPR = Array.from({length: 74}, () => ({a: -Math.PI * (0.2 + R() * 0.62), v: 260 + R() * 420, r: 5 + R() * 13, d: R() * 0.14, x: R()}));

export const Y273Breakwater: React.FC = () => {
  const t = (useT() + 0.22) % 1, c = (t * 2) % 1; // 2 ombak setiap loop
  const row = (y: number, amp: number, len: number, k: number, f: string, x1: number, ph: number, crest = true) => { const n = Math.ceil((x1 + 400) / len) + 1, sh = ((t * k + ph) % 1) * len; let d = `M-400 1100V${y}`; const foam: string[] = []; for (let i = 0; i < n; i++) { const x = -400 + i * len + sh - len; d += `L${x} ${y}C${x + len * 0.3} ${y} ${x + len * 0.42} ${y - amp} ${x + len * 0.74} ${y - amp}C${x + len * 0.92} ${y - amp} ${x + len * 0.98} ${y - amp * 0.55} ${x + len * 0.86} ${y - amp * 0.42}C${x + len * 0.84} ${y - amp * 0.7} ${x + len * 0.62} ${y - amp * 0.5} ${x + len} ${y}`; foam.push(`M${x + len * 0.34} ${y - amp * 0.4}C${x + len * 0.46} ${y - amp * 0.92} ${x + len * 0.6} ${y - amp * 0.98} ${x + len * 0.76} ${y - amp * 0.94}M${x + len * 0.3} ${y - amp * 0.1}C${x + len * 0.42} ${y - amp * 0.6} ${x + len * 0.52} ${y - amp * 0.7} ${x + len * 0.64} ${y - amp * 0.72}M${x + len * 0.36} ${y + 6}C${x + len * 0.44} ${y - amp * 0.3} ${x + len * 0.52} ${y - amp * 0.42} ${x + len * 0.6} ${y - amp * 0.46}`); } d += `L${x1 + 900} ${y}V1100Z`; return <g><path d={d} fill={f} stroke={D} strokeWidth={6} strokeLinejoin="round" />{crest ? <path d={foam.join('')} stroke={C} strokeWidth={7} fill="none" strokeLinecap="round" /> : null}</g>; };
  // ombak utama: tiba dan pecah pada c=0.5
  const wx = -560 + 1300 * Math.min(1, c / 0.52), rise = Math.min(1, c / 0.4), cr = Math.max(0, (c - 0.5) / 0.5), wh = 430 * (0.55 + 0.45 * rise) * (1 - Math.min(1, cr * 2.4)), wo = cr < 0.42;
  return (
    <AbsoluteFill style={{background: C}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="sea"><path d="M-10 -10H1060L1180 1090H-10Z" /></clipPath><clipPath id="hb"><path d="M1020 -10H1930V1090H1150Z" /></clipPath></defs>
        <rect width={W} height={H} fill={C} />
        <circle cx={1530} cy={250} r={120} fill="#d9633a" /><path d={Array.from({length: 8}, (_, i) => `M${1430 + i * 3} ${196 + i * 16}h${200 - Math.abs(i - 3) * 12}`).join('')} stroke={C} strokeWidth={4} />
        {CLD.map((q, i) => <g key={i} transform={`translate(${q.x + 34 * wave(t, 1, q.p)} ${q.y})`}><path d={`M0 0h${q.w}M${q.w * 0.18} 16h${q.w * 0.7}M${q.w * 0.06} -16h${q.w * 0.6}M${q.w * 0.36} 32h${q.w * 0.4}`} stroke={i % 3 ? L : D} strokeWidth={i % 3 ? 9 : 6} strokeLinecap="round" opacity={0.8} /></g>)}
        {/* laut kiri bergelora */}
        <g clipPath="url(#sea)">
          {row(700, 120, 430, 2, L, 1200, 0.2)}{row(790, 130, 380, 3, M, 1200, 0.6)}
          {wo ? <g transform={`translate(${wx} 0)`}><path d={`M-640 1100V900C-420 880 -200 ${860 - wh * 0.5} -40 ${840 - wh * 0.9}C80 ${830 - wh * 1.12} 240 ${830 - wh * 1.06} 280 ${850 - wh * 0.76}C300 ${860 - wh * 0.56} 250 ${860 - wh * 0.44} 214 ${860 - wh * 0.52}C226 ${850 - wh * 0.72} 160 ${850 - wh * 0.78} 110 ${850 - wh * 0.62}C50 ${860 - wh * 0.4} 90 860 330 890V1100Z`} fill={D} stroke={D} strokeWidth={7} strokeLinejoin="round" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-420 + i * 62} ${930 - i * 6}C${-260 + i * 56} ${880 - wh * 0.3} ${-130 + i * 44} ${850 - wh * (0.72 - i * 0.06)} ${60 + i * 26} ${850 - wh * (0.98 - i * 0.075)}`} stroke={i % 2 ? L : C} strokeWidth={9 - i * 0.6} fill="none" strokeLinecap="round" />)}{Array.from({length: 13}, (_, i) => { const a = -2.6 + (i / 12) * 3.5, x = 176 + Math.cos(a) * 118, y = 850 - wh * 0.8 + Math.sin(a) * wh * 0.27; return <path key={i} d={`M${x} ${y}q${16 * Math.cos(a)} ${-14 + 14 * Math.sin(a)} ${30 * Math.cos(a) + 6} ${20 * Math.sin(a) + 8 * wave(t, 6, i * 0.1)}q-10 6 -18 0`} fill={C} stroke={D} strokeWidth={5} strokeLinejoin="round" />; })}</g> : null}
          {row(920, 90, 330, 4, M, 1300, 0.1)}{row(1010, 70, 290, 5, D, 1300, 0.4)}
        </g>
        {/* pelabuhan tenang */}
        <g clipPath="url(#hb)"><path d="M980 850H1930V1090H980Z" fill={L} /><path d="M1240 850L1300 770L1420 740L1560 762L1720 720L1930 752V850Z" fill={M} stroke={D} strokeWidth={6} strokeLinejoin="round" /><path d={Array.from({length: 26}, (_, i) => `M${1300 + ((i * 71) % 600)} ${782 + ((i * 29) % 60)}l26 -8`).join('')} stroke={C} strokeWidth={5} strokeLinecap="round" />
          <path d="M1290 838H1880V880H1290Z" fill={C} stroke={D} strokeWidth={7} /><path d={Array.from({length: 11}, (_, i) => `M${1320 + i * 54} 880V930`).join('')} stroke={D} strokeWidth={13} />
          {[1340, 1480, 1620, 1760].map((x, i) => <g key={x}><path d={`M${x} 838V${640 - (i % 2) * 40}H${x + 96}V838Z`} fill={i % 2 ? M : D} stroke={D} strokeWidth={7} /><path d={`M${x + 76} 838V${640 - (i % 2) * 40}H${x + 96}V838Z`} fill={D} />{Array.from({length: 5}, (_, k) => <g key={k}><path d={`M${x + 14} ${672 - (i % 2) * 40 + k * 34}h40`} stroke={C} strokeWidth={8} /><circle cx={x + 68} cy={672 - (i % 2) * 40 + k * 34} r={5} fill={wave(t, 2 + ((i + k) % 3), k * 0.23) > -0.2 ? '#ffc25a' : C} /></g>)}</g>)}
          {Array.from({length: 15}, (_, i) => { const y = 950 + (i % 5) * 30, x = 1150 + ((i * 173) % 740) + 22 * wave(t, 1, i * 0.13); return <path key={i} d={`M${x} ${y}q26 -9 52 0t52 0`} stroke={i % 3 ? M : C} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
          <g transform={`translate(1290 ${962 + 6 * wave(t, 2)}) rotate(${2.4 * wave(t, 2, 0.2)})`}><path d="M-84 -14H84L58 24H-58Z" fill="#d9633a" stroke={D} strokeWidth={7} strokeLinejoin="round" /><path d="M-4 -14V-130" stroke={D} strokeWidth={8} /><path d="M6 -122L70 -34H6Z" fill={C} stroke={D} strokeWidth={6} strokeLinejoin="round" /><path d="M-14 -104L-62 -34H-14Z" fill={C} stroke={D} strokeWidth={6} strokeLinejoin="round" /></g></g>
        {/* benteng batu */}
        <g transform={`translate(${wo ? 0 : 0} 0)`}>{ROCK.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y})`}><path d={'M' + q.p.map((v) => v.map((n) => n.toFixed(0)).join(' ')).join('L') + 'Z'} fill={q.k > 0.5 ? C : '#d9cba8'} stroke={D} strokeWidth={8} strokeLinejoin="round" /><path d={`M8 26l22 -10M2 14l30 -14M14 34l14 -6`} stroke={D} strokeWidth={5} strokeLinecap="round" /></g>)}</g>
        {/* rumah api kecil di atas benteng */}
        <path d="M1000 620L1010 500H1070L1080 620Z" fill="#d9633a" stroke={D} strokeWidth={8} strokeLinejoin="round" /><path d="M1006 560H1074L1077 590H1003Z" fill={C} /><path d="M1002 500H1078V484H1002ZM1012 484V446H1068V484ZM1004 446L1040 414L1076 446Z" fill={C} stroke={D} strokeWidth={7} strokeLinejoin="round" /><rect x={1022} y={452} width={36} height={28} fill="#ffc25a" opacity={0.7 + 0.3 * wave(t, 4)} />
        {/* percikan */}
        {c > 0.5 ? SPR.map((s, i) => { const u = (cr - s.d) / (0.86 - s.d); if (u < 0 || u > 1) return null; const x = 960 + s.x * 90 + Math.cos(s.a) * s.v * u, y = 690 + Math.sin(s.a) * s.v * u * 1.5 + 560 * u * u; return <circle key={i} cx={x} cy={y} r={s.r * (1.25 - u) + 2} fill={i % 4 ? C : L} stroke={D} strokeWidth={5} />; }) : null}
        {c > 0.48 && cr < 0.6 ? <g transform={`translate(960 720) scale(${0.5 + cr * 1.4})`} opacity={1}>{[-150, -125, -100, -78, -54].map((a, i) => <path key={a} transform={`rotate(${a + 90})`} d={`M-26 0C-34 ${-120 * (1 - cr)} -14 ${-210 * (1 - cr * 1.4)} 0 ${-260 * Math.max(0, 1 - cr * 1.5)}C14 ${-210 * (1 - cr * 1.4)} 34 ${-120 * (1 - cr)} 26 0Z`} fill={i % 2 ? L : C} stroke={D} strokeWidth={6} strokeLinejoin="round" />)}</g> : null}
        {[0, 1, 2].map((i) => { const x = 330 + i * 90 + 60 * wave(t, 1, i * 0.2), y = 250 + i * 40, f = wave(t, 8, i * 0.3) * 13; return <path key={i} d={`M${x - 30} ${y - f}Q${x - 14} ${y - 8} ${x} ${y}Q${x + 14} ${y - 8} ${x + 30} ${y - f}`} stroke={D} strokeWidth={7} fill="none" strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
