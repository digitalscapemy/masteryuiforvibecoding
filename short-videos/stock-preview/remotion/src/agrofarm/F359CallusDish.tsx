import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: kalus tisu dalam piring petri dari atas, pucuk kecil mekar keluar satu demi satu. */
const CX = 700, CY = 550, R = 430;
const blob = (seed: number, r: number, j: number, n = 14) => {
  const q = mulberry32(seed), p = Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, d = r * (1 - j / 2 + q() * j); return [Math.cos(a) * d, Math.sin(a) * d]; });
  return 'M' + p.map(([x, y], i) => { const [nx, ny] = p[(i + 1) % n], mx = (x + nx) / 2, my = (y + ny) / 2; return i ? `Q${x} ${y} ${mx} ${my}` : `${mx} ${my}`; }).join('') + `Q${p[0][0]} ${p[0][1]} ${(p[0][0] + p[1][0]) / 2} ${(p[0][1] + p[1][1]) / 2}Z`;
};
const Wash: React.FC<{seed: number; r: number; c: string; o?: number; j?: number}> = ({seed, r, c, o = 1, j = 0.24}) => (
  <g opacity={o}>{[0, 1, 2, 3].map((k) => <path key={k} d={blob(seed + k * 11, r * (1.04 - k * 0.07), j)} fill={c} opacity={0.3} />)}<path d={blob(seed, r * 1.04, j)} fill="none" stroke={c} strokeWidth={2.4} opacity={0.55} /></g>
);
const r0 = mulberry32(9);
const CAL = Array.from({length: 46}, (_, i) => { const a = i * 2.4, d = 26 * Math.sqrt(i) * 1.02; return {x: Math.cos(a) * d + (r0() - 0.5) * 16, y: Math.sin(a) * d * 0.95 + (r0() - 0.5) * 16, r: 34 + r0() * 22, c: ['#d9c46a', '#e6d68b', '#c5bf62', '#b7c26a', '#efe2a8'][Math.floor(r0() * 5)], p: r0()}; });
const SHOOTS = Array.from({length: 13}, (_, i) => { const a = i * 2.4 + 0.5, d = 30 + (i / 12) * 112; return {x: Math.cos(a) * d, y: Math.sin(a) * d, a: (a * 180) / Math.PI + 90, s: 0.72 + r0() * 0.5, p: (i * 0.37) % 1}; });
const SPL = Array.from({length: 36}, () => ({x: r0() * W, y: r0() * H, r: 3 + r0() * 12, c: ['#9fb98a', '#c6b3d8', '#d9c46a'][Math.floor(r0() * 3)]}));
const FIB = Array.from({length: 420}, () => ({x: r0() * W, y: r0() * H, a: r0() * 180, l: 5 + r0() * 18}));
const LEAF = 'M0 0C-34 -26 -34 -84 0 -116C34 -84 34 -26 0 0Z';

export const F359CallusDish: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="pap" cx="0.4" cy="0.45" r="0.9"><stop offset="0" stopColor="#fffdf7" /><stop offset="1" stopColor="#efe9da" /></radialGradient>
        <radialGradient id="ws"><stop offset="0" stopColor="#c6b3d8" stopOpacity="0.5" /><stop offset="0.75" stopColor="#c6b3d8" stopOpacity="0.28" /><stop offset="0.93" stopColor="#a48cc2" stopOpacity="0.32" /><stop offset="1" stopColor="#c6b3d8" stopOpacity="0" /></radialGradient>
        <radialGradient id="me"><stop offset="0" stopColor="#f6f0c8" stopOpacity="0.9" /><stop offset="0.8" stopColor="#eef0cf" stopOpacity="0.75" /><stop offset="1" stopColor="#cddcc0" stopOpacity="0.9" /></radialGradient>
        <radialGradient id="shd" cx="0.5" cy="0.5"><stop offset="0.86" stopColor="#6a5a86" stopOpacity="0.42" /><stop offset="1" stopColor="#6a5a86" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#pap)" />
      <g transform={`translate(${CX + 60} ${CY}) rotate(-12)`}><ellipse rx={760} ry={520} fill="url(#ws)" /></g>
      <g transform={`translate(1500 900)`}><Wash seed={3} r={260} c="#a9c4a0" o={0.5} j={0.5} /></g><g transform="translate(1720 130)"><Wash seed={43} r={170} c="#d8c7e6" o={0.55} j={0.5} /></g>
      {SPL.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={s.c} opacity={0.3} />)}
      <circle cx={CX + 26} cy={CY + 34} r={R + 46} fill="url(#shd)" />
      <circle cx={CX} cy={CY} r={R + 22} fill="#ffffff" opacity={0.85} /><circle cx={CX} cy={CY} r={R} fill="url(#me)" />
      {[0, 1, 2].map((k) => <path key={k} transform={`translate(${CX} ${CY}) rotate(${k * 37})`} d={blob(60 + k, R + 14 + k * 5, 0.018, 26)} fill="none" stroke={['#8fa8a0', '#b3a2c8', '#7d98a0'][k]} strokeWidth={[5, 3, 2][k]} opacity={0.65} />)}
      <circle cx={CX} cy={CY} r={R - 18} fill="none" stroke="#a9bfa8" strokeWidth={3} opacity={0.6} />
      {/* riak lembapan */}
      {[0, 1, 2].map((k) => { const u = (t + k / 3) % 1; return <circle key={k} cx={CX} cy={CY} r={210 + u * 195} fill="none" stroke="#b7cfae" strokeWidth={10 * (1 - u)} opacity={0.55 * Math.sin(Math.PI * u)} />; })}
      <g transform={`translate(${CX} ${CY})`}>
        <ellipse cx={16} cy={20} rx={222} ry={208} fill="#8a8a4a" opacity={0.26} />
        {CAL.slice().reverse().map((c, i) => <g key={i} transform={`translate(${c.x} ${c.y}) scale(${1 + 0.05 * wave(t, 2, c.p)})`}><Wash seed={100 + i} r={c.r} c={c.c} /><path d={blob(100 + i, c.r * 0.95, 0.2)} fill="#8f8a3a" opacity={0.1} transform="translate(5 7)" /><ellipse cx={-c.r * 0.26} cy={-c.r * 0.3} rx={c.r * 0.34} ry={c.r * 0.2} fill="#fffdf0" opacity={0.6} /></g>)}
        {SHOOTS.map((s, i) => {
          const g = 0.5 - 0.5 * Math.cos(TAU * (t + s.p)), k = 0.45 + 0.55 * g;
          return (
            <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a + wave(t, 1, s.p) * 5}) scale(${s.s * k})`}>
              <ellipse cx={8} cy={8} rx={32} ry={26} fill="#5d7a3c" opacity={0.25} />
              {[-78, -40, 40, 78, -14, 16].map((a, j) => <g key={a} transform={`rotate(${a * (0.35 + 0.65 * g)}) scale(${j > 3 ? 0.8 : 1})`}><path d={LEAF} fill={j % 2 ? '#7fae62' : '#5f9a5c'} opacity={0.62} /><path d={LEAF} fill="#a8cf7c" opacity={0.5} transform="scale(0.72) translate(-3 -8)" /><path d={LEAF} fill="none" stroke="#3f7a48" strokeWidth={2.6} opacity={0.6} /><path d="M0 -4V-96" stroke="#e9f5cf" strokeWidth={3} opacity={0.8} /></g>)}
              <circle r={11} fill="#c9dd8a" opacity={0.9} />
            </g>
          );
        })}
      </g>
      <path d={`M${CX - 350} ${CY - 170}A390 390 0 0 1 ${CX - 130} ${CY - 366}`} stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.85} /><path d={`M${CX + 356} ${CY + 160}A390 390 0 0 1 ${CX + 270} ${CY + 282}`} stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.75} />
      {/* forsep */}
      <g transform={`translate(1240 905) rotate(${-32 + wave(t, 1) * 0.8})`}><path d="M6 14L436 26L436 36L6 26Z" fill="#6a5a86" opacity={0.2} transform="translate(10 18)" />{[-1, 1].map((d) => <g key={d}><path d={`M0 ${d * 2}C120 ${d * 30} 300 ${d * 30} 440 ${d * 6}L440 ${d * 18}C300 ${d * 46} 120 ${d * 44} 0 ${d * 5}Z`} fill="#9db2ba" opacity={0.75} /><path d={`M20 ${d * 8}C140 ${d * 34} 300 ${d * 34} 430 ${d * 10}`} stroke="#5f7780" strokeWidth={2.6} fill="none" opacity={0.7} /></g>)}</g>
      {FIB.map((f, i) => <path key={i} d={`M${f.x} ${f.y}l${Math.cos(f.a) * f.l} ${Math.sin(f.a) * f.l}`} stroke={i % 2 ? '#8a7f66' : '#fff'} strokeWidth={1.1} opacity={0.2} />)}
    </svg>
  );
};
