import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** batu ladung tegak di sisi menara condong dibetulkan | menara tegak, ladung ayun */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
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
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const ln3 = trap(mod(t + 0.5), 0.12, 0.42, 0.62, 0.9), a = mix(8.5, 0, ln3), sw = 7 * wave(t, 3) * (0.35 + 0.65 * (1 - ln3)), ok = ss(0.97, 1, ln3);
return <>
  <Bg c={['#cfe8ee', '#e9f3ea', '#fbf0da']} /><circle cx={1500} cy={280} r={110} fill="#fff6dc" />{N(3).map((i) => <path key={i} d={`M${mod(i * 720 + 2160 * t, 2160) - 220} ${180 + i * 90}q16 -46 66 -30q24 -56 86 -20q52 -12 58 50Z`} fill="#fff" />)}
  <path d="M-20 860Q480 790 1000 850T1940 830V1100H-20Z" fill="#a5cf9a" /><path d="M-20 930H1940V1100H-20Z" fill="#7fb57a" /><Sd x={560} y={946} rx={330} ry={26} c="#2a4a2a" o={0.5} />
  <rect x={330} y={912} width={440} height={44} rx={10} fill="#9a8f84" /><g transform={`rotate(${a} 420 914)`}><path d="M420 914V250H690V914Z" fill="#d9584a" /><path d="M600 250H690V914H600Z" fill="#b5423a" />{N(15).map((j) => <path key={j} d={`M420 ${280 + j * 43}H690${N(4).map((i) => `M${440 + i * 68 + (j % 2) * 34} ${280 + j * 43 - 43 + (j ? 0 : 13)}v${j ? 43 : 30}`).join('')}`} stroke="#f2a596" strokeWidth={4} fill="none" opacity={0.6} />)}{N(3).map((i) => <g key={i}><path d={`M${520} ${420 + i * 160}v-46a35 35 0 0 1 70 0v46Z`} fill="#4a2a30" /><path d={`M${528} ${416 + i * 160}v-40a27 27 0 0 1 54 0v40Z`} fill={cm('#8fb8c9', '#ffe08a', 0.5 + 0.5 * wave(t, 1, i * 0.2))} /></g>)}<path d="M396 250H714V214H396Z" fill="#fff3e0" />{N(5).map((i) => <rect key={i} x={400 + i * 66} y={176} width={42} height={40} fill="#fff3e0" />)}<path d="M555 176V70" stroke="#6a5a50" strokeWidth={9} /><path d={`M555 74q40 ${-14 + 10 * wave(t, 5)} 90 0t${60} 4v54q-30 10 -62 ${-4 + 8 * wave(t, 5, 0.2)}t-88 2Z`} fill="#3f8fa0" /></g>
  {ln3 < 0.995 && ln3 > 0.005 && N(3).map((i) => <path key={i} d={`M${790 - i * 26 + (1 - ln3) * 90} ${420 + i * 80}l-40 26l40 26`} stroke="#3f8fa0" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.3 + 0.6 * pulse(mod(t * 6 - i / 3), 0.5, 0.2)} />)}
  <path d="M960 940V120H1090" stroke="#7a5a3a" strokeWidth={28} fill="none" strokeLinejoin="round" /><path d="M960 250L1060 120" stroke="#7a5a3a" strokeWidth={18} /><rect x={900} y={924} width={120} height={28} rx={8} fill="#5a4028" /><path d="M1090 134V820" stroke={cm('#c9b9a5', '#4fb878', ok)} strokeWidth={5} strokeDasharray="12 14" /><g transform={`rotate(${sw} 1090 126)`}><path d="M1090 126V690" stroke="#3a3f4a" strokeWidth={6} /><path d="M1066 690H1114V716L1134 744Q1134 790 1090 850Q1046 790 1046 744L1066 716Z" fill="#e0a83f" /><path d="M1066 690H1082V716L1068 746Q1070 784 1090 836Q1046 786 1046 744L1066 716Z" fill="#f7d78a" /><rect x={1060} y={682} width={60} height={16} rx={6} fill="#8a6420" /></g><circle cx={1090} cy={126} r={17} fill="#3a3f4a" />
  <g transform="translate(1090 916)"><path d="M-70 0H70" stroke="#5a4028" strokeWidth={9} strokeLinecap="round" /><path d="M0 -14V14" stroke={cm('#c9584a', '#3fa868', ok)} strokeWidth={9} strokeLinecap="round" /></g><g transform={`translate(1250 560) scale(${ok})`}><circle r={62} fill="#3fa868" /><path d="M-26 2L-6 22L30 -18" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
</>;
};

export const Z0757PlumbTower: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
