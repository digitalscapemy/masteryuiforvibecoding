import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

/** lilin batang panjang pelbagai tinggi | nyalaan condong bergilir | meja batu hitam | hadapan | minimal siluet | hitam, gading, ambar | atas */
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const Lg: React.FC<{id: string; s: (string | number)[][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1] as string} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
/** Cahaya lembut tanpa blur. */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'gl' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.25" stopColor={c} stopOpacity={0.55} /><stop offset="0.6" stopColor={c} stopOpacity={0.14} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#gl${c.slice(1)})`} /></g>;
/** Laluan nyalaan: tapak di (0,0), tinggi h. */
const flame = (t: number, ph: number, h: number, k = 1) => { const a = (wave(t, 7, ph) * 0.1 + wave(t, 11, ph * 1.7) * 0.07) * h * k, q = h * (1 + 0.06 * wave(t, 13, ph)); return `M0 0C${-h * 0.34} ${-h * 0.06} ${-h * 0.3 + a * 0.3} ${-q * 0.45} ${a} ${-q}C${h * 0.34 + a * 0.3} ${-q * 0.45} ${h * 0.32} ${-h * 0.06} 0 0Z`; };


export const C0381TaperCandles: React.FC = () => {
  const t = useT();
const C = many(13, 17, (r, i) => [200 + i * 127, 230 + r() * 260 + (i % 3 === 1 ? 70 : 0), r()]);
  return <AbsoluteFill><Svg><defs><Lg id="bg" s={[[0, '#14110f'], [1, '#2a1c12']]} /><Lg id="wx" a={[0, 0, 1, 0]} s={[[0, '#8a7350'], [0.3, '#fff4dc'], [0.55, '#e9d5ac'], [1, '#6a5232']]} /><Lg id="st" u a={[0, 880, 0, 1080]} s={[[0, '#2f2a28'], [0.15, '#151211'], [1, '#080706']]} /><Lg id="tp" s={[[0, '#ffb04a', 0.95], [0.5, '#ff9a3a', 0.25], [1, '#ff9a3a', 0]]} /></defs><rect width={W} height={H} fill="url(#bg)" /><Gl x={960} y={600} r={1100} c="#c8702a" o={0.4 + 0.03 * wave(t, 3)} ry={480} /><rect y={880} width={W} height={200} fill="url(#st)" /><path d="M0 882H1920" stroke="#8a6a4a" strokeWidth={3} opacity={0.7} />
    {C.map(([x, h, p], i) => { const g = Math.exp(-Math.pow((md(t * 2 - i / 15) - 0.5) * 6, 2)), ln = g * 34, y = 866 - h; return <g key={i}><g transform={`translate(${x} 896) scale(1 -1)`} opacity={0.22}><rect x={-13} y={0} width={26} height={Math.min(170, h)} fill="#f4dcae" /></g><Gl x={x + ln * 0.4} y={y - 50} r={170} c="#ffae4a" o={0.6 - g * 0.15} /><path d={`M${x - 15} 866L${x - 9} ${y}Q${x} ${y - 7} ${x + 9} ${y}L${x + 15} 866Z`} fill="url(#wx)" /><path d={`M${x - 15} 866L${x - 9} ${y}Q${x} ${y - 7} ${x + 9} ${y}L${x + 15} 866Z`} fill="url(#tp)" />{p > 0.35 && <path d={`M${x + 8} ${y + 2}q8 ${20 + p * 50} 3 ${30 + p * 60}q-7 6 -8 -4Z`} fill="#fff6e0" />}<path d={`M${x - 52} 884Q${x} 896 ${x + 52} 884L${x + 42} 870Q${x + 24} 864 ${x + 20} 842H${x - 20}Q${x - 24} 864 ${x - 42} 870Z`} fill="#0e0c0b" stroke="#b08a50" strokeWidth={3} /><path d={`M${x} ${y}V${y - 15}`} stroke="#2a1408" strokeWidth={4} /><g transform={`translate(${x} ${y - 9}) skewX(${-ln * 0.8})`}><path d={flame(t, p, 88 - g * 18, 0.6)} fill="#ff9a2e" /><path d={flame(t, p, 56 - g * 10, 0.6)} fill="#ffe08a" /><path d={flame(t, p, 24, 0.5)} fill="#7aa8ff" opacity={0.6} /></g></g>; })}</Svg></AbsoluteFill>;
};
