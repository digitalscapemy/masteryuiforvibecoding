import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** bagasi terbuka mengeluarkan awan dan burung kertas: awan mengembang keluar. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0810CloudSuitcase: React.FC = () => {
  const t = useT();
const f = (i: number) => md(t + i / 6);
const puff = 'M-130 40C-160 0 -120 -50 -80 -38C-70 -96 20 -104 44 -56C84 -88 150 -50 134 0C170 20 150 62 110 62H-100C-120 62 -130 54 -130 40Z';
  return (
    <AbsoluteFill style={{background: '#ffe08a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="b" s="#ffe59a #ffcf5a" /><LG id="c" s="#5fb8ea #2f86c4" /><LG id="i" s="#1f5f94 #12406b" /><LG id="p" s="#ffffff #d9ecf8" /><LG id="l" s="#4fa6dc #256fa8" /></defs><rect {...R(W, H)} fill="url(#b)" /><ellipse cx={960} cy={960} rx={1100} ry={210} fill="#ffc23f" opacity={0.6} />
<Sh x={980} y={930} rx={470} ry={50} o={0.4} c="#8a5a00" />
<path d="M650 560L610 250A40 40 0 0 1 648 206H1272A40 40 0 0 1 1310 250L1270 560Z" fill="url(#l)" /><path d="M676 552L642 262A20 20 0 0 1 662 238H1258A20 20 0 0 1 1278 262L1244 552Z" fill="url(#i)" />{rep(5, (i) => <path key={i} d={`M${700 + i * 128} 250L${720 + i * 118} 548`} stroke="#3f8abf" strokeWidth={6} opacity={0.4} />)}<path d="M640 566H1280V590H640Z" fill="#12406b" />
{rep(6, (i) => { const k = f(i), x = 960 + (i % 2 ? 1 : -1) * (60 + (i * 67) % 210) * (0.4 + k) + 24 * wave(t, 2, i * 0.3), y = 600 - k * 560; return <g key={i} transform={`translate(${x} ${y}) scale(${(0.5 + k * 0.85) * Math.min(1, k * 6) * (1 - ss(0.86, 1, k))})`}><path d={puff} fill="#8fbfe0" opacity={0.35} transform="translate(8 14)" /><path d={puff} fill="url(#p)" /></g>; })}
{rep(5, (i) => { const k = md(t + i / 5 + 0.07), x = 960 + Math.sin(k * 7 + i * 2) * (90 + k * 430), y = 580 - k * 640, w = wave(t, 10, i * 0.3), s = Math.min(1, k * 5) * (0.8 + k * 0.5); return <g key={i} transform={`translate(${x} ${y}) rotate(${-18 * Math.cos(k * 7 + i * 2)}) scale(${s})`}><path d={`M0 0L-20 ${-56 - w * 26}L34 -6Z`} fill="#ff7a5a" /><path d={`M0 0L14 ${-60 - w * 30}L46 -2Z`} fill="#ff9a7a" /><path d="M-56 12L0 -6L52 0L78 -14L64 10L10 22Z" fill="#fff" /><path d="M-56 12L0 -6L10 22Z" fill="#ffd9cc" /></g>; })}
<g transform={`translate(960 ${590 + 3 * wave(t, 2)})`}>{[[-240, 10, 0.95], [-70, 26, 1.1], [110, 22, 1.05], [250, 8, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y + 9 * wave(t, 2, i * 0.27)}) scale(${s})`}><path d={puff} fill="url(#p)" /></g>)}</g>
<path d="M620 620H1300A40 40 0 0 1 1340 660V880A40 40 0 0 1 1300 920H620A40 40 0 0 1 580 880V660A40 40 0 0 1 620 620Z" fill="url(#c)" />{rep(7, (i) => <path key={i} d={`M${664 + i * 99} 650V890`} stroke="#256fa8" strokeWidth={13} strokeLinecap="round" opacity={0.55} />)}{rep(7, (i) => <path key={i} d={`M${672 + i * 99} 650V890`} stroke="#9fd8f6" strokeWidth={5} strokeLinecap="round" opacity={0.6} />)}<path d="M620 620H1300A40 40 0 0 1 1340 660V668A40 40 0 0 0 1300 634H620A40 40 0 0 0 580 668V660A40 40 0 0 1 620 620Z" fill="#bfe8fb" opacity={0.8} />
<path d="M880 700H1040V760A20 20 0 0 1 1020 780H900A20 20 0 0 1 880 760Z" fill="#ffcf5a" /><circle cx={960} cy={740} r={12} fill="#a8741a" />{[650, 1270].map((x) => <g key={x}><rect x={x - 34} y={908} width={68} height={30} rx={8} fill="#1f4a70" /><circle cx={x} cy={946} r={21} fill="#1b2a3a" /><circle cx={x} cy={946} r={9} fill="#9fb4c4" /></g>)}{[[610, 650], [1310, 650], [610, 890], [1310, 890]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={15} fill="#ffcf5a" />)}
      </svg>
    </AbsoluteFill>
  );
};
