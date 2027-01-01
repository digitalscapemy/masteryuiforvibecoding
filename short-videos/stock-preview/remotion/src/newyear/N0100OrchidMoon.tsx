import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {Svg} from './kit0104';
/** Siluet berlapis: tangkai orkid melengkung di hadapan bulan besar, rama-rama cahaya. */
const ST = [{p: [[1180, 1120], [1220, 760], [1330, 430], [1010, 300]], n: 8, s: 1}, {p: [[1290, 1120], [1390, 820], [1660, 620], [1560, 500]], n: 6, s: 0.82}, {p: [[1120, 1120], [1040, 900], [820, 760], [700, 720]], n: 5, s: 0.7}];
const bz = (P: number[][], u: number) => { const v = 1 - u, b = [v ** 3, 3 * v * v * u, 3 * v * u * u, u ** 3]; return [0, 1].map((k) => P.reduce((s, p, i) => s + p[k] * b[i], 0)); };
export const N0100OrchidMoon: React.FC = () => {
  const t = useT();
  const orchid = (k: number) => <g><path d="M0 -4C-20 -34 -18 -76 0 -92C18 -76 20 -34 0 -4Z" fill="#e26bb0" /><path d="M0 0C-34 12 -62 50 -58 80C-28 80 -6 42 0 0Z" fill="#d1559f" /><path d="M0 0C34 12 62 50 58 80C28 80 6 42 0 0Z" fill="#d1559f" /><path d="M0 -4C-22 -58 -84 -66 -102 -30C-106 6 -50 26 0 2Z" fill="#f58cc7" /><path d="M0 -4C22 -58 84 -66 102 -30C106 6 50 26 0 2Z" fill="#f58cc7" /><path d="M-90 -28Q-40 -30 -8 -2M90 -28Q40 -30 8 -2M-76 -8Q-40 -6 -8 0M76 -8Q40 -6 8 0M0 -80V-14" stroke="#c23f8c" strokeWidth={2.6} fill="none" /><path d="M0 2C-26 6 -30 34 -12 46Q0 66 12 46C30 34 26 6 0 2Z" fill="#8f1d5e" /><path d="M-9 20Q0 30 9 20" stroke="#ffd25a" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cy={2} r={8} fill="#ffe7f4" /></g>;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#1a1040,#3b1d5e 55%,#6b2a68)'}}>
      <Svg>
        <defs><radialGradient id="om" cx="0.42" cy="0.38" r="0.75"><stop offset="0" stopColor="#fffdf2" /><stop offset="0.7" stopColor="#efe6f2" /><stop offset="1" stopColor="#c9b6dc" /></radialGradient><radialGradient id="og"><stop offset="0.55" stopColor="#f4dcff" stopOpacity="0.5" /><stop offset="1" stopColor="#f4dcff" stopOpacity="0" /></radialGradient></defs>
        {Array.from({length: 120}, (_, i) => <circle key={i} cx={(i * 353) % 1920} cy={(i * 197) % 900} r={1.2 + (i % 4) * 0.8} fill="#fff" opacity={0.25 + 0.6 * Math.max(0, wave(t, 1 + (i % 3), i * 0.23))} />)}
        <circle cx={1180} cy={470} r={620} fill="url(#og)" opacity={0.8 + 0.2 * wave(t, 1)} /><circle cx={1180} cy={470} r={372} fill="url(#om)" />{[[-150, -110, 66], [90, -190, 38], [170, 60, 82], [-60, 140, 54], [-210, 70, 34], [40, -40, 30]].map(([x, y, r], i) => <circle key={i} cx={1180 + x} cy={470 + y} r={r} fill="#cbbbd9" opacity={0.42} />)}
        {[0, 1, 2].map((i) => <path key={i} d={`M-200 ${700 + i * 110}C${240 + 80 * wave(t, 1, i * 0.3)} ${640 + i * 110} ${640} ${760 + i * 100} 1040 ${700 + i * 110}S1700 ${760 + i * 100} 2120 ${680 + i * 110}V${760 + i * 110}C1700 ${820 + i * 100} 1400 ${740 + i * 110} 1040 ${780 + i * 110}S300 ${720 + i * 110} -200 ${790 + i * 110}Z`} fill="#e9c6ef" opacity={0.13} />)}
        {[0, 1].map((L) => <g key={L} fill={L ? '#120726' : '#2a1248'}>{Array.from({length: 11}, (_, i) => { const x = i * 200 - 40 + L * 80, h = 210 + ((i * 97) % 170) - L * 60, s = 26 * wave(t, 1, i * 0.13 + L * 0.3); return <path key={i} d={`M${x - 46} 1100C${x - 60} ${1090 - h * 0.5} ${x - 20 + s * 0.4} ${1080 - h * 0.8} ${x + 50 + s} ${1080 - h}C${x + 46 + s * 0.4} ${1080 - h * 0.6} ${x + 44} ${1090 - h * 0.3} ${x + 40} 1100Z`} />; })}</g>)}
        {ST.map((s, i) => { const sw = wave(t, 1, i * 0.27), P = s.p.map(([x, y], k) => [x + sw * [0, 6, 20, 32][k], y + Math.abs(sw) * [0, 0, 3, 7][k]]); return <g key={i}><path d={Array.from({length: 41}, (_, k) => { const q = bz(P, k / 40); return `${k ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }).join('')} stroke="#120726" strokeWidth={11} fill="none" strokeLinecap="round" />
          {Array.from({length: s.n + 2}, (_, k) => { const u = 0.5 + (k / (s.n + 1)) * 0.5, q = bz(P, u), sd = k % 2 ? 1 : -1, z = s.s * (1 - (u - 0.5) * 0.7), bud = k >= s.n; return <g key={k} transform={`translate(${q[0]} ${q[1]})`}><path d={`M0 0Q${sd * 14} ${26 * z} ${sd * 34 * z} ${46 * z}`} stroke="#120726" strokeWidth={6} fill="none" /><g transform={`translate(${sd * 34 * z} ${56 * z}) rotate(${sd * 10 + 7 * wave(t, 2, k * 0.11 + i * 0.3)}) scale(${z * (bud ? 0.5 : 0.94 + 0.05 * wave(t, 1, k * 0.13))})`}>{bud ? <path d="M0 -34C-32 -20 -28 30 0 42C28 30 32 -20 0 -34Z" fill="#c23f8c" /> : orchid(k)}</g></g>; })}</g>; })}
        {[0, 1, 2, 3].map((i) => { const a = TAU * (t + i * 0.25), x = 640 + 330 * Math.cos(a) + i * 90, y = 330 + 120 * Math.sin(a * 2 + i) + i * 40, f = 0.25 + 0.75 * Math.abs(wave(t, 14, i * 0.3)); return <g key={i} transform={`translate(${x} ${y}) rotate(${-18 * Math.sin(a)}) scale(1.1)`}><circle r={54} fill="#ffe9b0" opacity={0.13} />{[-1, 1].map((s) => <path key={s} d="M0 -3C14 -34 46 -34 46 -12C46 4 20 6 0 3C16 8 30 20 22 28C12 34 3 18 0 5Z" fill="#ffe9b0" transform={`scale(${s * f} 1)`} />)}<ellipse rx={3.4} ry={13} fill="#a8742c" /></g>; })}
      </Svg>
    </AbsoluteFill>
  );
};
