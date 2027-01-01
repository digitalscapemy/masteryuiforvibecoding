import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** panel kaca lili berbingkai plumbum | cahaya melintas di belakang | tingkap | hadapan | kaca warna | hijau, putih, ambar | kanan */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; s: (string | number)[][]; c?: number[]; u?: boolean}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const PN = many(70, 15, (r) => { const i = Math.floor(r() * 1000); return [r(), r(), i % 5]; });

export const C0391TiffanyLilies: React.FC = () => {
  const t = useT();
const LD = '#1a1512', lx = md(t) * 2700 - 400, ly = 430 + wave(t, 1) * 160;
  const cells: React.ReactNode[] = [], cols = 12, rows = 7, v = (i: number, j: number) => { const p = PN[(i * 7 + j * 13) % 70]; return [i * 160 + (i > 0 && i < cols ? (p[0] - 0.5) * 70 : 0), j * 154.3 + (j > 0 && j < rows ? (p[1] - 0.5) * 60 : 0)]; };
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const q = PN[(i * 5 + j * 11) % 70], c = ['#e9b04e', '#f2c86e', '#d9984a', '#f6dc98', '#e4b868'][q[2]], A = mix(c, '#7ab8a0', cl((j - 3.4) / 3)); cells.push(<path key={`${i}-${j}`} d={pl([v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1)])} fill={A} stroke={LD} strokeWidth={9} />); }
  const Pe = ({a, l, w, c}: {a: number; l: number; w: number; c: string}) => <g transform={`rotate(${a})`}><path d={`M0 0C${-w} ${-l * 0.3} ${-w * 0.9} ${-l * 0.75} 0 ${-l}C${w * 0.9} ${-l * 0.75} ${w} ${-l * 0.3} 0 0Z`} fill={c} stroke={LD} strokeWidth={9} strokeLinejoin="round" /><path d={`M0 -10L0 ${-l * 0.82}`} stroke={LD} strokeWidth={5} /><path d={`M0 0C${w * 0.9} ${-l * 0.75} ${w} ${-l * 0.3} 0 0Z`} fill="#d8e8c8" opacity={0.3} /></g>;
  const Li = ({x, y, s, a}: {x: number; y: number; s: number; a: number}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{[-64, 64, 0].map((q) => <Pe key={q} a={q} l={210} w={52} c="#e8efdf" />)}{[-100, 100, -34, 34].map((q, i) => <Pe key={q} a={q} l={i < 2 ? 170 : 226} w={56} c={i < 2 ? '#dfe9d8' : '#fbfdf4'} />)}<circle r={30} fill="#a8c870" stroke={LD} strokeWidth={8} />{[-46, -16, 16, 46].map((q) => <g key={q} transform={`rotate(${q})`}><path d="M0 -24V-96" stroke={LD} strokeWidth={6} /><ellipse cy={-106} rx={10} ry={18} fill="#e07a1e" stroke={LD} strokeWidth={5} /></g>)}</g>;
  return <AbsoluteFill><Svg><defs><Rg id="lt" s={[[0, '#fffbe4', 0.85], [0.4, '#fff0b8', 0.4], [1, '#fff0b8', 0]]} /><Lg id="vg" a={[0, 0, 1, 1]} s={[[0, '#2a1a08', 0], [1, '#14283a', 0.45]]} /></defs>{cells}
    {[['M330 1100C340 860 380 700 440 520', 28], ['M520 1100C560 900 680 760 800 640', 26], ['M260 1100C220 960 200 880 210 800', 24]].map(([d, w], i) => <g key={i} fill="none"><path d={d as string} stroke={LD} strokeWidth={(w as number) + 16} /><path d={d as string} stroke="#3f8a4a" strokeWidth={w as number} /></g>)}{[['M380 1100C300 960 120 900 40 700C200 760 360 880 430 1100Z', '#2f7a44'], ['M470 1100C540 900 700 820 980 850C820 900 640 980 560 1100Z', '#4f9a54'], ['M620 1100C700 980 900 960 1120 1020C960 1040 800 1060 720 1100Z', '#2f8a5a'], ['M90 1100C60 1000 -10 960 -60 940V1100Z', '#4f9a54'], ['M400 860C480 760 500 660 620 600C620 720 540 820 430 920Z', '#3f9a5a']].map(([d, c], i) => <path key={i} d={d} fill={c} stroke={LD} strokeWidth={9} strokeLinejoin="round" />)}
    <Li x={440} y={430} s={1.25} a={-8} /><Li x={830} y={610} s={0.95} a={26} /><Li x={200} y={770} s={0.78} a={-32} />
    <rect width={W} height={H} fill="url(#vg)" /><circle cx={lx} cy={ly} r={620} fill="url(#lt)" opacity={0.75 * Math.sin(md(t) * Math.PI)} /><circle cx={md(t + 0.5) * 2700 - 400} cy={620 - wave(t, 1) * 140} r={560} fill="url(#lt)" opacity={0.65 * Math.sin(md(t + 0.5) * Math.PI)} /><path d="M0 0H1920V1080H0ZM26 26V1054H1894V26Z" fillRule="evenodd" fill={LD} /></Svg></AbsoluteFill>;
};
