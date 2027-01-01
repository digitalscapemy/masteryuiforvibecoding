import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** tirai kertas terbuka dedah hadiah besar | tirai tarik, lampu menyapu | teater mainan | depan | diorama kertas | merah marun, emas | tepi */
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
/** Lengkung licin melalui titik. */
const sp = (p: number[][], z = false) => { const n = p.length, q = (i: number) => z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const star = (R: number, r = R * 0.45, n = 5) => pl(Array.from({length: n * 2}, (_, i) => { const a = (i / n) * Math.PI - Math.PI / 2, k = i % 2 ? r : R; return [Math.cos(a) * k, Math.sin(a) * k]; }));
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
/** Simpul reben rata dua gelung dengan ekor. */
const Bow: React.FC<{x: number; y: number; s: number; c: string; f?: number; a?: number; tail?: boolean}> = ({x, y, s, c, f = 0, a = 0, tail = true}) => { const d = mix(c, '#20061c', 0.3), l = mix(c, '#ffffff', 0.28); return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{tail && <><path d={`M-4 4C-20 30 ${-34 + f * 8} 50 ${-46 + f * 14} 88L${-30 + f * 14} 80L${-16 + f * 14} 96C${-8 + f * 6} 60 4 30 6 6Z`} fill={d} /><path d={`M4 4C20 30 ${34 + f * 8} 50 ${46 + f * 14} 88L${30 + f * 14} 80L${16 + f * 14} 96C${8 + f * 6} 60 -4 30 -6 6Z`} fill={mix(c, '#20061c', 0.18)} /></>}{[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1) rotate(${f * 4 * k})`}><path d="M0 0C20 -46 84 -66 96 -34C106 -4 92 34 66 30C40 26 16 12 0 0Z" fill={c} /><path d="M6 -2C34 -18 66 -18 78 -6C70 12 44 12 6 2Z" fill={d} /><path d="M18 -22C40 -44 74 -50 84 -34C66 -38 42 -32 18 -22Z" fill={l} /></g>)}<path d="M-15 -14Q0 -20 15 -14Q20 0 15 14Q0 20 -15 14Q-20 0 -15 -14Z" fill={c} /><path d="M-9 -11Q-13 0 -9 11M2 -13Q-2 0 2 13" stroke={d} strokeWidth={2.5} fill="none" /></g>; };


export const C0293SpotlightReveal: React.FC = () => {
  const t = (useT() + 0.5) % 1;
const o = hold(t, 0.08, 0.36, 0.74, 0.98), P = 9;
  const cur = (k: number) => { const w = 640 - o * 470; return <g transform={`translate(${k > 0 ? 960 : 960} 0) scale(${k} 1)`}>{Array.from({length: P}, (_, i) => { const x0 = 640 - w + (i / P) * w, x1 = 640 - w + ((i + 1) / P) * w, b = 870 + 8 * wave(t, 2, i * 0.15) - (1 - i / P) * o * 30; return <g key={i}><path d={`M${x0} 120H${x1}V${b}Q${(x0 + x1) / 2} ${b + 22} ${x0} ${b}Z`} fill={i % 2 ? '#a81a2e' : '#c8283c'} /><path d={`M${x0 + (x1 - x0) * 0.2} 120H${x0 + (x1 - x0) * 0.45}V${b}H${x0 + (x1 - x0) * 0.2}Z`} fill="#fff" opacity={0.12} /><path d={`M${x0} ${b - 34}H${x1}V${b - 18}H${x0}Z`} fill="#f0b93a" /></g>; })}<path d={`M${640 - w} 120V870`} stroke="#5a0a1a" strokeWidth={8} opacity={0.5} /></g>; };
  return <AbsoluteFill><Svg>
    <defs><Rg id="bg" c={[0.5, 0.45, 0.75]} s={[[0, '#4a2f6e'], [1, '#1d1034']]} /><Lg id="sp" s={[[0, '#fff3c8', 0.75], [1, '#fff3c8', 0.06]]} /><Lg id="fr" s={[[0, '#ffd873'], [1, '#c98a24']]} /></defs><rect width={W} height={H} fill="#e9d9f5" />{Array.from({length: 14}, (_, i) => <rect key={i} x={i * 140} width={70} height={H} fill="#dfcbef" />)}
    <rect x={300} y={100} width={1320} height={800} fill="url(#bg)" />{[0, 1, 2].map((i) => <path key={i} d={`M300 ${700 + i * 50}Q${630} ${640 + i * 60} 960 ${700 + i * 50}T1620 ${700 + i * 50}V900H300Z`} fill={['#5d3f8a', '#50357a', '#432b68'][i]} />)}{many(22, 4, (r) => [330 + r() * 1260, 140 + r() * 440, r()]).map((p, i) => <path key={i} d={star(13, 5)} transform={`translate(${p[0]} ${p[1]}) rotate(${i * 30}) scale(${0.6 + 0.5 * wave(t, 2, p[2])})`} fill="#ffe08a" />)}
    <path d="M300 860H1620V900H300Z" fill="#8a5a34" />
    {[-1, 1].map((k) => <path key={k} d={pl([[960 + k * 560, 110], [960 + k * 590, 110], [960 + k * (150 + 130 * wave(t, 1, 0.1)) + 210, 872], [960 + k * (150 + 130 * wave(t, 1, 0.1)) - 210, 872]])} fill="url(#sp)" opacity={0.5} />)}
    <g transform={`translate(960 872) scale(${0.95 + o * 0.08 + 0.012 * wave(t, 4)})`}><ellipse rx={290} ry={22} fill="#1a0c2a" opacity={0.5} /><rect x={-210} y={-350} width={420} height={350} fill="#2fb7c4" /><path d="M60 -350H210V0H60Z" fill="#1f95a4" /><rect x={-232} y={-430} width={464} height={92} fill="#56d0da" /><path d="M60 -430H232V-338H60Z" fill="#35b2c0" /><rect x={-40} y={-430} width={80} height={430} fill="#ffcf4a" /><rect x={12} y={-430} width={28} height={430} fill="#dca02a" /><Bow x={0} y={-448} s={1.9} c="#ffcf4a" f={wave(t, 2)} /></g>
    {many(40, 9, (r) => [330 + r() * 1260, r(), r()]).map((p, i) => { const u = md(p[1] + t * 2); return <rect key={i} x={-8} y={-5} width={16} height={10} fill={['#ffcf4a', '#ff6f7f', '#56d0da', '#fff'][i % 4]} transform={`translate(${p[0] + wave(t, 2, p[2]) * 20} ${130 + u * 740}) rotate(${u * 700})`} opacity={o} />; })}
    <clipPath id="st"><rect x={300} y={100} width={1320} height={800} /></clipPath><g clipPath="url(#st)">{cur(1)}{cur(-1)}<path d={'M300 100H1620V210' + Array.from({length: 8}, (_, i) => `Q${1620 - i * 165 - 82} ${300 + 8 * wave(t, 2, i * 0.12)} ${1620 - (i + 1) * 165} 210`).join('') + 'Z'} fill="#c8283c" /><path d={'M1620 196' + Array.from({length: 8}, (_, i) => `Q${1620 - i * 165 - 82} ${286 + 8 * wave(t, 2, i * 0.12)} ${1620 - (i + 1) * 165} 196`).join('')} stroke="#f0b93a" strokeWidth={14} fill="none" /></g>
    <path d="M240 950V90Q240 40 300 40H1620Q1680 40 1680 90V950H1620V100H300V950Z" fill="url(#fr)" /><path d="M300 950V100H1620V950" stroke="#8a5a14" strokeWidth={6} fill="none" />{Array.from({length: 17}, (_, i) => <circle key={i} cx={300 + i * 82.5} cy={70} r={14} fill={(Math.floor(t * 12 + 1e-6) + i) % 3 ? '#fff6d0' : '#ffffff'} stroke="#c98a24" strokeWidth={3} opacity={(Math.floor(t * 12 + 1e-6) + i) % 3 ? 0.55 : 1} />)}<path d="M200 900H1720V1000H200Z" fill="#a8703a" /><path d="M200 900H1720V924H200Z" fill="#ffd873" /><path d="M160 1000H1760V1080H160Z" fill="#8a5a2c" />
  </Svg></AbsoluteFill>;
};
