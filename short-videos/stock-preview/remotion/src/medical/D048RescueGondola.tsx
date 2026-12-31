import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;

/** Cetakan kayu Jepun: kabin gondola penyelamat bergerak naik kabel di atas gunung salji. */
export const D048RescueGondola: React.FC = () => {
  const t = useT(), I = '#1d3a63', C = '#f3ead3', sl = (x: number) => 620 - x * 0.235;
  const cab = (u: number, id: number, up: boolean) => { const x = up ? u * 2500 - 290 : 2210 - u * 2500, y = sl(x) + (up ? 0 : 128) + 1.5 * wave(t, 9, id / 3), sw = 3.2 * wave(t, 4, id * 0.37), red = id === 0; return (
    <g key={`${up}${id}`} transform={`translate(${x} ${y}) scale(${up ? 1.15 : 0.72})`}><path d="M-34 -3L34 -19L38 -4L-30 12Z" fill={I} /><circle cx={-20} cy={-6} r={9} fill={C} stroke={I} strokeWidth={5} /><circle cx={22} cy={-14} r={9} fill={C} stroke={I} strokeWidth={5} />
      <g transform={`rotate(${sw})`}><path d="M0 0V92" stroke={I} strokeWidth={13} /><path d="M-94 92Q-104 92 -106 108L-116 220Q-116 258 -80 262H80Q116 258 116 220L106 108Q104 92 94 92Z" fill={red ? '#cf3f2c' : '#d99a3a'} stroke={I} strokeWidth={6} /><path d="M-116 206Q-116 258 -80 262H80Q116 258 116 220L115 206Z" fill={red ? '#94281c' : '#a5702218'.slice(0, 7)} /><path d="M-90 112H-8V182H-97ZM8 112H90L97 182H8Z" fill="#bfe0e0" stroke={I} strokeWidth={5} /><path d="M-82 176L-50 118H-26L-58 176ZM16 176L48 118H66L34 176Z" fill="#fff" opacity={0.65} /><path d="M0 100V258" stroke={I} strokeWidth={5} />{red ? <><circle cy={226} r={26} fill={C} stroke={I} strokeWidth={4} /><path d={plus(0, 226, 16)} fill="#1f7f62" /></> : <path d="M-100 222H100" stroke={C} strokeWidth={9} />}<path d="M-70 92L-58 76H58L70 92Z" fill={I} /></g></g>); };
  const cl = (x: number, y: number, s: number, k: number, c: string) => <g transform={`translate(${mod(x / 2700 + t * k) * 2700 - 390} ${y}) scale(${s})`}>{[[-190, 0, 150], [-70, -34, 200], [90, -10, 170], [200, 16, 110]].map(([a, b, w], i) => <g key={i}><rect x={a - w / 2} y={b} width={w} height={34} rx={17} fill={c} /><rect x={a - w / 2} y={b} width={w} height={34} rx={17} fill="none" stroke={I} strokeWidth={3} opacity={0.35} /></g>)}<rect x={-250} y={24} width={500} height={32} rx={16} fill={c} /></g>;
  return (
    <Sv bg={C}>
      <defs><G id="sk" v s="0 #2f6690, .25 #7fb0b8, .6 #f0dfb8, 1 #f3ead3" /><G id="mt" v s="0 #3f6f92, 1 #a9c4c0" /><pattern id="wg" width={600} height={46} patternUnits="userSpaceOnUse">{N(4).map((i) => <path key={i} d={`M0 ${6 + i * 11.5}Q150 ${2 + i * 11.5} 300 ${6 + i * 11.5}T600 ${6 + i * 11.5}`} stroke="#6b4a2a" strokeOpacity={0.1} strokeWidth={1.6} fill="none" />)}</pattern></defs>
      <rect width={W} height={H} fill="url(#sk)" /><circle cx={330} cy={240} r={104} fill="#cf3f2c" />
      <path d="M760 1080L1180 330Q1230 250 1280 330L1330 400L1390 360L1960 1080Z" fill="url(#mt)" stroke={I} strokeWidth={5} /><path d="M1180 330Q1230 250 1280 330L1330 400L1390 360L1560 575L1500 548L1470 600L1410 520L1370 590L1310 500L1270 610L1210 500L1160 590L1120 540L1040 580Z" fill="#fffaf0" stroke={I} strokeWidth={4} />{N(9).map((i) => <path key={i} d={`M${1010 + i * 74} ${680 + (i % 3) * 40}q${16 + i} 90 ${-10 + i * 6} 220`} stroke={I} strokeWidth={3} opacity={0.35} fill="none" />)}
      {cl(300, 460, 1.2, 1, '#fffaf0')}
      <path d="M0 1080V760L160 680L300 740L470 650L700 800L900 760L1100 860L1400 800L1700 900L1920 850V1080Z" fill="#4a7f8c" stroke={I} strokeWidth={5} /><path d="M160 680L300 740L240 760L200 736L150 770L90 720ZM470 650L700 800L600 780L540 730L480 760L420 720L380 700Z" fill="#fffaf0" />
      {cl(1500, 690, 1.5, 1, '#fffaf0')}{cl(2300, 800, 1.1, 2, '#f7e7c4')}
      {[[150, 940], [260, 910], [350, 970], [1500, 960], [1620, 930], [1750, 975], [1860, 950], [60, 990]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-22 - k * 13} ${-120 + k * 44}Q0 ${-176 + k * 40} ${22 + k * 13} ${-120 + k * 44}Q0 ${-140 + k * 44} ${-22 - k * 13} ${-120 + k * 44}Z`} fill={k % 2 ? '#2f6b57' : '#24564a'} stroke={I} strokeWidth={3} />)}<path d="M-5 0h10v90h-10z" fill="#5b3c26" /></g>)}
      <path d="M0 1080V1000Q480 950 960 1010T1920 990V1080Z" fill="#fffaf0" stroke={I} strokeWidth={5} />
      <path d={`M-20 ${sl(-20)}L1940 ${sl(1940)}M-20 ${sl(-20) + 128}L1940 ${sl(1940) + 128}`} stroke={I} strokeWidth={6} />
      <g><path d={`M1392 1040L1430 ${sl(1450) - 6}H1470L1508 1040Z`} fill="#7c8c93" stroke={I} strokeWidth={5} /><path d={`M1400 1000L1482 ${sl(1450) + 180}M1500 1000L1420 ${sl(1450) + 180}`} stroke={I} strokeWidth={6} /><path d={`M1380 ${sl(1380) - 8}L1530 ${sl(1530) - 8}V${sl(1530) + 14}L1380 ${sl(1380) + 14}ZM1390 ${sl(1390) + 120}L1520 ${sl(1520) + 120}V${sl(1520) + 140}L1390 ${sl(1390) + 140}Z`} fill={I} /></g>
      {[0, 1].map((i) => cab(mod(i / 2 + t + 0.12), i + 1, false))}{[0, 1].map((i) => cab(mod(i / 2 + t), i === 0 ? 0 : 3, true))}
      {L(70, 6, (r, i) => { const k = 1 + Math.floor(r() * 3), p = mod(r() + t * k); return <circle key={i} cx={mod(r() + p * 0.12 * 0) * W + 30 * wave(t, k, r())} cy={p * 1130 - 25} r={2.5 + r() * 4.5} fill="#fffdf5" stroke={I} strokeOpacity={0.25} strokeWidth={1} />; })}
      <rect width={W} height={H} fill="url(#wg)" /><path d="M0 0H1920V1080H0ZM26 26V1054H1894V26Z" fill="#f7f0dc" fillRule="evenodd" /><rect x={26} y={26} width={1868} height={1028} fill="none" stroke={I} strokeWidth={4} />
    </Sv>
  );
};
