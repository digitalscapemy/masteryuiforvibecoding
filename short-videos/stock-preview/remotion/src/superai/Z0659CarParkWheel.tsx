import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** parkir menegak berputar membawa kereta | putar */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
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
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const CC = ['#ff7f50', '#ffd166', '#f4f6f8', '#3fb8af', '#e84a5f', '#7a8cff'];
const S0: React.FC = () => {
  const t = useT();
const HN = 300, RW = 190, CX = 640, CY = 492, T = HN * 4 + RW * Math.PI * 2 - HN * 2 + HN * 2 * 0, TOT = 2 * (2 * HN) * 0.5 * 2 / 2 + TAU * RW + 2 * HN - 2 * HN * 0.5 * 2;
const LEN = 4 * (HN - 0) * 0.5 * 2 / 2 + 0; const LS = 2 * 235, AR = Math.PI * RW, ALL = 2 * LS + 2 * AR, at = (u: number) => { let s = mod(u) * ALL; if (s < LS) return [CX - RW, CY + 235 - s]; s -= LS; if (s < AR) { const a = Math.PI - s / RW; return [CX + Math.cos(a) * RW, CY - 235 - Math.sin(a) * RW]; } s -= AR; if (s < LS) return [CX + RW, CY - 235 + s]; s -= LS; const a = s / RW; return [CX + Math.cos(a) * RW, CY + 235 + Math.sin(a) * RW]; };
void T; void TOT; void LEN;
return <>
  <Bg c={['#bfe3f5', '#e6f4fa']} />{[[1180, 640, 150], [1360, 560, 130], [1530, 700, 190], [1750, 610, 150], [60, 680, 170]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={450} fill={i % 2 ? '#a5cfe6' : '#b3d8ec'} />{N(12).map((j) => <rect key={j} x={x + 20 + (j % 3) * (w - 40) / 3} y={y + 30 + Math.floor(j / 3) * 60} width={(w - 40) / 3 - 12} height={32} fill="#d6ecf7" />)}</g>)}
  <rect y={1000} width={W} height={90} fill="#5b7389" /><path d="M0 1044H1920" stroke="#fff" strokeWidth={7} strokeDasharray="60 44" strokeDashoffset={-t * 104 * 8} /><Sd x={660} y={1004} rx={520} ry={24} c="#16324a" o={0.5} />
  <rect x={310} y={20} width={660} height={984} rx={30} fill="#1f4e79" /><rect x={336} y={46} width={608} height={958} rx={18} fill="#163a5c" />{N(9).map((i) => <path key={i} d={`M336 ${100 + i * 110}H944`} stroke="#1f4e79" strokeWidth={6} />)}
  <rect x={CX - RW} y={CY - 235 - RW} width={RW * 2} height={470 + RW * 2} rx={RW} fill="none" stroke="#ff8f4a" strokeWidth={20} /><rect x={CX - RW} y={CY - 235 - RW} width={RW * 2} height={470 + RW * 2} rx={RW} fill="none" stroke="#ffd0a8" strokeWidth={6} strokeDasharray="18 18" strokeDashoffset={-t * ALL / 2 * 0 - t * 36 * 16} />
  {[-235, 235].map((o, i) => <g key={i} transform={`translate(${CX} ${CY + o}) rotate(${360 * t * ALL / 2 / (TAU * RW) * 0 + 360 * t})`}><circle r={92} fill="#2f6ea6" /><circle r={70} fill="none" stroke="#8fc3ea" strokeWidth={9} strokeDasharray="24 20" />{N(6).map((j) => <rect key={j} x={-8} y={-RW + 14} width={16} height={RW - 30} rx={6} fill="#2f6ea6" transform={`rotate(${j * 60})`} />)}<circle r={26} fill="#ffd166" /></g>)}
  {N(12).map((i) => { const p = at(i / 12 + t / 2), C = CC[i % 6]; return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${1.6 * wave(t, 4, i / 12)})`}><path d="M0 -8L-96 34M0 -8L96 34" stroke="#d5e6f3" strokeWidth={6} /><circle r={11} fill="#ffd166" cy={-8} /><path d="M-90 30C-90 6 -70 2 -52 0C-36 -30 -18 -36 6 -36C34 -36 48 -20 58 0C80 4 92 10 92 30Z" fill={C} transform="translate(0 14)" /><path d="M-38 -2C-28 -22 -14 -28 0 -28V-2ZM8 -28C28 -28 36 -14 44 -2H8Z" fill="#22384e" transform="translate(0 14)" /><circle cx={-50} cy={46} r={15} fill="#22384e" /><circle cx={54} cy={46} r={15} fill="#22384e" /><circle cx={-50} cy={46} r={6} fill="#c9d6e2" /><circle cx={54} cy={46} r={6} fill="#c9d6e2" /><rect x={-106} y={60} width={212} height={11} rx={5} fill="#d5e6f3" /></g>; })}
  <rect x={286} y={0} width={708} height={44} rx={12} fill="#ff8f4a" /><circle cx={330} cy={22} r={9} fill={cm('#8a3d14', '#fff2c9', pulse(t * 6, 0.5, 0.2))} /><circle cx={950} cy={22} r={9} fill={cm('#8a3d14', '#fff2c9', pulse(t * 6 + 0.5, 0.5, 0.2))} />
</>;
};

export const Z0659CarParkWheel: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
