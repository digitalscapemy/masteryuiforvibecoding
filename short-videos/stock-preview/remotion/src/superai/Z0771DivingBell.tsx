import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** orb meneroka laut dalam loceng selam bertali udara | turun naik, buih */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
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
/** Bola berkilat. */
const Ba: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 1}) => {
  const id = `b${c.slice(1)}`;
  return <><defs><radialGradient id={id} cx={0.36} cy={0.3} r={0.75}><stop offset={0} stopColor={sh(c, 0.72)} /><stop offset={0.28} stopColor={sh(c, 0.18)} /><stop offset={0.7} stopColor={sh(c, -0.18)} /><stop offset={1} stopColor={sh(c, -0.5)} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} opacity={o} /></>;
};

const S0: React.FC = () => {
  const t = useT();
const k = 0.5 + 0.5 * wave(t, 1, -0.25), by = mix(470, 740, k), X = 900 + 22 * wave(t, 2), sh3 = 8 * wave(t, 2), fish = (x: number, y: number, s: number, d: number, c: string, i: number) => <g key={i} transform={`translate(${x} ${y}) scale(${d * s} ${s})`}><path d={`M-64 0L-${100 + 8 * wave(t, 8, i * 0.2)} -28L-90 0L-${100 + 8 * wave(t, 8, i * 0.2)} 28Z`} fill={sh(c, -0.2)} /><path d="M-70 0C-30 -42 40 -40 70 0C40 36 -30 38 -70 0Z" fill={c} /><circle cx={40} cy={-6} r={6} fill="#08203a" /><path d="M-10 -26Q6 0 -10 24" stroke={sh(c, 0.3)} strokeWidth={6} fill="none" /></g>;
return <>
  <rect width={W} height={230} fill="#fbe7c2" /><Bg id="sk" c={['#ffd9a8', '#fff0d2', '#fff0d200', '#fff0d200', '#fff0d200', '#fff0d200', '#fff0d200', '#fff0d200', '#fff0d200', '#fff0d200']} /><circle cx={420} cy={130} r={58} fill="#fff8e4" />
  <g transform={`translate(${X} ${196 + sh3}) rotate(${1.6 * wave(t, 2, 0.2)})`}><path d="M-300 -10H300L250 70H-250Z" fill="#d9483a" /><path d="M-300 -10H300L292 6H-294Z" fill="#fff" /><path d="M-210 -10V-80H-60V-10ZM-190 -62h40v26h-40Z" fill="#fff6e8" fillRule="evenodd" /><rect x={-190} y={-62} width={44} height={28} fill="#2f6f94" /><rect x={-130} y={-62} width={44} height={28} fill="#2f6f94" /><path d="M0 -10L40 -96L96 -10M40 -96V-10" stroke="#3a4656" strokeWidth={11} fill="none" /><g transform={`translate(160 -34) rotate(${720 * k})`}><circle r={33} fill="#3a4656" /><circle r={21} fill="#ffc53a" /><path d="M-21 0H21M0 -21V21" stroke="#3a4656" strokeWidth={6} /></g></g>
  <path d={`M-20 1100V${236}${N(18).map((i) => `q30 ${-12 - 7 * wave(t, 2, i * 0.11)} 60 0t60 0`).join('')}V1100Z`} fill="#4fb5cf" /><defs><linearGradient id="se" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#4fb5cf" stopOpacity={0} /><stop offset={0.35} stopColor="#1f7aa8" /><stop offset={0.7} stopColor="#0f3f70" /><stop offset={1} stopColor="#06182f" /></linearGradient></defs><rect y={240} width={W} height={850} fill="url(#se)" />{N(6).map((i) => <path key={i} d={`M${160 + i * 320 + 30 * wave(t, 1, i * 0.2)} 240L${20 + i * 340 + 60 * wave(t, 1, i * 0.2)} 820H${170 + i * 340 + 60 * wave(t, 1, i * 0.2)}L${230 + i * 320 + 30 * wave(t, 1, i * 0.2)} 240Z`} fill="#c9f2f7" opacity={0.08} />)}
  {N(3).map((i) => fish(mod(i * 700 + 2240 * t * 1, 2240) - 160, 400 + i * 110, 0.8, 1, ['#ffb84a', '#ff8a6a', '#ffe08a'][i], i))}{N(7).map((i) => fish(2100 - mod(i * 90 + (i % 3) * 30 + 2300 * t, 2300), 560 + (i % 3) * 46, 0.42, -1, '#9fe0ea', i + 10))}
  <path d="M-20 1100V900Q160 830 330 900T620 960L760 1100ZM1180 1100L1290 960Q1450 860 1640 900T1940 850V1100Z" fill="#081a30" /><path d="M-20 1100V980Q200 930 420 990T900 1030T1400 1000T1940 990V1100Z" fill="#040f1f" />{N(9).map((i) => <path key={i} d={`M${60 + i * 226} 1040q${14 * wave(t, 2, i * 0.15)} -60 ${-8 + 20 * wave(t, 2, i * 0.15)} -${110 + (i % 3) * 30}`} stroke={['#ff6f8a', '#ffb84a', '#5fd0c0'][i % 3]} strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.8} />)}
  <g><path d={`M${X + 40} ${190 + sh3}V${by - 190}`} stroke="#22303f" strokeWidth={9} /><path d={`M${X + 150} ${230 + sh3}C${X + 250 + 30 * wave(t, 2)} ${mix(260, by, 0.4)} ${X + 190 - 30 * wave(t, 2)} ${mix(260, by, 0.7)} ${X + 86} ${by - 150}`} stroke="#ffc53a" strokeWidth={11} fill="none" />
    <Gl x={X + 40} y={by} r={430} c="#8feaff" o={0.55} /><path d={`M${X - 40} ${by + 110}L${X - 250} ${by + 430}H${X + 330}L${X + 120} ${by + 110}Z`} fill="#c9f7ff" opacity={0.12} />
    <g transform={`translate(${X + 40} ${by}) rotate(${2.5 * wave(t, 2, 0.1)})`}><circle cy={-196} r={22} fill="none" stroke="#c98a2e" strokeWidth={13} /><path d="M-150 110V-30C-150 -130 -80 -176 0 -176S150 -130 150 -30V110Z" fill="#d99a35" /><path d="M-150 110V-30C-150 -130 -80 -176 -20 -176C-90 -130 -112 -60 -112 110Z" fill="#f2c56a" /><path d="M-118 96V-24C-118 -106 -62 -142 0 -142S118 -106 118 -24V96Z" fill="#0d3a5c" /><Gl x={0} y={-10} r={170} c="#7fe6ff" o={0.9} /><Ba x={12 * wave(t, 3)} y={-12 + 9 * wave(t, 2, 0.3)} r={64} c="#5fd0f5" />{[-22, 20].map((x) => <ellipse key={x} cx={x + 12 * wave(t, 3)} cy={-18 + 9 * wave(t, 2, 0.3)} rx={8} ry={12 * (1 - 0.9 * pulse(mod(t * 3), 0.5, 0.03))} fill="#08304a" />)}<path d="M-118 96V-24C-118 -106 -62 -142 0 -142S118 -106 118 -24V96Z" fill="none" stroke="#8a5a14" strokeWidth={11} /><path d="M-92 40V-30Q-88 -84 -50 -108" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.6} /><rect x={-172} y={94} width={344} height={34} rx={12} fill="#8a5a14" />{N(8).map((i) => <circle key={i} cx={-150 + i * 43} cy={111} r={6} fill="#f2c56a" />)}</g>
    {N(12).map((i) => { const u = mod(t * 3 + i / 12); return <circle key={i} cx={X + 210 + 26 * Math.sin(u * 9 + i)} cy={by + 110 - u * (by - 150)} r={5 + (i % 4) * 4} fill="none" stroke="#d6f7ff" strokeWidth={3.5} opacity={Math.sin(Math.PI * u) * 0.85} />; })}</g>
</>;
};

export const Z0771DivingBell: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
