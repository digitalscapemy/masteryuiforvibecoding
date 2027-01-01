import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** menara dengan panel fasad kelopak ikut matahari | buka tutup gelombang */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const S = 62, PX = (() => { const o: number[][] = []; for (let j = 0; j < 17; j++) for (let i = 0; i < 7; i++) o.push([1170 + i * S * 1.02 + (j % 2) * S * 0.51, 150 + j * S * 0.885]); return o; })();
const S0: React.FC = () => {
  const t = useT();
const a = Math.PI * (0.5 + 0.38 * wave(t, 1, 0.25)), sx = 960 + Math.cos(a) * 800, sy = 860 - Math.sin(a) * 720, hot = (x: number, y: number) => Math.exp(-(((x - 1390) / 230 - Math.cos(a) * 1.7) ** 2) * 0.9);
return <>
  <Bg c={['#9fdbe0', '#d5efe6', '#fbe9c8']} /><Gl x={sx} y={sy} r={330} c="#fff1b8" /><circle cx={sx} cy={sy} r={74} fill="#ffd45a" />
  {[[60, 760, 150, '#b9ddd6'], [240, 640, 120, '#a8d2cc'], [400, 800, 180, '#b9ddd6'], [640, 700, 110, '#a8d2cc'], [790, 820, 200, '#b9ddd6'], [1700, 720, 130, '#a8d2cc'], [1810, 800, 140, '#b9ddd6']].map(([x, y, w, c], i) => <path key={i} d={`M${x} 1000V${y}${i % 2 ? `q${+w / 2} -70 ${w} 0` : `h${w}`}V1000Z`} fill={c as string} />)}
  <path d="M-10 990Q500 930 960 980T1940 960V1100H-10Z" fill="#e8c98f" /><path d="M-10 1040Q600 990 1940 1030V1100H-10Z" fill="#d9b574" /><Sd x={1440} y={1004} rx={420} ry={30} c="#6a4a1e" o={0.5} />
  <rect x={1126} y={96} width={500} height={906} rx={26} fill="#2f7f88" /><rect x={1126} y={96} width={120} height={906} rx={26} fill="#3f98a0" /><rect x={1160} y={66} width={432} height={40} rx={12} fill="#f4f7f2" />
  <defs><clipPath id="tw"><rect x={1140} y={118} width={472} height={846} rx={14} /></clipPath></defs><g clipPath="url(#tw)"><rect x={1140} y={118} width={472} height={846} fill="#1f5f6c" />
    {PX.map(([x, y], i) => { const h = hot(x, y), cl = ss(0.05, 0.95, h * (0.9 + 0.1 * wave(t, 2, y / 900))), w = mix(0.2, 0.97, cl); return <g key={i} transform={`translate(${x} ${y})`}><circle r={S * 0.5} fill={cm('#56b6b8', '#ffd98a', h * 0.5)} /><circle cx={-8} cy={-8} r={9} fill="#d8fbf4" opacity={0.6 * (1 - cl)} />{N(6).map((j) => <path key={j} d={`M0 ${-S * 0.56}L${S * 0.285 * w} ${-S * 0.49 + (1 - w) * 0}L0 ${-S * 0.52 * (1 - w) - 0}L${-S * 0.285 * w} ${-S * 0.49}Z`} fill={j % 2 ? '#fdf8ea' : '#e9dfc6'} stroke="#c9ba95" strokeWidth={1.6} transform={`rotate(${j * 60})`} />)}</g>; })}</g>
  <rect x={1300} y={930} width={152} height={74} rx={8} fill="#123f49" /><path d="M1376 930V1004" stroke="#56b6b8" strokeWidth={5} />
  {[[1040, 1000, 1], [960, 1014, 0.8], [1720, 1000, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-5 0Q4 -70 0 -130H10Q12 -70 9 0Z" fill="#8a5f36" />{N(7).map((j) => <path key={j} d="M4 -128Q50 -170 92 -118Q46 -140 4 -128Z" fill={j % 2 ? '#3f9a6a' : '#57b27c'} transform={`rotate(${j * 51 + 3 * wave(t, 2, j * 0.1 + i * 0.2)} 4 -128)`} />)}</g>)}
</>;
};

export const Z0655PetalFacade: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
