import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

/** kad timbul terbuka menjadi kek dan rumah | lapisan kertas bangun dan lipat | meja | depan | pop-up kertas | koral, mint | atas */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
/** Laluan nyalaan: tapak di (0,0), tinggi h. */
const flame = (t: number, ph: number, h: number, k = 1) => { const a = (wave(t, 7, ph) * 0.1 + wave(t, 11, ph * 1.7) * 0.07) * h * k, q = h * (1 + 0.06 * wave(t, 13, ph)); return `M0 0C${-h * 0.34} ${-h * 0.06} ${-h * 0.3 + a * 0.3} ${-q * 0.45} ${a} ${-q}C${h * 0.34 + a * 0.3} ${-q * 0.45} ${h * 0.32} ${-h * 0.06} 0 0Z`; };
const Ly: React.FC<{y: number; k: number; children: React.ReactNode}> = ({y, k, children}) => k < 0.02 ? null : <g transform={`translate(960 ${y}) scale(1 ${k})`}>{children}</g>;

export const C0254PopUpCity: React.FC = () => {
  const t = (useT() + 0.5) % 1;
const o = hold(t, 0.06, 0.34, 0.74, 0.97), a = o * Math.PI * 0.5, up = Math.sin(a), bk = o;
  const sd = (d: string, c: string, k = 0.18) => <g><path d={d} fill="#5a1a2a" opacity={k} transform="translate(8 -6)" /><path d={d} fill={c} /></g>;
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#bfe8d8'], [0.66, '#d9f3e7'], [0.665, '#f6e3cf'], [1, '#edd0b4']]} /></defs><rect width={W} height={H} fill="url(#bg)" />
    <Sh x={960} y={940} r={760} k={0.13} o={0.4} c="#6a3a2a" />
    <path d={pl([[380, 800], [1540, 800], [1540 - 60 * (1 - up), 800 - 500 * up - 4], [380 + 60 * (1 - up), 800 - 500 * up - 4]])} fill="#f27d6b" /><path d={pl([[410, 790], [1510, 790], [1510 - 56 * (1 - up), 800 - 478 * up - 4], [410 + 56 * (1 - up), 800 - 478 * up - 4]])} fill="#f9a48f" />
    <path d={pl([[380, 800], [1540, 800], [1680, 1000], [240, 1000]])} fill="#f27d6b" /><path d={pl([[404, 808], [1516, 808], [1642, 986], [278, 986]])} fill="#ffc9b4" /><path d="M240 1000H1680V1012H240Z" fill="#c9553f" />
    <Ly y={812} k={up * bk}>{sd('M-480 0V-170L-410 -230L-340 -170V-250L-262 -320L-184 -250V0ZM200 0V-240L280 -310L360 -240V-160L424 -214L490 -160V0Z', '#fff3e2')}{[[-440, -120], [-380, -120], [-290, -200], [-230, -200], [-290, -110], [-230, -110], [240, -190], [310, -190], [240, -100], [310, -100], [396, -110], [446, -110]].map((w, i) => <rect key={i} x={w[0]} y={w[1]} width={34} height={46} rx={17} fill={pulse(t, md(i * 0.37), 0.2) > 0.3 ? '#ffd15c' : '#9ad6c4'} />)}</Ly>
    <Ly y={856} k={up * bk}>{sd('M-210 0V-130H-150V-236H-96V-320H96V-236H150V-130H210V0Z', '#f58ea6')}<path d="M-210 -130H210V-108Q175 -74 140 -108Q105 -74 70 -108Q35 -74 0 -108Q-35 -74 -70 -108Q-105 -74 -140 -108Q-175 -74 -210 -108ZM-150 -236H150V-216Q112 -184 75 -216Q37 -184 0 -216Q-37 -184 -75 -216Q-112 -184 -150 -216ZM-96 -320H96V-304Q64 -276 32 -304Q0 -276 -32 -304Q-64 -276 -96 -304Z" fill="#fff" />{[-60, 0, 60].map((x, i) => <g key={i}><rect x={x - 8} y={-390} width={16} height={70} fill={['#48b59a', '#ffb83d', '#48b59a'][i]} /><path d={flame(t, i * 0.3, 44)} transform={`translate(${x} -392)`} fill="#ff8a3a" /><path d={flame(t, i * 0.3, 24)} transform={`translate(${x} -393)`} fill="#fff2b0" /></g>)}{[-160, -80, 0, 80, 160].map((x, i) => <circle key={i} cx={x} cy={-40} r={14} fill={['#ffb83d', '#48b59a', '#fff'][i % 3]} />)}</Ly>
    <Ly y={920} k={up * bk}>{sd('M-560 0Q-540 -70 -490 -60Q-470 -120 -410 -92Q-350 -110 -340 -50Q-300 -50 -290 0ZM290 0Q300 -50 340 -54Q360 -110 416 -90Q470 -116 490 -60Q540 -70 560 0Z', '#48b59a')}{[-500, -410, -330, 340, 430, 510].map((x, i) => <g key={i} transform={`translate(${x} -40)`}>{[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={Math.cos(j * 1.257) * 12} cy={Math.sin(j * 1.257) * 12} r={10} fill={i % 2 ? '#fff' : '#ffb83d'} />)}<circle r={8} fill="#f27d6b" /></g>)}</Ly>
    {o > 0.3 && <g opacity={seg(o, 0.3, 0.7)}><path d={`M420 ${800 - 440 * up}Q690 ${860 - 440 * up + wave(t, 2) * 8} 960 ${806 - 440 * up}T1500 ${800 - 440 * up}`} stroke="#8a3a3a" strokeWidth={4} fill="none" />{Array.from({length: 14}, (_, i) => { const v = (i + 0.5) / 14, x = 420 + v * 1080, y = 800 - 440 * up + Math.abs(Math.sin(v * TAU)) * 32 * (v < 0.5 ? 1 : -0.2); return <path key={i} d={`M${x - 24} ${y}h48l-24 ${50 + wave(t, 3, v) * 6}Z`} fill={['#48b59a', '#ffb83d', '#fff', '#f58ea6'][i % 4]} />; })}</g>}
    {many(22, 6, (r) => [r() * TAU, r(), r()]).map((p, i) => { const v = md(t * 3 + p[1]); return <rect key={i} x={-7} y={-5} width={14} height={10} fill={['#48b59a', '#ffb83d', '#fff', '#e0506a'][i % 4]} transform={`translate(${960 + Math.cos(p[0]) * v * 620} ${560 - Math.sin(v * Math.PI) * 360 * p[2] + v * 260}) rotate(${v * 500 + i * 40}) scale(${Math.sin(v * Math.PI) * o})`} />; })}
  </Svg></AbsoluteFill>;
};
