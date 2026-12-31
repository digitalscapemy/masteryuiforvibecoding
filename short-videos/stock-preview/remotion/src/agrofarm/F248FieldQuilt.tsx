import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kuilt aplik: ladang bijirin daripada cebisan kain bercorak, jahitan berlari, traktor kain merentas laluan. */
const HY = [330, 452, 590, 742, 910, 1170];
const top = (k: number, x: number) => HY[k] + Math.sin(x / (300 + k * 40) + k * 1.7) * (30 + k * 5) + Math.sin(x / 140 + k) * 6;
const CUT = [[0, 420, 860, 1330, 1920], [0, 300, 760, 1180, 1580, 1920], [0, 520, 980, 1420, 1920], [0, 340, 830, 1290, 1700, 1920], [0, 610, 1180, 1920]];
const PATS = ['p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7'];
const PATCH = CUT.flatMap((c, k) => c.slice(0, -1).map((x0, i) => { const x1 = c[i + 1], sk0 = i === 0 ? 0 : ((i * 37 + k * 53) % 90) - 45, sk1 = i === c.length - 2 ? 0 : (((i + 1) * 37 + k * 53) % 90) - 45, U: number[][] = [], D: number[][] = [], n = 22, a0 = i === 0 ? -20 : x0, a1 = i === c.length - 2 ? W + 20 : x1; for (let j = 0; j <= n; j++) { const u = j / n, xu = a0 + (a1 - a0) * u, xd = a0 + sk0 + (a1 + sk1 - a0 - sk0) * u; U.push([xu, top(k, xu)]); D.unshift([xd, top(k + 1, xd)]); } const all = [...U, ...D], cx = all.reduce((s, p) => s + p[0], 0) / all.length, cy = all.reduce((s, p) => s + p[1], 0) / all.length, ds = (q: number) => 'M' + all.map((p) => { const dx = cx - p[0], dy = cy - p[1], l = Math.hypot(dx, dy) || 1; return `${(p[0] + dx / l * q * 1.1).toFixed(1)} ${(p[1] + dy / l * q).toFixed(1)}`; }).join('L') + 'Z'; return {d: ds(0), s: ds(11), p: PATS[(k * 3 + i * 5 + (k > 2 ? 1 : 0)) % 8], k, cx, cy}; }));
const St: React.FC<{d: string; t: number; c?: string; w?: number; k?: number}> = ({d, t, c = '#fffaf0', w = 4.4, k = 6}) => <g fill="none" strokeLinecap="round"><path d={d} stroke="#3a2a30" strokeWidth={w} strokeDasharray="13 11" strokeDashoffset={-t * 24 * k} opacity={0.35} transform="translate(1.5 2.5)" /><path d={d} stroke={c} strokeWidth={w} strokeDasharray="13 11" strokeDashoffset={-t * 24 * k} /></g>;
const App: React.FC<{d: string; f: string; t: number; c?: string}> = ({d, f, t, c}) => <g><path d={d} fill="#3a2a30" opacity={0.3} transform="translate(5 7)" /><path d={d} fill={f} stroke="#3a2a30" strokeOpacity={0.25} strokeWidth={2} /><St d={d} t={t} c={c} w={3} k={3} /></g>;

export const F248FieldQuilt: React.FC = () => {
  const t = useT(), tx = -260 + ((t + 0.36) % 1) * 2440, ty = top(3, tx) - 6, ta = Math.atan2(top(3, tx + 20) - top(3, tx - 20), 40) * 57.3;
  const path = (() => { let d = ''; for (let x = -40; x <= W + 40; x += 30) d += `${x < -20 ? 'M' : 'L'}${x} ${(top(3, x) + 9).toFixed(1)}`; return d; })();
  return (
    <AbsoluteFill style={{background: '#cfe3ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="p0" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#f2c14e" /><path d="M22 0V44" stroke="#dba135" strokeWidth={9} /><circle cx={5} cy={11} r={3} fill="#fff3cf" /><circle cx={5} cy={33} r={3} fill="#fff3cf" /></pattern>
          <pattern id="p1" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#dfe8c6" /><rect width="20" height="40" fill="#7f9f5a" opacity={0.5} /><rect width="40" height="20" fill="#7f9f5a" opacity={0.5} /></pattern>
          <pattern id="p2" width="52" height="52" patternUnits="userSpaceOnUse"><rect width="52" height="52" fill="#d9785a" />{[[13, 13], [39, 39]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-6} rx={3.6} ry={5} fill="#ffe9d6" transform={`rotate(${a})`} />)}<circle r={3} fill="#f2c14e" /></g>)}</pattern>
          <pattern id="p3" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><rect width="26" height="26" fill="#a9c27a" /><rect width="9" height="26" fill="#8aa85c" /></pattern>
          <pattern id="p4" width="60" height="44" patternUnits="userSpaceOnUse"><rect width="60" height="44" fill="#f6e3b4" />{[[15, 12], [45, 34]].map(([x, y]) => <path key={x} transform={`translate(${x} ${y})`} d="M0 13V-10M0 -2q-8 -2 -8 -9q8 1 8 9q0 -8 8 -9q0 7 -8 9M0 6q-8 -2 -8 -9q8 1 8 9q0 -8 8 -9q0 7 -8 9" stroke="#c98f3a" strokeWidth={2.6} fill="#e2ad4e" />)}</pattern>
          <pattern id="p5" width="34" height="34" patternUnits="userSpaceOnUse"><rect width="34" height="34" fill="#8f6f9c" /><circle cx={9} cy={9} r={4.6} fill="#e9d6ee" /><circle cx={26} cy={26} r={4.6} fill="#e9d6ee" /></pattern>
          <pattern id="p6" width="48" height="24" patternUnits="userSpaceOnUse"><rect width="48" height="24" fill="#c99b6a" /><path d="M0 20L12 6L24 20L36 6L48 20" stroke="#fbe9cf" strokeWidth={4} fill="none" /></pattern>
          <pattern id="p7" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><rect width="36" height="36" fill="#e9b7a4" /><path d="M0 9H36M0 27H36" stroke="#c97a68" strokeWidth={3} /><path d="M9 0V36M27 0V36" stroke="#fff1e6" strokeWidth={3} /></pattern>
          <pattern id="sky" width="70" height="70" patternUnits="userSpaceOnUse"><rect width="70" height="70" fill="#bcdbe8" /><circle cx={18} cy={18} r={3} fill="#eaf6fa" /><circle cx={53} cy={53} r={3} fill="#eaf6fa" /></pattern>
          <pattern id="wv" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 1H3M3 4H6" stroke="#fff" strokeWidth={1.2} opacity={0.3} /><path d="M1 3V6M4 0V3" stroke="#3a2a30" strokeWidth={1.2} opacity={0.16} /></pattern>
          <radialGradient id="puf"><stop offset="0" stopColor="#fff" stopOpacity="0.3" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3a2a30" stopOpacity="0.34" /></radialGradient>
          <linearGradient id="fd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.45" stopColor="#fff" stopOpacity="0.22" /><stop offset="0.6" stopColor="#3a2a30" stopOpacity="0.16" /><stop offset="1" stopColor="#3a2a30" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        {/* jahitan tindih langit: lengkung */}
        {[0, 1, 2, 3].map((i) => <St key={i} d={`M-20 ${70 + i * 76}C400 ${20 + i * 76} 700 ${130 + i * 76} 1100 ${70 + i * 76}C1450 ${20 + i * 76} 1700 ${110 + i * 76} 1940 ${60 + i * 76}`} t={t} c="#e9f5fa" w={3.4} k={i % 2 ? -4 : 4} />)}
        {/* matahari butang */}
        <g transform="translate(1560 190)"><g transform={`rotate(${t * 30})`}>{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30})`}><App d="M-17 -104L0 -156L17 -104Z" f={i % 2 ? '#d9785a' : '#f2c14e'} t={t} /></g>)}</g><App d="M0 -92A92 92 0 1 1 -0.1 -92Z" f="#f7cf63" t={t} c="#c97a3a" /><circle r={42} fill="#e8a33c" /><circle r={42} fill="none" stroke="#b9742a" strokeWidth={5} /><circle r={31} fill="none" stroke="#fbd98a" strokeWidth={4} />{[[-10, -10], [10, -10], [-10, 10], [10, 10]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r={5} fill="#7a4a1c" />)}<path d="M-10 -10L10 10M10 -10L-10 10" stroke="#fffaf0" strokeWidth={4} strokeLinecap="round" /></g>
        {/* awan flanel */}
        {[[330, 150, 1.15, 0], [860, 110, 0.85, 0.4], [1180, 230, 0.7, 0.7]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + wave(t, 1, p) * 46} ${y}) scale(${s})`}><App d="M-150 44C-176 10 -140 -26 -100 -14C-90 -66 -20 -76 0 -36C34 -66 96 -46 94 -6C136 -14 166 20 144 44Z" f="#fffdf6" t={t} c="#9fc4d6" /></g>)}
        {/* petak ladang */}
        {PATCH.map((p, i) => <g key={i}><path d={p.d} fill={`url(#${p.p})`} stroke="#3a2a30" strokeOpacity={0.35} strokeWidth={5} strokeLinejoin="round" /><path d={p.d} fill="url(#puf)" /><St d={p.s} t={t} k={i % 2 ? 8 : -8} c={i % 3 === 1 ? '#fff1a8' : '#fffaf0'} /></g>)}
        {/* pangkah jahitan di persimpangan */}
        {PATCH.filter((_, i) => i % 2 === 0).map((p, i) => { const s = 1 + 0.14 * wave(t, 2, i * 0.11); return <g key={i} transform={`translate(${p.cx} ${p.cy}) scale(${s}) rotate(${wave(t, 1, i * 0.2) * 12})`}><path d="M-13 -13L13 13M13 -13L-13 13" stroke="#3a2a30" strokeWidth={7} strokeLinecap="round" opacity={0.3} transform="translate(2 3)" /><path d="M-13 -13L13 13M13 -13L-13 13" stroke={['#d9543f', '#fffaf0', '#3f6f8c'][i % 3]} strokeWidth={6} strokeLinecap="round" /></g>; })}
        {/* rumah dan pokok aplik */}
        <g transform={`translate(1470 ${top(1, 1470) + 12})`}><App d="M-70 0V-84H70V0Z" f="#c9503f" t={t} /><App d="M-90 -80L0 -148L90 -80Z" f="#fff1e0" t={t} c="#c9503f" /><App d="M-22 0V-52H22V0Z" f="#fff1e0" t={t} c="#c9503f" /></g>{[[1620, 1], [1690, 0.76], [420, 0.9], [340, 1.1]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${top(1, x) + 12}) scale(${s}) rotate(${wave(t, 1, i * 0.2) * 2.4})`}><path d="M-8 0V-50H8V0Z" fill="#7a5238" /><App d="M0 -168C44 -130 54 -86 40 -54C26 -34 -26 -34 -40 -54C-54 -86 -44 -130 0 -168Z" f={i % 2 ? '#5f8f5a' : '#7fae5a'} t={t} /></g>)}
        {/* laluan traktor */}
        <path d={path} stroke="#7a5238" strokeWidth={26} fill="none" opacity={0.92} /><St d={path} t={t} k={-10} w={5} c="#ffd98a" />
        <g transform={`translate(${tx} ${ty + Math.sin(TAU * t * 16) * 1.6}) rotate(${ta})`}>
          <path d="M-200 -8H-60" stroke="#fffaf0" strokeWidth={6} strokeDasharray="13 11" strokeLinecap="round" />
          <App d="M-86 -44H94C104 -44 108 -52 108 -62V-92H20L4 -140H-66V-92L-86 -80Z" f="#d9543f" t={t} /><App d="M-54 -128H-6L6 -94H-54Z" f="#cfe8f0" t={t} c="#3f6f8c" /><App d="M-78 -152H14V-136H-78Z" f="#fffaf0" t={t} c="#d9543f" /><path d="M78 -92V-138" stroke="#3a2a30" strokeWidth={9} strokeLinecap="round" />
          {[[-46, -44, 46], [76, -28, 29]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${t * 360 * (i ? 13 : 8)})`}><circle r={r} fill="#3a2a30" /><circle r={r * 0.6} fill="#f2c14e" /><circle r={r * 0.6} fill="none" stroke="#b9742a" strokeWidth={3} />{[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b]) => <circle key={a + '-' + b} cx={a * r * 0.17} cy={b * r * 0.17} r={r * 0.08} fill="#7a4a1c" />)}<circle r={r * 0.84} fill="none" stroke="#fffaf0" strokeWidth={3} strokeDasharray={`${r * 0.21} ${r * 0.23}`} /></g>)}
          {[0, 1, 2].map((i) => { const u = (t * 6 + i / 3) % 1; return <g key={i} transform={`translate(${78 - u * 80} ${-152 - u * 60}) scale(${0.3 + u * 0.8})`} opacity={Math.min(1, (1 - u) * 3) * Math.min(1, u * 8)}><path d="M-26 10C-34 -6 -14 -20 0 -12C12 -24 34 -10 26 8C14 18 -14 18 -26 10Z" fill="#fffdf6" stroke="#9fc4d6" strokeWidth={4} strokeDasharray="7 6" /></g>; })}
        </g>
        <rect width={W} height={H} fill="url(#wv)" />
        {/* lipatan cahaya beralun */}
        {[0, 1, 2].map((i) => <rect key={i} x={-300 + i * 760 + wave(t, 1, i * 0.3) * 90} y={-60} width={640} height={1200} fill="url(#fd)" transform="skewX(-12)" />)}
      </svg>
    </AbsoluteFill>
  );
};
