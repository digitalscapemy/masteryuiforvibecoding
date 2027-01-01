import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

/** tingkap kaca patri kotak hadiah | cahaya bergerak melalui kaca | dinding gelap | hadapan | kaca warna | delima, ambar, biru | kanan */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const GL: [string, string][] = (() => { const o: [string, string][] = [], r = mulberry32(5); const ry = Array.from({length: 24}, (_, i) => i); ry.forEach((i) => { const a = (i / 24) * TAU, b = ((i + 1) / 24) * TAU; [[250, 400], [400, 560], [560, 980]].forEach(([p, q], k) => { const o1 = k % 2 ? 0.13 : 0; o.push([pl([[620 + Math.cos(a + o1) * p, 560 + Math.sin(a + o1) * p], [620 + Math.cos(a + o1) * q, 560 + Math.sin(a + o1) * q], [620 + Math.cos(b + o1) * q, 560 + Math.sin(b + o1) * q], [620 + Math.cos(b + o1) * p, 560 + Math.sin(b + o1) * p]]), [['#f6c64a', '#f0a22e', '#ffe08a'], ['#3f78d0', '#2450a8', '#68a0ea'], ['#1f3f8c', '#2a8f9a', '#162c6a']][k][Math.floor(r() * 3)]]); }); }); return o; })();
const BX: [string, string][] = [[pl([[360, 500], [560, 500], [560, 690], [360, 690]]), '#d3253c'], [pl([[360, 690], [560, 690], [560, 880], [360, 880]]), '#a8162e'], [pl([[560, 500], [680, 500], [680, 690], [560, 690]]), '#ffd25a'], [pl([[560, 690], [680, 690], [680, 880], [560, 880]]), '#eda62a'], [pl([[680, 500], [880, 500], [880, 690], [680, 690]]), '#b81c34'], [pl([[680, 690], [880, 690], [880, 880], [680, 880]]), '#8c1028'], [pl([[330, 410], [560, 410], [560, 500], [330, 500]]), '#f04a58'], [pl([[560, 410], [680, 410], [680, 500], [560, 500]]), '#ffe69a'], [pl([[680, 410], [910, 410], [910, 500], [680, 500]]), '#cf2a42'], ['M620 410C560 330 430 230 380 290C340 350 460 410 620 410Z', '#ffd25a'], ['M620 410C680 330 810 230 860 290C900 350 780 410 620 410Z', '#eda62a'], ['M600 396C540 340 460 290 430 314C420 340 500 380 600 396Z', '#b86a12'], ['M640 396C700 340 780 290 810 314C820 340 740 380 640 396Z', '#a85c0c'], ['M580 380Q620 350 660 380Q680 410 660 436Q620 460 580 436Q560 410 580 380Z', '#fff0b8']];

export const C0288LeadedGift: React.FC = () => {
  const t = useT();
const lt = (d: string, i: number) => { const m = d.match(/-?[\d.]+/g)!.map(Number), x = m[0], y = m[1]; return 0.32 * pulse(t, md((x + y * 0.5) / 2100), 0.1) + 0.1 * wave(t, 2, i * 0.37); };
  const P = ({d, c, i}: {d: string; c: string; i: number}) => { const l = lt(d, i); return <path d={d} fill={l > 0 ? mix(c, '#fff8d8', l * 1.5) : mix(c, '#0a0a20', -l * 1.6)} stroke="#15131c" strokeWidth={10} strokeLinejoin="round" />; };
  return <AbsoluteFill><Svg>
    <defs><clipPath id="wn"><path d="M150 1080V500A470 470 0 0 1 1090 500V1080Z" /></clipPath><Lg id="rm" a={[0, 0, 1, 0]} s={[[0, '#1c1712'], [1, '#2c241b']]} /></defs><rect width={W} height={H} fill="url(#rm)" />
    {[['#f04a58', 0], ['#ffd25a', 1], ['#68a0ea', 2], ['#3fb0b8', 3]].map(([c, i]) => <path key={i} d={pl([[1060, 260 + (i as number) * 150], [1060, 380 + (i as number) * 150], [2000, 660 + (i as number) * 190 + wave(t, 1, (i as number) * 0.2) * 26], [2000, 420 + (i as number) * 190 + wave(t, 1, (i as number) * 0.2) * 26]])} fill={c as string} opacity={0.07 + 0.04 * wave(t, 2, (i as number) * 0.24)} />)}
    <path d="M110 1080V500A510 510 0 0 1 1130 500V1080Z" fill="#4a3c2c" /><path d="M128 1080V500A492 492 0 0 1 1112 500V1080Z" fill="#2c241b" />
    <g clipPath="url(#wn)"><rect width={1200} height={H} fill="#15131c" /><circle cx={620} cy={560} r={250} fill="#ffe9a8" />{GL.map((g, i) => <P key={i} d={g[0]} c={g[1]} i={i} />)}{BX.map((g, i) => <P key={i} d={g[0]} c={g[1]} i={i + 9} />)}<path d="M150 900H1090V1080H150Z" fill="#15131c" />{Array.from({length: 8}, (_, i) => <P key={i} d={pl([[160 + i * 118, 908], [268 + i * 118, 908], [268 + i * 118, 1080], [160 + i * 118, 1080]])} c={i % 2 ? '#2a8f5a' : '#1f6e46'} i={i} />)}{Array.from({length: 7}, (_, i) => <path key={i} d={`M150 ${120 + i * 150}H1090`} stroke="#15131c" strokeWidth={4} opacity={0.5} />)}</g>
    <path d="M150 1080V500A470 470 0 0 1 1090 500V1080" fill="none" stroke="#0c0a0e" strokeWidth={18} />
    {many(36, 8, (r) => [1120 + r() * 760, r(), r(), 1.5 + r() * 3]).map((p, i) => { const u = md(p[1] + t); return <circle key={i} cx={p[0] + wave(t, 1, p[2]) * 30} cy={1000 - u * 900} r={p[3]} fill="#ffe9c0" opacity={Math.sin(u * Math.PI) * 0.45} />; })}
  </Svg></AbsoluteFill>;
};
