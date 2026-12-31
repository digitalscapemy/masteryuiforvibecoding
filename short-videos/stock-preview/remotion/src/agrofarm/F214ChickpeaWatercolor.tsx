import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air botani: ranting kacang kuda, daun sirip membuka tutup, lenggai kembang, kesan basah merebak. */
const blob = (seed: number, rx: number, ry: number, j = 0.12, n = 18) => { const r = mulberry32(seed), p = Array.from({length: n}, (_, i) => { const a = i / n * TAU, k = 1 + (r() - 0.5) * 2 * j; return [Math.cos(a) * rx * k, Math.sin(a) * ry * k]; }); let d = ''; p.forEach((q, i) => { const m = [(q[0] + p[(i + 1) % n][0]) / 2, (q[1] + p[(i + 1) % n][1]) / 2]; d += i ? `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}` : `M${((q[0] + p[n - 1][0]) / 2).toFixed(1)} ${((q[1] + p[n - 1][1]) / 2).toFixed(1)}Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`; }); return d + 'Z'; };
/** Sapuan berlapis: isi pudar + tepi pigmen gelap. */
const Wash: React.FC<{d: string; c: string; e: string; o?: number}> = ({d, c, e, o = 0.62}) => <g><path d={d} fill={c} opacity={o} /><path d={d} fill={c} opacity={o * 0.45} transform="translate(3 2) scale(0.93)" /><path d={d} fill="none" stroke={e} strokeWidth={2.4} opacity={0.5} /></g>;
const LF = 'M0 0C8 -22 24 -34 46 -30L52 -36L55 -26L63 -26L62 -16L70 -11L64 -4L68 4L58 7C40 20 14 16 0 0Z';
const Frond: React.FC<{x: number; y: number; r: number; s: number; t: number; p: number; f?: boolean}> = ({x, y, r, s, t, p, f}) => {
  const op = 0.5 + 0.5 * wave(t, 1, p), G = [['#7fa65c', '#3f6b35'], ['#95b765', '#55803f'], ['#6c9a62', '#2f5f3b']];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, p + 0.2) * 3}) scale(${f ? -s : s} ${s})`}>
      <path d="M0 0C80 -14 180 -16 300 6" stroke="#6d8a4a" strokeWidth={5} fill="none" opacity={0.8} strokeLinecap="round" />
      {Array.from({length: 7}, (_, i) => { const u = 36 + i * 40, y0 = -10 + i * 1.6, k = 1.05 - Math.abs(i - 2.5) * 0.08, a = 26 + op * 42, c = G[i % 3]; return <g key={i}><g transform={`translate(${u} ${y0}) rotate(${-a}) scale(${k})`}><Wash d={LF} c={c[0]} e={c[1]} /><path d="M2 -1L60 -10M20 -5L30 -24M34 -7L46 -24" stroke={c[1]} strokeWidth={1.6} opacity={0.5} /></g><g transform={`translate(${u} ${y0}) rotate(${a}) scale(${k} ${-k})`}><Wash d={LF} c={c[0]} e={c[1]} /><path d="M2 -1L60 -10M20 -5L30 -24M34 -7L46 -24" stroke={c[1]} strokeWidth={1.6} opacity={0.5} /></g></g>; })}
      <g transform="translate(300 6) scale(1.05)"><Wash d={LF} c={G[1][0]} e={G[1][1]} /></g>
    </g>
  );
};
const Pod: React.FC<{x: number; y: number; r: number; s: number; t: number; p: number; open?: boolean}> = ({x, y, r, s, t, p, open}) => {
  const k = 1 + 0.07 * wave(t, 1, p), D = 'M0 0C-30 6 -58 40 -58 84C-58 130 -22 158 4 172C8 178 8 188 12 194C16 186 18 176 22 168C52 146 66 116 60 78C54 38 30 6 0 0Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + wave(t, 1, p + 0.3) * 6})`}>
      <path d="M0 -46C-4 -30 2 -16 0 2" stroke="#6d8a4a" strokeWidth={5} fill="none" strokeLinecap="round" />
      <g transform={`scale(${s * k} ${s * (1 + (k - 1) * 0.4)})`}>
        <Wash d={D} c="#b9c46a" e="#6f7f30" o={0.72} /><path d="M-40 60C-34 34 -18 18 0 12" stroke="#fffbe4" strokeWidth={10} opacity={0.75} fill="none" strokeLinecap="round" /><path d="M14 20C44 50 46 110 16 154" stroke="#7d8c38" strokeWidth={16} opacity={0.22} fill="none" strokeLinecap="round" />
        {open && <g><path d="M-4 24C-34 46 -36 118 4 152C38 116 34 48 -4 24Z" fill="#f7efcf" opacity={0.95} /><path d="M-4 24C-34 46 -36 118 4 152C38 116 34 48 -4 24Z" fill="none" stroke="#6f7f30" strokeWidth={2} opacity={0.6} />{[62, 110].map((cy, i) => <g key={i} transform={`translate(0 ${cy}) scale(${1 + 0.06 * wave(t, 1, p + i * 0.3)})`}><Wash d={blob(i + 4, 23, 22, 0.05)} c="#e9c47c" e="#a8772c" o={0.9} /><path d="M-4 -22C-12 -34 4 -36 4 -22" fill="#d9a951" opacity={0.8} /><ellipse cx={-7} cy={-8} rx={7} ry={4} fill="#fffaf0" opacity={0.85} /></g>)}</g>}
        <path d="M0 2C-22 -8 -34 4 -40 22C-22 18 -12 20 -2 26C10 18 24 18 40 24C34 4 20 -8 0 2Z" fill="#7f9f50" opacity={0.85} /><path d="M0 2C-22 -8 -34 4 -40 22C-22 18 -12 20 -2 26C10 18 24 18 40 24C34 4 20 -8 0 2Z" fill="none" stroke="#3f6b35" strokeWidth={2} opacity={0.5} />
      </g>
    </g>
  );
};
const Flower: React.FC<{x: number; y: number; s: number; t: number; p: number}> = ({x, y, s, t, p}) => (
  <g transform={`translate(${x} ${y}) rotate(${wave(t, 1, p) * 7}) scale(${s * (1 + 0.05 * wave(t, 2, p))})`}><path d="M0 0C-10 14 -14 26 -12 40" stroke="#6d8a4a" strokeWidth={4} fill="none" /><Wash d="M0 4C-52 -6 -58 -62 -18 -72C-8 -80 8 -80 18 -72C58 -62 52 -6 0 4Z" c="#b06bb4" e="#6b2f7d" /><path d="M0 0C-8 -26 -6 -50 0 -72M-10 -4C-30 -24 -34 -44 -28 -60M10 -4C30 -24 34 -44 28 -60" stroke="#6b2f7d" strokeWidth={1.8} opacity={0.5} fill="none" /><Wash d="M0 6C-22 0 -22 -30 0 -36C22 -30 22 0 0 6Z" c="#d9a0d4" e="#7d3f8f" o={0.9} /></g>
);

export const F214ChickpeaWatercolor: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f8f2e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <filter id="wc" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="11" /></filter>
          <radialGradient id="pap" cx="0.6" cy="0.4" r="0.9"><stop offset="0" stopColor="#fffbf0" /><stop offset="1" stopColor="#efe3c8" /></radialGradient>
          <pattern id="gr" width="90" height="90" patternUnits="userSpaceOnUse">{Array.from({length: 70}, (_, i) => { const r = mulberry32(i + 2); return <circle key={i} cx={r() * 90} cy={r() * 90} r={0.8 + r() * 1.6} fill={i % 2 ? '#c9b48c' : '#fff'} opacity={0.32} />; })}</pattern>
        </defs>
        <rect width={W} height={H} fill="url(#pap)" />
        {/* tompok basah latar */}
        <g filter="url(#wc)">{[[430, 330, 420, 230, '#cfe0bd', 1], [760, 720, 460, 250, '#e9d9a6', 2], [300, 820, 330, 190, '#d9c6e0', 3], [1010, 300, 260, 150, '#dbe8d2', 4]].map(([x, y, a, b, c, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${1 + 0.09 * wave(t, 1, i * 0.25)}) rotate(${wave(t, 1, i * 0.3) * 5})`} d={blob(s as number, a as number, b as number, 0.2, 14)} fill={c as string} opacity={0.62} />)}</g>
        {[[520, 360, 330, 180, 11], [800, 730, 360, 190, 12]].map(([x, y, a, b, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${1 + 0.06 * wave(t, 1, 0.4 + i * 0.3)})`} d={blob(s, a, b, 0.22, 22)} fill="none" stroke={i ? '#cdb56a' : '#9dbb84'} strokeWidth={3} opacity={0.35} />)}
        {/* ranting utama */}
        <g transform={`rotate(${wave(t, 1) * 1.1} 560 1100)`}>
          <Frond x={600} y={640} r={-22} s={1.12} t={t} p={0.1} /><Frond x={566} y={430} r={18} s={1.05} t={t} p={0.35} f />
          <path d="M556 1100C590 900 640 760 600 600C572 480 560 380 640 240" stroke="#8aa257" strokeWidth={17} fill="none" opacity={0.75} strokeLinecap="round" /><path d="M560 1100C596 900 646 760 606 600C578 480 566 380 644 240" stroke="#55703a" strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" />
          <Frond x={618} y={820} r={14} s={1.2} t={t} p={0.6} /><Frond x={612} y={760} r={-14} s={1.14} t={t} p={0.85} f /><Frond x={592} y={410} r={-34} s={0.96} t={t} p={0.5} /><Frond x={640} y={250} r={36} s={0.8} t={t} p={0.05} f />
          <Frond x={640} y={246} r={-46} s={0.72} t={t} p={0.7} />
          <path d="M604 610C640 590 700 600 730 640M574 480C540 470 500 480 470 520M630 800C590 800 520 810 470 850M590 560C560 600 520 616 440 610" stroke="#6d8a4a" strokeWidth={6} fill="none" opacity={0.85} strokeLinecap="round" />
          <Pod x={734} y={678} r={-10} s={1.18} t={t} p={0} open /><Pod x={466} y={560} r={12} s={0.95} t={t} p={0.3} /><Pod x={462} y={888} r={10} s={0.98} t={t} p={0.6} />
          <Flower x={436} y={590} s={0.95} t={t} p={0.2} /><Flower x={650} y={250} s={1.05} t={t} p={0.55} />
        </g>
        {/* biji di atas kertas */}
        {[[1010, 936, 30, 5], [1086, 962, 34, 6], [952, 980, 26, 7]].map(([x, y, s, k], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 40 + wave(t, 1, i * 0.3) * 14})`}><ellipse cx={8} cy={s * 0.9} rx={s} ry={8} fill="#8b7448" opacity={0.18} /><Wash d={blob(k, s, s * 0.94, 0.06)} c="#e4bb70" e="#9a6a26" o={0.85} /><path d={`M${-s * 0.2} ${-s * 0.9}C${-s * 0.4} ${-s * 1.4} ${s * 0.3} ${-s * 1.4} ${s * 0.2} ${-s * 0.9}`} fill="#cf9a48" opacity={0.85} /><ellipse cx={-s * 0.3} cy={-s * 0.3} rx={s * 0.26} ry={s * 0.16} fill="#fffaf0" opacity={0.9} /></g>)}
        {Array.from({length: 40}, (_, i) => { const r = mulberry32(i + 70); return <circle key={i} cx={120 + r() * 1100} cy={100 + r() * 900} r={(2 + r() * 7) * (0.85 + 0.15 * wave(t, 1, r()))} fill={['#7fa65c', '#b06bb4', '#d9b04f'][i % 3]} opacity={0.16 + r() * 0.2} />; })}
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
