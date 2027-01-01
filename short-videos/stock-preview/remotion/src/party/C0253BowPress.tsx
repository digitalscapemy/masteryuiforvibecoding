import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT} from '../lib';

/** mesin menekan reben simpul pada kotak | sawat bergerak, omboh turun | kilang hadiah | sisi | keratan mesin flat | kuning, pink, navy | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const md = (v: number) => ((v % 1) + 1) % 1;
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Simpul reben rata dua gelung dengan ekor. */
const Bow: React.FC<{x: number; y: number; s: number; c: string; f?: number; a?: number; tail?: boolean}> = ({x, y, s, c, f = 0, a = 0, tail = true}) => { const d = mix(c, '#20061c', 0.3), l = mix(c, '#ffffff', 0.28); return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{tail && <><path d={`M-4 4C-20 30 ${-34 + f * 8} 50 ${-46 + f * 14} 88L${-30 + f * 14} 80L${-16 + f * 14} 96C${-8 + f * 6} 60 4 30 6 6Z`} fill={d} /><path d={`M4 4C20 30 ${34 + f * 8} 50 ${46 + f * 14} 88L${30 + f * 14} 80L${16 + f * 14} 96C${8 + f * 6} 60 -4 30 -6 6Z`} fill={mix(c, '#20061c', 0.18)} /></>}{[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1) rotate(${f * 4 * k})`}><path d="M0 0C20 -46 84 -66 96 -34C106 -4 92 34 66 30C40 26 16 12 0 0Z" fill={c} /><path d="M6 -2C34 -18 66 -18 78 -6C70 12 44 12 6 2Z" fill={d} /><path d="M18 -22C40 -44 74 -50 84 -34C66 -38 42 -32 18 -22Z" fill={l} /></g>)}<path d="M-15 -14Q0 -20 15 -14Q20 0 15 14Q0 20 -15 14Q-20 0 -15 -14Z" fill={c} /><path d="M-9 -11Q-13 0 -9 11M2 -13Q-2 0 2 13" stroke={d} strokeWidth={2.5} fill="none" /></g>; };
const C = [['#ff6fa5', '#fff'], ['#ffc933', '#ff5c8a'], ['#54c6e8', '#ffe27a']];

export const C0253BowPress: React.FC = () => {
  const t = useT();
const N = 6, SP = 400, k = Math.floor(t * N), u = md(t * N), mv = seg(u, 0.4, 0.95), off = (k + mv) * SP, pr = hold(u, 0.02, 0.14, 0.2, 0.34), by = 740, sh = pulse(u, 0.15, 0.03) * 5;
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#e9f0ff" />{Array.from({length: 9}, (_, i) => <rect key={i} x={60 + i * 212} y={300} width={170} height={210} rx={12} fill="#d4e0fb" />)}<rect y={960} width={W} height={120} fill="#b9c9ee" />
    <rect x={-20} y={by} width={1960} height={88} rx={44} fill="#26335f" /><rect x={-20} y={by} width={1960} height={20} fill="#3d4f8a" />{Array.from({length: 17}, (_, i) => <g key={i} transform={`translate(${i * 120} ${by + 52}) rotate(${(off / 30) * 57.3 * 0.9})`}><circle r={27} fill="#8fa3d8" /><path d="M-20 0H20M0 -20V20" stroke="#26335f" strokeWidth={6} /></g>)}{[160, 960, 1760].map((x) => <path key={x} d={`M${x - 40} ${by + 88}h80l16 134h-112Z`} fill="#3d4f8a" />)}
    {Array.from({length: 8}, (_, i) => { const q = i - 1, x = 960 + (q - 3) * SP + off - k * SP, idx = ((q - k) % 3 + 3) % 3, done = x > 961 || (Math.abs(x - 960) < 2 && u > 0.14) || (x >= 960 && u >= 0.14 && q === 3); const [c, c2] = C[idx], sq = q === 3 ? sh : 0; return <g key={i} transform={`translate(${x} ${by})`}><rect x={-110} y={-176 + sq} width={220} height={176 - sq} rx={8} fill={c} /><rect x={-110} y={-176 + sq} width={220} height={30} fill={mix(c, '#26335f', 0.16)} /><rect x={-22} y={-176 + sq} width={44} height={176 - sq} fill={c2} />{[0, 1, 2, 3, 4, 5].map((j) => <circle key={j} cx={(j % 3 - 1) * 72 + (j > 2 ? 0 : 0)} cy={-104 + Math.floor(j / 3) * 64} r={9} fill="#fff" opacity={j % 3 === 1 ? 0 : 0.5} />)}{done && <Bow x={0} y={-190 + sq} s={0.92} c={c2 === '#fff' ? '#ffffff' : c2} tail={false} />}</g>; })}
    <g><rect x={780} y={60} width={360} height={200} rx={26} fill="#ffb92e" /><rect x={780} y={60} width={360} height={44} rx={22} fill="#ffd574" /><circle cx={870} cy={170} r={40} fill="#fff" /><path d="M-4 0L0 -32L4 0Z" transform={`translate(870 170) rotate(${-70 + pr * 150})`} fill="#ff5c8a" stroke="#ff5c8a" strokeWidth={4} />{[0, 1, 2].map((i) => <circle key={i} cx={980 + i * 50} cy={170} r={17} fill={(k + i) % 3 === 0 ? '#ff5c8a' : '#e69a10'} />)}
      <rect x={905} y={250} width={110} height={70} fill="#26335f" /><rect x={936} y={310} width={48} height={70 + pr * 92} fill="#c4d0f0" /><rect x={936} y={310} width={14} height={70 + pr * 92} fill="#fff" /><rect x={880} y={372 + pr * 92} width={160} height={44} rx={10} fill="#3d4f8a" />{u < 0.15 && <Bow x={960} y={438 + pr * 92} s={0.92} c={['#ffffff', '#ff5c8a', '#ffe27a'][((-k) % 3 + 3) % 3]} tail={false} />}{u > 0.45 && <g transform={`translate(0 ${-60 + 60 * seg(u, 0.45, 0.8)})`} opacity={seg(u, 0.45, 0.6)}><Bow x={960} y={438} s={0.92} c={['#ffffff', '#ff5c8a', '#ffe27a'][((-(k + 1)) % 3 + 3) % 3]} tail={false} /></g>}
      <rect x={740} y={60} width={40} height={690} rx={8} fill="#3d4f8a" /><rect x={1140} y={60} width={40} height={690} rx={8} fill="#3d4f8a" /></g>
    {[0, 1, 2, 3, 4, 5].map((i) => { const a = Math.PI * (1.05 + i * 0.18), v = cl((u - 0.14) / 0.22); return v > 0 && v < 1 ? <path key={i} d={star(18, 7, 4)} fill="#ff5c8a" transform={`translate(${960 + Math.cos(a) * (150 + v * 110)} ${by - 180 + Math.sin(a) * (60 + v * 90)}) scale(${1 - v})`} /> : null; })}
  </Svg></AbsoluteFill>;
};
