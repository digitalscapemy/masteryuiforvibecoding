// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const STD = '15 12';
/** bukit kain felt dengan menara radio: gelombang felt keluar, biri-biri. */
export const Z0990FeltRadioHill: React.FC = () => {
  const t = useT();
  const Sh = ({x, y, s, p, f = 1}) => { const g = Math.max(0, wave(t, 1, p)); return <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`}><ellipse cy={46} rx={66} ry={9} fill="#2a5a2c" opacity={0.35} />{[-34, -14, 18, 36].map((d) => <rect key={d} x={d} y={14} width={10} height={34} rx={4} fill="#4a3f4c" />)}<path d="M-64 0a22 22 0 0 1 12 -32a26 26 0 0 1 44 -14a26 26 0 0 1 44 6a24 24 0 0 1 26 34a22 22 0 0 1 -18 28h-88a22 22 0 0 1 -20 -22Z" fill="#fff8ea" stroke="#d8ccb8" strokeWidth={4} strokeDasharray="9 7" />{[[-30, -14], [0, -22], [26, -8], [-8, 4]].map(([a, b]) => <path key={a} d={`M${a} ${b}q9 -12 16 0q-8 10 -10 0`} stroke="#d8ccb8" strokeWidth={4} fill="none" />)}<g transform={`translate(66 -14) rotate(${46 * g})`}><path d="M-10 -14Q20 -26 34 0Q34 20 14 20Q-8 18 -10 -14Z" fill="#4a3f4c" /><ellipse cx={-6} cy={-12} rx={14} ry={6} fill="#4a3f4c" transform="rotate(24)" /><circle cx={14} cy={-3} r={4} fill="#fff" /></g></g>; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><filter id="sd" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="9" stdDeviation="6" floodColor="#2a3a4a" floodOpacity="0.35" /></filter><pattern id="fb" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M2 5l7 3M15 3l-4 7M20 14l5 4M6 18l8 -2M14 22l3 -5" stroke="#fff" strokeWidth="1.5" opacity="0.2" /><path d="M9 12l6 2M21 7l-3 5M3 23l6 1" stroke="#000" strokeWidth="1.5" opacity="0.1" /></pattern></defs>
        <rect width={W} height={H} fill="#8fd0e0" /><circle cx={330} cy={240} r={92} fill="#ffc95a" filter="url(#sd)" /><circle cx={330} cy={240} r={78} fill="none" stroke="#fff3c8" strokeWidth={5} strokeDasharray={STD} />{rg(12, (i) => <rect key={i} x={-12} y={-150} width={24} height={40} rx={10} fill="#ffb03a" transform={`translate(330 240) rotate(${i * 30 + t * 30})`} />)}
        {rg(4, (i) => { const k = fr(t + i / 4), x = -240 + 2400 * k; return <g key={i} transform={`translate(${x} ${[170, 330, 110, 420][i]}) scale(${[1, 0.7, 0.8, 0.6][i]})`}><path d="M-130 40a44 44 0 0 1 8 -86a66 66 0 0 1 120 -20a56 56 0 0 1 90 34a38 38 0 0 1 6 72Z" fill="#6fa8b8" opacity={0.4} transform="translate(4 13)" /><path d="M-130 40a44 44 0 0 1 8 -86a66 66 0 0 1 120 -20a56 56 0 0 1 90 34a38 38 0 0 1 6 72Z" fill="#fff" /><path d="M-118 26a32 32 0 0 1 8 -58a56 56 0 0 1 102 -18a46 46 0 0 1 76 28a28 28 0 0 1 4 48Z" fill="none" stroke="#c4dce4" strokeWidth={5} strokeDasharray={STD} /></g>; })}
        {/* gelombang felt */}{rg(5, (i) => { const k = fr(t * 2 + i / 5), r = 50 + 470 * k; return <g key={i} opacity={ss(0, 0.08, k) * (1 - ss(0.6, 1, k))}>{[-1, 1].map((s) => <g key={s}><path d={`M${1200 + s * r * 0.82} ${372 - r * 0.57}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${1200 + s * r * 0.82} ${372 + r * 0.57}`} fill="none" stroke={['#ff8a4a', '#ff6f6f', '#ffc04a', '#ff8a4a', '#ff6f6f'][i]} strokeWidth={30} strokeLinecap="round" /><path d={`M${1200 + s * r * 0.82} ${372 - r * 0.57}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${1200 + s * r * 0.82} ${372 + r * 0.57}`} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray={STD} opacity={0.8} /></g>)}</g>; })}
        {[['M-20 760Q300 560 700 700T1400 660T1940 640V1100H-20Z', '#5aa86a'], ['M-20 860Q260 720 620 800Q900 860 1200 700Q1500 800 1940 760V1100H-20Z', '#7cc25a']].map(([d, k], i) => <g key={i}><path d={d} fill={k} filter="url(#sd)" /><path d={d} fill="none" stroke="#f0ffd8" strokeWidth={5} strokeDasharray={STD} transform="translate(0 20)" opacity={0.8} /></g>)}
        {/* menara */}<g filter="url(#sd)"><path d="M1200 380L1110 740M1200 380L1290 740" stroke="#f2ead8" strokeWidth={22} strokeLinecap="round" /><path d="M1180 470H1220M1160 550H1240M1140 630H1260M1180 470L1240 550M1220 470L1160 550M1160 550L1260 630M1240 550L1140 630M1140 630L1284 712M1260 630L1116 712" stroke="#e0603c" strokeWidth={13} strokeLinecap="round" /><circle cx={1200} cy={372} r={34} fill="#e0603c" /></g><circle cx={1200} cy={372} r={22} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="8 7" /><circle cx={1200} cy={372} r={11 + 5 * wave(t, 4)} fill="#ffe27a" />
        <Sh x={520} y={752} s={0.8} p={0.1} /><Sh x={840} y={776} s={0.7} p={0.5} f={-1} /><Sh x={1560} y={722} s={0.85} p={0.8} f={-1} />
        <path d="M-20 980Q400 840 900 930T1940 890V1100H-20Z" fill="#9bd66a" filter="url(#sd)" /><path d="M-20 1000Q400 860 900 950T1940 910" fill="none" stroke="#f0ffd8" strokeWidth={5} strokeDasharray={STD} /><Sh x={330} y={890} s={1.25} p={0.3} /><Sh x={1660} y={900} s={1.15} p={0.65} f={-1} /><Sh x={1040} y={936} s={1} p={0.95} />
        {[[130, 900, 1], [700, 905, 0.9], [1830, 880, 1.1], [1400, 905, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${2.5 * wave(t, 1, i * 0.3)})`}><rect x={-9} y={-50} width={18} height={70} rx={6} fill="#9c6a44" />{[0, 1, 2].map((j) => <g key={j}><path d={`M0 ${-190 + j * 46}L${40 + j * 14} ${-110 + j * 46}H${-40 - j * 14}Z`} fill={['#2f8a6a', '#37996f', '#2a7a5e'][j]} /><path d={`M${-30 - j * 14} ${-118 + j * 46}H${30 + j * 14}`} stroke="#c8f0d8" strokeWidth={4} strokeDasharray="9 8" /></g>)}</g>)}
        {rg(20, (i) => { const x = 40 + i * 98, y = 1000 + 50 * hs(i, 3); return <g key={i} transform={`translate(${x} ${y}) rotate(${8 * wave(t, 2, hs(i, 4))})`}>{rg(5, (j) => <circle key={j} cx={11 * Math.cos(j * TAU / 5)} cy={11 * Math.sin(j * TAU / 5)} r={9} fill={['#ff8fa8', '#fff', '#ffb04a'][i % 3]} />)}<circle r={7} fill="#ffe27a" /></g>; })}<rect width={W} height={H} fill="url(#fb)" />
      </svg>
    </AbsoluteFill>
  );
};
