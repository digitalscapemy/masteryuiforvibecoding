import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** stegosaurus berplat lilin | nyalaan menari, berjalan di tempat | hutan senja | sisi | ilustrasi malam | ungu, jingga | atas */
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Laluan nyalaan: tapak di (0,0), tinggi h. */
const flame = (t: number, ph: number, h: number, k = 1) => { const a = (wave(t, 7, ph) * 0.1 + wave(t, 11, ph * 1.7) * 0.07) * h * k, q = h * (1 + 0.06 * wave(t, 13, ph)); return `M0 0C${-h * 0.34} ${-h * 0.06} ${-h * 0.3 + a * 0.3} ${-q * 0.45} ${a} ${-q}C${h * 0.34 + a * 0.3} ${-q * 0.45} ${h * 0.32} ${-h * 0.06} 0 0Z`; };


export const C0303StegoCandles: React.FC = () => {
  const t = useT();
const wk = (p: number) => wave(t, 4, p), b = Math.abs(wave(t, 4)) * -9, sc = -md(t * 2) * 960;
  const leg = (x: number, p: number, c: string) => { const a = wk(p) * 17, l = Math.max(0, wk(p + 0.25)) * 12; return <g transform={`translate(${x} ${700 + b}) rotate(${a})`}><path d={`M-44 -40H44L38 ${190 - l}Q0 ${206 - l} -40 ${190 - l}Z`} fill={c} />{[-24, 0, 24].map((q) => <ellipse key={q} cx={q} cy={190 - l} rx={11} ry={8} fill="#ffe9c8" />)}</g>; };
  const K = [[-250, 600, 70, 0], [-160, 534, 100, 0.2], [-60, 492, 124, 0.45], [50, 480, 132, 0.7], [160, 506, 112, 0.9], [254, 566, 84, 0.33]];
  return <AbsoluteFill><Svg>
    <defs><Lg id="bg" s={[[0, '#241350'], [0.55, '#6a2f7a'], [0.85, '#e0705a'], [1, '#f5a05a']]} /><Lg id="sg" s={[[0, '#9a78e8'], [0.6, '#6f4cc4'], [1, '#4f3098']]} /></defs><rect width={W} height={H} fill="url(#bg)" />
    {many(50, 3, (r) => [r() * W, r() * 420, r()]).map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={2.4} fill="#ffe9c8" opacity={0.4 + 0.5 * wave(t, 2, p[2])} />)}
    <g transform={`translate(${-md(t) * 960} 0)`}>{[0, 1, 2].map((k) => [[80, 1], [340, 0.8], [560, 1.15], [820, 0.9]].map((p, i) => <path key={`${k}${i}`} d="M-90 0L-20 -150H-60L-8 -270H-40L0 -380L40 -270H8L60 -150H20L90 0Z" fill="#4a2468" transform={`translate(${k * 960 + p[0]} 830) scale(${p[1]})`} />))}</g>
    <g transform={`translate(${sc} 0)`}>{[0, 1, 2].map((k) => <g key={k} transform={`translate(${k * 960} 0)`}>{[[120, 1], [700, 1.2]].map((p, i) => <g key={i} transform={`translate(${p[0]} 880) scale(${p[1]})`} fill="#2c1448"><rect x={-20} y={-420} width={40} height={430} /><ellipse cy={-470} rx={170} ry={130} /><ellipse cx={-90} cy={-400} rx={110} ry={80} /><ellipse cx={100} cy={-400} rx={110} ry={80} /></g>)}</g>)}</g>
    <path d="M0 860H1920V1080H0Z" fill="#1c0c34" /><Gl x={960} y={520} r={700} c="#ffae4a" o={0.5 + 0.06 * wave(t, 7)} /><Gl x={960} y={890} r={640} ry={80} c="#ffae4a" o={0.5} />
    {leg(770, 0.5, '#4f3098')}{leg(1120, 0, '#4f3098')}
    <g transform={`translate(960 ${b})`}>{K.map(([x, y, h, p], i) => <g key={i} transform={`translate(${x} ${y + 30}) rotate(${x * 0.06})`}><Gl x={0} y={-h - 40} r={130} c="#ffc45a" o={0.7} /><rect x={-22} y={-h} width={44} height={h + 20} rx={8} fill={['#ff7a9a', '#4fc8d8', '#ffd24a'][i % 3]} />{[0, 1, 2, 3].map((j) => <path key={j} d={`M-22 ${-h + 14 + j * 34}L22 ${-h - 4 + j * 34}V${-h + 8 + j * 34}L-22 ${-h + 26 + j * 34}Z`} fill="#fff" opacity={h > 40 + j * 30 ? 0.8 : 0} />)}<path d={`M0 ${-h}v-14`} stroke="#3a2040" strokeWidth={5} /><path d={flame(t, p, 78)} transform={`translate(0 ${-h - 6})`} fill="#ff8a1f" /><path d={flame(t, p, 46)} transform={`translate(0 ${-h - 7})`} fill="#fff2a8" /></g>)}
      <path d={`M-280 700C-400 700 -500 ${650 + wave(t, 2) * 20} -600 ${560 + wave(t, 2, 0.1) * 40}C-560 ${700 + wave(t, 2) * 20} -420 770 -270 770Z`} fill="url(#sg)" />{[0, 1].map((i) => <path key={i} d={`M${-556 + i * 44} ${610 + i * 30 + wave(t, 2, 0.1) * 30}l-22 -52l44 26Z`} fill="#ffe9c8" />)}<path d="M-330 740C-330 590 -180 520 0 516C180 520 300 600 330 690C420 690 500 710 540 756C560 800 500 824 420 812C300 800 200 830 0 836C-180 836 -330 820 -330 740Z" fill="url(#sg)" />{[[-180, 640, 28], [-90, 700, 20], [20, 620, 32], [120, 700, 22], [190, 640, 18]].map((c, i) => <circle key={i} cx={c[0]} cy={c[1]} r={c[2]} fill="#b9a0f5" opacity={0.5} />)}<circle cx={452} cy={744} r={12} fill="#1c0c34" /><circle cx={448} cy={740} r={4} fill="#fff" /><path d="M500 790Q520 796 536 782" stroke="#33206a" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={440} cy={782} r={15} fill="#ff8fa0" opacity={0.5} /></g>
    {leg(850, 0, '#7f5cd4')}{leg(1200, 0.5, '#7f5cd4')}
    <g transform={`translate(${-md(t * 4) * 480} 0)`}>{Array.from({length: 46}, (_, i) => { const q = (i * 37) % 48; return <path key={i} d={`M${i * 60} 1080q${6 + wave(t, 2, i * 0.125) * 6} -${60 + q} ${14 + wave(t, 2, i * 0.125) * 10} -${100 + ((i % 8) * 13) % 50}q4 60 20 ${100 + ((i % 8) * 13) % 50}Z`} fill="#10061f" />; })}</g>
    {many(18, 8, (r) => [200 + r() * 1500, r(), r()]).map((p, i) => { const u = md(p[1] + t); return <circle key={i} cx={p[0] + wave(t, 2, p[2]) * 24} cy={880 - u * 760} r={4} fill="#ffc45a" opacity={Math.sin(u * Math.PI) * 0.8} />; })}
  </Svg></AbsoluteFill>;
};
