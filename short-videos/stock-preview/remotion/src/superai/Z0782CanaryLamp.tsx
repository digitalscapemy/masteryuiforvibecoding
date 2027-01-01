import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** burung kenari atas lampu pelombong memberi isyarat | kicau, lampu tukar hijau */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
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

const S0: React.FC = () => {
  const t = useT();
const g = trap(t, 0.16, 0.36, 0.72, 0.94), C = cm('#ff9a2a', '#5fe07a', g), ch = Math.max(0, wave(t, 8)) * (t > 0.3 && t < 0.8 ? 1 : 0.0) * trap(t, 0.32, 0.38, 0.72, 0.78), hp = Math.abs(wave(t, 4)) * 9 * trap(t, 0.34, 0.4, 0.68, 0.76), fl = 1 + 0.05 * wave(t, 9) * wave(t, 5), K = '#0a0908';
return <>
  <Bg c={['#2a2118', '#1a140e', '#0c0906']} /><Gl x={640} y={640} r={820} c={C} o={0.55 * fl} /><path d="M1500 300C1620 300 1700 420 1700 620V900H1300V620C1300 420 1380 300 1500 300Z" fill={cm('#4a3418', '#2f4a28', g)} opacity={0.5} /><path d="M1500 420C1570 420 1610 500 1610 640V900H1390V640C1390 500 1430 420 1500 420Z" fill={cm('#7a5424', '#4a7a44', g)} opacity={0.45} />
  <path d="M0 0H1920V160L1800 120L1690 210L1560 130L1400 190L1240 110L1090 180L930 100L760 170L600 90L420 170L260 100L120 190L0 130Z" fill={K} /><path d="M0 1080V880L180 910L340 870L560 900L800 880L1060 910L1300 880L1560 920L1740 890L1920 930V1080Z" fill={K} /><path d="M0 130L60 400L30 640L90 900H0ZM1920 130L1850 420L1890 660L1820 920H1920Z" fill={K} />
  <g stroke={K} strokeWidth={34}><path d="M1180 900V230M1820 900V230M1150 240H1850" /></g><g stroke="#0d0b09" strokeWidth={20} opacity={0.9}><path d="M1330 900V400M1670 900V400M1310 405H1690" /></g><path d="M1290 1080L1470 890M1720 1080L1540 890" stroke={cm('#6a4a20', '#3f6a3a', g)} strokeWidth={13} />{N(6).map((i) => <path key={i} d={`M${1440 - i * 30} ${910 + i * 31}H${1572 + i * 30}`} stroke="#241a10" strokeWidth={10 + i * 3} />)}
  <path d="M640 -20V180" stroke={K} strokeWidth={9} /><path d="M520 470C500 300 560 190 640 180C720 190 780 300 760 470" stroke={K} strokeWidth={13} fill="none" />
  <path d="M530 420L560 380H720L750 420Z" fill={K} /><rect x={520} y={416} width={240} height={50} rx={10} fill={K} /><rect x={500} y={740} width={280} height={150} rx={20} fill={K} /><path d="M520 760H760M520 800H760" stroke={C} strokeWidth={4} opacity={0.35} /><rect x={540} y={466} width={200} height={276} rx={16} fill={cm('#ffb54a', '#8ff09a', g)} opacity={0.35} /><Gl x={640} y={640} r={270 * fl} c={C} /><path d={`M640 ${500 - 18 * fl}C690 ${590} 696 ${640} 676 700Q640 726 604 700C584 640 590 590 640 ${500 - 18 * fl}Z`} fill={C} /><path d={`M640 ${578 - 12 * fl}C666 630 668 660 656 692Q640 704 624 692C612 660 614 630 640 ${578 - 12 * fl}Z`} fill="#fff8dc" /><g stroke={K} strokeWidth={10}>{[548, 594, 686, 732].map((x) => <path key={x} d={`M${x} 462V746`} />)}<path d="M540 560H740M540 660H740" strokeWidth={6} /></g>
  <g transform={`translate(640 ${382 - hp})`}><path d="M-20 0V-22M16 0V-22" stroke="#d98a1f" strokeWidth={7} /><path d={`M-96 -30L-196 ${34 + 6 * wave(t, 4)}L-176 ${4 + 6 * wave(t, 4)}L-210 ${4 + 6 * wave(t, 4)}L-104 -66Z`} fill="#e0a51f" /><path d="M-120 -56C-96 -124 -30 -150 30 -140C70 -130 92 -90 82 -50C70 -14 0 -2 -50 -12C-84 -18 -116 -34 -120 -56Z" fill="#ffd23a" /><circle cx={66} cy={-142} r={55} fill="#ffd23a" /><path d="M-104 -62C-60 -116 0 -104 20 -62C-10 -28 -70 -26 -104 -62Z" fill="#e8b02a" /><path d="M-80 -62Q-40 -84 0 -62M-60 -46Q-34 -60 -6 -48" stroke="#b9821a" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-10 -24Q40 -20 74 -60" stroke="#fff0a0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} /><circle cx={84} cy={-152} r={8} fill={K} /><circle cx={87} cy={-155} r={2.6} fill="#fff" /><path d={`M114 -152L${152} ${-148 - 9 * ch}L116 -138Z`} fill="#e8803a" /><path d={`M114 -138L${146} ${-134 + 11 * ch}L110 -128Z`} fill="#c9642a" /></g>
  {N(3).map((i) => { const u = mod(t * 8 + i / 3); return <path key={i} d={`M${810 + u * 90} ${190 - u * 20}a${40 + u * 40} ${40 + u * 40} 0 0 1 0 ${70 + u * 60}`} stroke={C} strokeWidth={9} fill="none" strokeLinecap="round" opacity={trap(t, 0.32, 0.38, 0.72, 0.78) * Math.sin(Math.PI * u)} />; })}{R(4, 40, (r) => [r() * 1920, r(), r()]).map((p, i) => { const u = mod(p[1] + t); return <circle key={i} cx={p[0] + 40 * Math.sin(u * 6 + i)} cy={900 - u * 760} r={1.5 + p[2] * 3} fill={C} opacity={0.5 * Math.sin(Math.PI * u)} />; })}
</>;
};

export const Z0782CanaryLamp: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
