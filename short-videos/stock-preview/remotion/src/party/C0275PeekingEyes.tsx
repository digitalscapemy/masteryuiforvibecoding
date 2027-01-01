import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, pulse, useT, wave} from '../lib';

/** mata mengintip dari kotak sedikit terbuka | mata berkelip dan menoleh, tudung terangkat | bilik gelap | depan | kartun minimal gelap | biru malam, kuning | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
/** Simpul reben rata dua gelung dengan ekor. */
const Bow: React.FC<{x: number; y: number; s: number; c: string; f?: number; a?: number; tail?: boolean}> = ({x, y, s, c, f = 0, a = 0, tail = true}) => { const d = mix(c, '#20061c', 0.3), l = mix(c, '#ffffff', 0.28); return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{tail && <><path d={`M-4 4C-20 30 ${-34 + f * 8} 50 ${-46 + f * 14} 88L${-30 + f * 14} 80L${-16 + f * 14} 96C${-8 + f * 6} 60 4 30 6 6Z`} fill={d} /><path d={`M4 4C20 30 ${34 + f * 8} 50 ${46 + f * 14} 88L${30 + f * 14} 80L${16 + f * 14} 96C${8 + f * 6} 60 -4 30 -6 6Z`} fill={mix(c, '#20061c', 0.18)} /></>}{[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1) rotate(${f * 4 * k})`}><path d="M0 0C20 -46 84 -66 96 -34C106 -4 92 34 66 30C40 26 16 12 0 0Z" fill={c} /><path d="M6 -2C34 -18 66 -18 78 -6C70 12 44 12 6 2Z" fill={d} /><path d="M18 -22C40 -44 74 -50 84 -34C66 -38 42 -32 18 -22Z" fill={l} /></g>)}<path d="M-15 -14Q0 -20 15 -14Q20 0 15 14Q0 20 -15 14Q-20 0 -15 -14Z" fill={c} /><path d="M-9 -11Q-13 0 -9 11M2 -13Q-2 0 2 13" stroke={d} strokeWidth={2.5} fill="none" /></g>; };


export const C0275PeekingEyes: React.FC = () => {
  const t = (useT() + .55) % 1;
const o = hold(t, 0.08, 0.2, 0.86, 0.95) * 0.75 + pulse(t, 0.55, 0.06) * 0.25, lk = (seg(t, 0.28, 0.32) - seg(t, 0.42, 0.46)) * -1 + seg(t, 0.5, 0.54) - seg(t, 0.68, 0.72), bl = 1 - Math.min(1, pulse(t, 0.25, 0.01) + pulse(t, 0.48, 0.01) + pulse(t, 0.76, 0.01) + pulse(t, 0.8, 0.01)), sh = pulse(t, 0.06, 0.02) * wave(t, 40) * 6, ly = 640 - o * 92;
  return <AbsoluteFill><Svg>
    <defs><Rg id="bg" c={[0.5, 0.62, 0.72]} s={[[0, '#2c3f86'], [0.55, '#141d4c'], [1, '#070a22']]} /></defs><rect width={W} height={H} fill="url(#bg)" /><path d="M0 850H1920V1080H0Z" fill="#0b1030" /><path d={pl([[1480, 60], [1780, 60], [1780, 420], [1480, 420]])} fill="#31479a" opacity={0.6} /><path d="M1630 60V420M1480 240H1780" stroke="#141d4c" strokeWidth={14} /><circle cx={1700} cy={150} r={34} fill="#fff3c0" opacity={0.85} />
    <Gl x={960} y={620} r={620} c="#ffd84a" o={o * 0.28} /><Sh x={960} y={925} r={460} k={0.11} o={0.8} />
    <g transform={`translate(${960 + sh} 0)`}>
      <rect x={-270} y={560} width={540} height={130} fill="#05071a" opacity={o > 0.02 ? 1 : 0} />
      {o > 0.15 && [-78, 78].map((x) => <g key={x} transform={`translate(${x} ${640 - o * 26})`}><ellipse rx={58} ry={Math.max(4, 50 * bl)} fill="#ffe04a" /><ellipse cx={lk * 24} cy={4} rx={19} ry={Math.max(2, 34 * bl)} fill="#0b0e26" /><circle cx={lk * 24 - 8} cy={-10} r={8 * bl} fill="#fff" /></g>)}
      <path d="M-280 660H280V910Q280 922 268 922H-268Q-280 922 -280 910Z" fill="#4664d8" /><path d="M60 660H280V910Q280 922 268 922H60Z" fill="#3450b8" /><rect x={-44} y={660} width={88} height={262} fill="#ffcb3a" /><rect x={14} y={660} width={30} height={262} fill="#d99a1c" />{[[-200, 730], [-120, 810], [-210, 870], [130, 730], [210, 800], [130, 870]].map((p, i) => <path key={i} d={star(18, 8)} transform={`translate(${p[0]} ${p[1]})`} fill="#8ea6f5" />)}<path d="M-280 660H280V684H-280Z" fill="#05071a" opacity={0.4} />
      <g transform={`translate(0 ${ly - 640}) rotate(${-o * 7 + sh * 0.3} -300 640)`}><rect x={-304} y={548} width={608} height={112} rx={14} fill="#5f7ef0" /><rect x={60} y={548} width={244} height={112} rx={14} fill="#4a68d8" /><rect x={-48} y={548} width={96} height={112} fill="#ffdb62" /><rect x={18} y={548} width={30} height={112} fill="#e0a628" /><Bow x={0} y={530} s={1.7} c="#ffcb3a" f={wave(t, 3) * 0.6} /></g>
      {o > 0.3 && [-1, 1].map((k) => <g key={k} transform={`translate(${k * 190} ${674})`}>{[0, 1, 2].map((j) => <rect key={j} x={(j - 1) * 24 - 11} y={-16} width={22} height={42} rx={11} fill="#8a5fd8" stroke="#3a1f78" strokeWidth={4} />)}</g>)}</g>
    {many(14, 3, (r) => [420 + r() * 1080, r()]).map((p, i) => { const u = md(p[1] + t); return <circle key={i} cx={p[0]} cy={900 - u * 700} r={3.5} fill="#ffe98a" opacity={Math.sin(u * Math.PI) * 0.6} />; })}
  </Svg></AbsoluteFill>;
};
