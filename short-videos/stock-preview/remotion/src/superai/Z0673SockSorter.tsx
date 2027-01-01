import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** mesin memadankan stoking berpasangan | stoking melompat, padan */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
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

const SC = [['#ff8a6b', '#fff1dc'], ['#4fb6a8', '#ffe08a'], ['#ffc94a', '#e8604c'], ['#5f86e0', '#dfe8ff']];
const Sock: React.FC<{i: number}> = ({i}) => { const [a, b] = SC[i], d = 'M-30 -70H24V10C24 24 40 30 62 32C92 36 92 78 62 80H2C-22 80 -32 62 -30 40Z'; return <g><path d={d} fill={sh(a, -0.28)} transform="translate(5 7)" /><path d={d} fill={a} /><path d="M-30 -70H24V-42H-30Z" fill={b} />{i % 2 ? <path d="M-30 -22H24M-30 6H24" stroke={b} strokeWidth={10} /> : <><circle cx={-8} cy={-16} r={8} fill={b} /><circle cx={8} cy={16} r={8} fill={b} /><circle cx={-10} cy={44} r={8} fill={b} /></>}<path d="M62 34C90 38 90 76 62 79Q44 56 62 34Z" fill={b} /><path d="M-20 -30V20" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.45} /></g>; };
const S0: React.FC = () => {
  const t = useT();
const mx = 1330, my = 640, sp = 360 * 6 * t;
return <>
  <Bg c={['#ece2fb', '#d9c9f2']} /><path d="M0 860H1920V1090H0Z" fill="#b9a2de" /><path d="M0 860H1920V878H0Z" fill="#cdbaec" />{N(30).map((i) => <circle key={i} cx={(i % 10) * 210 + (Math.floor(i / 10) % 2) * 105} cy={120 + Math.floor(i / 10) * 260} r={13} fill="#fff" opacity={0.45} />)}
  <path d={`M130 300Q560 ${350 + 6 * wave(t, 2)} 1010 300`} stroke="#8d74bf" strokeWidth={9} fill="none" />{[130, 1010].map((x, i) => <g key={i}><rect x={x - 13} y={260} width={26} height={610} rx={12} fill="#8d74bf" /><rect x={x - 13} y={260} width={9} height={610} rx={4} fill="#ab94d6" /></g>)}
  {SC.flatMap((_, i) => [0, 1].map((p) => { const x = 220 + i * 205 + p * 86, y = 300 + 26 * Math.sin(((x - 130) / 880) * Math.PI) + 78, s = mod(t - i * 0.12 - p * 0.05), fl = ss(0.03, 0.2, s), lv = ss(0.62, 0.74, s), A = [mx - 40, my - 40]; if (s > 0.74) return null; const k = Math.min(fl, 1), px = mix(A[0], x, k), py = mix(A[1], y, k) - Math.sin(Math.PI * k) * 290 * (1 - i * 0.1), dr = lv * lv * 620, op = s < 0.01 ? 0 : 1; return <g key={`${i}${p}`} opacity={op} transform={`translate(${px} ${Math.min(py + dr, 830)}) rotate(${k < 1 ? (1 - k) * 560 : 5 * wave(t, 3, i * 0.2 + p * 0.1) * (1 - lv)}) scale(${mix(0.35, 0.86, ss(0, 0.5, k)) * (1 - ss(0.72, 0.74, s))})`}><Sock i={i} />{k >= 1 && lv < 0.02 && <rect x={-10} y={-98} width={16} height={44} rx={6} fill="#c98a5c" />}</g>; }))}
  {SC.map((_, i) => { const s = mod(t - i * 0.12 - 0.05), q = pulse(s, 0.24, 0.04); return <g key={i} opacity={q}>{N(8).map((j) => <path key={j} d="M0 -96V-122" stroke="#fff6b8" strokeWidth={9} strokeLinecap="round" transform={`translate(${264 + i * 205} 400) rotate(${j * 45})`} />)}</g>; })}
  <Sd x={570} y={880} rx={470} ry={34} c="#4a2f80" o={0.4} /><path d="M150 800H990L940 930Q934 950 910 950H230Q206 950 200 930Z" fill="#f0b46a" />{N(21).map((i) => <path key={i} d={`M${172 + i * 40} 812l${-(i - 10) * 1.2 + 2} 126`} stroke="#cf8d42" strokeWidth={8} strokeLinecap="round" />)}<path d="M138 790H1002V824H138Z" fill="#ffd08f" />
  <Sd x={mx} y={930} rx={370} ry={40} c="#4a2f80" o={0.5} /><g transform={`translate(${2.5 * wave(t, 24)} ${2 * wave(t, 20)})`}><rect x={mx - 290} y={270} width={590} height={660} rx={76} fill="#c9bfe0" /><rect x={mx - 300} y={258} width={590} height={660} rx={76} fill="#ffffff" /><rect x={mx - 300} y={258} width={590} height={118} rx={60} fill="#f2ecfc" /><circle cx={mx - 220} cy={318} r={25} fill="#ff8a6b" /><path d="M0 0V-16" stroke="#fff" strokeWidth={8} strokeLinecap="round" transform={`translate(${mx - 220} 318) rotate(${360 * 2 * t})`} />{N(4).map((i) => <circle key={i} cx={mx + 60 + i * 54} cy={318} r={14} fill={cm('#d9c9f2', SC[i][0], pulse(t * 4, i / 4, 0.16))} />)}
    <circle cx={mx - 5} cy={my} r={220} fill="#d3c4ee" /><circle cx={mx - 5} cy={my} r={192} fill="#8d74bf" /><circle cx={mx - 5} cy={my} r={172} fill="#bfe6f5" /><defs><clipPath id="dr"><circle cx={mx - 5} cy={my} r={170} /></clipPath></defs><g clipPath="url(#dr)"><path d={`M${mx - 200} ${my + 50 + 14 * wave(t, 6)}Q${mx - 100} ${my + 20} ${mx} ${my + 50}T${mx + 200} ${my + 50 - 14 * wave(t, 6)}V${my + 200}H${mx - 200}Z`} fill="#7fc6ea" />{N(4).map((i) => <g key={i} transform={`translate(${mx - 5} ${my}) rotate(${sp + i * 90}) translate(0 92) rotate(${-40 + i * 30}) scale(0.72)`}><Sock i={i} /></g>)}{N(9).map((i) => <circle key={i} cx={mx - 130 + i * 32} cy={my + 40 + 24 * wave(t, 6, i * 0.23)} r={13 + (i % 3) * 6} fill="#fff" opacity={0.8} />)}</g><path d={`M${mx - 130} ${my - 60}Q${mx - 100} ${my - 130} ${mx - 30} ${my - 140}`} stroke="#fff" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.85} /></g>
</>;
};

export const Z0673SockSorter: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
