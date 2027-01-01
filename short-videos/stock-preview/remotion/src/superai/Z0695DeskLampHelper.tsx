import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** lampu meja robot mengikut pensel menggulung | kepala lampu jejak */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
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

const S0: React.FC = () => {
  const t = (useT() + 0.2) % 1;
const k = wave(t, 1), px = 1180 + 360 * k, BX = 1180, BY = 850, hx = mix(BX - 210, BX + 210, (k + 1) / 2), hy = 380 + 34 * Math.cos(TAU * t * 2), ex = BX + (hx < BX ? 1 : -1) * 0 + 150 - 60 * k, ey = 590, a = Math.atan2(BY - 30 - hy, px - hx) * 180 / Math.PI, bl = 1 - 0.95 * pulse(mod(t * 3), 0.5, 0.03);
return <>
  <Bg c={['#3b2a5a', '#5a3a6f']} /><rect x={120} y={120} width={520} height={440} rx={20} fill="#4a3468" /><rect x={144} y={144} width={472} height={392} rx={10} fill="#241a44" />{R(5, 30, (r) => [160 + r() * 440, 160 + r() * 350, r()]).map((s, i) => <circle key={i} cx={s[0]} cy={s[1]} r={2 + s[2] * 3} fill="#ffe9c0" opacity={0.4 + 0.5 * wave(t, 2, s[2])} />)}<circle cx={480} cy={260} r={46} fill="#ffe9c0" /><path d="M380 144V536M144 340H616" stroke="#4a3468" strokeWidth={14} />
  <rect y={850} width={W} height={240} fill="#c98a5c" /><rect y={850} width={W} height={22} fill="#e0a878" /><Gl x={px} y={852} r={420} ry={90} c="#fff0b8" o={0.9} /><path d={`M${hx} ${hy}L${px - 250} 850H${px + 250}Z`} fill="#fff0b8" opacity={0.3} />
  {[[1660, 0, 220, 48, '#3fa79a'], [1676, 48, 190, 40, '#f2b84a'], [1652, 88, 210, 52, '#e8604c']].map(([x, y, w, h, c], i) => <g key={i}><rect x={+x} y={850 - +y - +h} width={+w} height={+h} rx={7} fill={c as string} /><rect x={+x + 10} y={850 - +y - +h + 9} width={+w - 10} height={+h - 18} fill="#fff3dc" /><rect x={+x} y={850 - +y - +h} width={26} height={+h} rx={7} fill={sh(c as string, -0.2)} /></g>)}
  <g transform="translate(560 850)"><path d="M-70 0L-82 -130H82L70 0Z" fill="#f4e9d8" /><path d="M78 -110q56 0 50 44q-6 36 -58 30" stroke="#f4e9d8" strokeWidth={17} fill="none" />{N(3).map((i) => { const u = mod(t * 3 + i / 3); return <path key={i} d={`M${-34 + i * 34} ${-144 - u * 90}q14 -14 0 -28t0 -28`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.45 * Math.sin(Math.PI * u)} />; })}<path d="M-82 -130H82L80 -108H-80Z" fill="#e8604c" /></g>
  <g transform={`translate(${px} 836)`}><Sd x={0} y={16} rx={130} ry={9} /><rect x={-106} y={-15} width={170} height={30} fill="#ffc53d" /><rect x={-106} y={-15 + 10 * mod(k * 3)} width={170} height={8} fill="#e09a1c" opacity={0.8} /><path d="M64 -15L112 0L64 15Z" fill="#f7dcb4" /><path d="M96 -5L112 0L96 5Z" fill="#33263f" /><rect x={-124} y={-15} width={20} height={30} fill="#cfd6dd" /><rect x={-148} y={-15} width={26} height={30} rx={8} fill="#ff8fa0" /></g>
  <ellipse cx={BX} cy={866} rx={150} ry={20} fill="#3a2340" opacity={0.4} /><path d={`M${BX - 130} 860Q${BX - 130} 812 ${BX} 812T${BX + 130} 860Z`} fill="#e8473f" /><path d={`M${BX - 104} 840Q${BX - 90} 820 ${BX - 20} 820`} stroke="#ff9a8a" strokeWidth={9} fill="none" strokeLinecap="round" />
  <path d={`M${BX} 820L${ex} ${ey}L${hx} ${hy}`} stroke="#b9322c" strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${BX - 5} 820L${ex - 5} ${ey}L${hx} ${hy - 4}`} stroke="#ff7a6a" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />{[[BX, 820], [ex, ey]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={31} fill="#f4e9d8" /><circle cx={x} cy={y} r={14} fill="#b9322c" /></g>)}
  <g transform={`translate(${hx} ${hy}) rotate(${a - 90})`}><Gl x={0} y={110} r={170} c="#fff3c4" o={0.9} /><path d="M-56 -46Q-56 -84 0 -84T56 -46L134 92H-134Z" fill="#e8473f" /><path d="M-46 -46Q-46 -72 -10 -74L-70 92H-122Z" fill="#ff7a6a" opacity={0.7} /><ellipse cy={92} rx={134} ry={26} fill="#fff3c4" />{[-44, 44].map((x) => <g key={x}><ellipse cx={x} cy={32} rx={21} ry={25 * bl} fill="#fff" /><ellipse cx={x} cy={40} rx={10} ry={13 * bl} fill="#33263f" /></g>)}</g>
</>;
};

export const Z0695DeskLampHelper: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
