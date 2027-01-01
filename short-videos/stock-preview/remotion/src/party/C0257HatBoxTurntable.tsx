import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** kotak bulat bertingkat | tingkat berputar berlawanan, jalur bergerak | butik | depan | art deco | hitam-putih, pink, emas | kiri */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
/** Simpul reben rata dua gelung dengan ekor. */
const Bow: React.FC<{x: number; y: number; s: number; c: string; f?: number; a?: number; tail?: boolean}> = ({x, y, s, c, f = 0, a = 0, tail = true}) => { const d = mix(c, '#20061c', 0.3), l = mix(c, '#ffffff', 0.28); return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{tail && <><path d={`M-4 4C-20 30 ${-34 + f * 8} 50 ${-46 + f * 14} 88L${-30 + f * 14} 80L${-16 + f * 14} 96C${-8 + f * 6} 60 4 30 6 6Z`} fill={d} /><path d={`M4 4C20 30 ${34 + f * 8} 50 ${46 + f * 14} 88L${30 + f * 14} 80L${16 + f * 14} 96C${8 + f * 6} 60 -4 30 -6 6Z`} fill={mix(c, '#20061c', 0.18)} /></>}{[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1) rotate(${f * 4 * k})`}><path d="M0 0C20 -46 84 -66 96 -34C106 -4 92 34 66 30C40 26 16 12 0 0Z" fill={c} /><path d="M6 -2C34 -18 66 -18 78 -6C70 12 44 12 6 2Z" fill={d} /><path d="M18 -22C40 -44 74 -50 84 -34C66 -38 42 -32 18 -22Z" fill={l} /></g>)}<path d="M-15 -14Q0 -20 15 -14Q20 0 15 14Q0 20 -15 14Q-20 0 -15 -14Z" fill={c} /><path d="M-9 -11Q-13 0 -9 11M2 -13Q-2 0 2 13" stroke={d} strokeWidth={2.5} fill="none" /></g>; };
const Cy: React.FC<{y: number; h: number; r: number; n: number; a: number; c: string; c2: string; e?: string; t2?: number}> = ({y, h, r, n, a, c, c2, e = '#d9a83e', t2 = 0.5}) => { const k = 0.2; const bands = Array.from({length: n}, (_, i) => { const a0 = a + (i / n) * TAU, a1 = a0 + (TAU / n) * t2; const p: number[][] = [], q: number[][] = []; for (let j = 0; j <= 6; j++) { const v = a0 + ((a1 - a0) * j) / 6; if (Math.sin(v) < -0.02) continue; p.push([Math.cos(v) * r, y + Math.sin(v) * r * k]); q.unshift([Math.cos(v) * r, y + h + Math.sin(v) * r * k]); } return p.length > 1 ? <path key={i} d={pl(p.concat(q))} fill={c2} /> : null; }); return <g><path d={`M${-r} ${y}V${y + h}A${r} ${r * k} 0 0 0 ${r} ${y + h}V${y}Z`} fill={c} />{bands}<path d={`M${-r} ${y}V${y + h}A${r} ${r * k} 0 0 0 ${r} ${y + h}V${y}Z`} fill="url(#cyl)" /><path d={`M${-r} ${y + h - 7}A${r} ${r * k} 0 0 0 ${r} ${y + h - 7}`} stroke={e} strokeWidth={9} fill="none" /></g>; };

export const C0257HatBoxTurntable: React.FC = () => {
  const t = useT();
const A = t * TAU;
  return <AbsoluteFill><Svg>
    <defs><Lg id="cyl" a={[0, 0, 1, 0]} s={[[0, '#1a0a14', 0.55], [0.22, '#ffffff', 0.3], [0.45, '#1a0a14', 0], [1, '#1a0a14', 0.6]]} /><Rg id="bg" c={[0.65, 0.4, 0.8]} s={[[0, '#ffdbe2'], [0.6, '#f3aebf'], [1, '#c8758f']]} /></defs><rect width={W} height={H} fill="url(#bg)" />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M${1290 - 620 + i * 0} 1080`} />)}{[620, 520, 420, 320].map((r, i) => <circle key={r} cx={1290} cy={420} r={r} fill="none" stroke="#d9a83e" strokeWidth={i % 2 ? 3 : 9} opacity={0.5} />)}{Array.from({length: 24}, (_, i) => <path key={i} d="M0 -330V-610" stroke="#d9a83e" strokeWidth={4} opacity={0.4} transform={`translate(1290 420) rotate(${i * 15 + t * 15})`} />)}
    <Sh x={1290} y={990} r={480} k={0.14} o={0.5} c="#4a1028" /><g transform="translate(1290 0)">
      <ellipse cy={966} rx={390} ry={78} fill="#7a2f4c" /><ellipse cy={950} rx={390} ry={78} fill="#2a1420" /><ellipse cy={946} rx={372} ry={72} fill="#3d2030" />
      <Cy y={700} h={240} r={300} n={18} a={A} c="#fbf5ee" c2="#1c1518" /><Cy y={660} h={66} r={316} n={1} a={0} c="#1c1518" c2="#1c1518" /><ellipse cy={660} rx={316} ry={63} fill="#2e2428" /><ellipse cy={660} rx={300} ry={58} fill="none" stroke="#d9a83e" strokeWidth={4} />
      <Cy y={480} h={176} r={232} n={12} a={-A} c="#f07f9e" c2="#fbf5ee" t2={0.18} /><Cy y={446} h={54} r={246} n={1} a={0} c="#fbf5ee" c2="#fbf5ee" /><ellipse cy={446} rx={246} ry={49} fill="#fffaf4" /><ellipse cy={446} rx={232} ry={45} fill="none" stroke="#d9a83e" strokeWidth={4} />
      <Cy y={300} h={142} r={168} n={10} a={A * 2} c="#1c1518" c2="#d9a83e" t2={0.3} /><Cy y={272} h={44} r={180} n={1} a={0} c="#f07f9e" c2="#f07f9e" /><ellipse cy={272} rx={180} ry={36} fill="#f79ab2" />
      <g transform={`scale(${0.94 + 0.05 * wave(t, 2)} 1)`}><Bow x={0} y={244} s={1.35} c="#e0345f" f={wave(t, 2)} /></g></g>
    {many(22, 5, (r) => [840 + r() * 900, 90 + r() * 860, r(), 5 + r() * 9]).map((p, i) => <path key={i} d={star(p[3] * 2, p[3] * 0.4, 4)} transform={`translate(${p[0]} ${p[1]}) scale(${Math.max(0, wave(t, 2, p[2]))})`} fill="#fffbe0" />)}
  </Svg></AbsoluteFill>;
};
