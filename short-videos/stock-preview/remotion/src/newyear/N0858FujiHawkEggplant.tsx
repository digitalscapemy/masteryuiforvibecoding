import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** mimpi pertama gunung helang dan terung: helang melayang, terung terapung. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const Gw: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 0.6}) => {
  const id = "g" + React.useId().replace(/\W/g, "");
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.4" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };

export const N0858FujiHawkEggplant: React.FC = () => {
  const t = useT();
const th = TAU * (t + 0.18), hx = 960 - 560 * Math.cos(th), hy = 300 + 60 * Math.sin(th * 2), dir = Math.sin(th), fl = wave(t, 7), a = wave(t, 1) * 14;
const egg = (x: number, y: number, s: number, r: number, p: number) => <g key={p} transform={`translate(${x + 16 * wave(t, 1, p)} ${y + 34 * wave(t, 1, p + 0.2)}) rotate(${r + 9 * wave(t, 1, p + 0.4)}) scale(${s})`}><path d="M0 -96C40 -90 64 -50 84 20C106 100 70 168 0 170C-70 168 -106 100 -84 20C-64 -50 -40 -90 0 -96Z" fill="url(#e)" /><path d="M-44 -40C-66 10 -76 70 -58 116" stroke="#d9b8ff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.55} /><path d="M0 -100C-40 -110 -62 -84 -66 -54C-44 -66 -34 -62 -26 -44C-14 -62 14 -62 26 -44C34 -62 44 -66 66 -54C62 -84 40 -110 0 -100Z" fill="#6fae5a" /><path d="M0 -102C-4 -126 8 -142 24 -152" stroke="#4f8a42" strokeWidth={17} strokeLinecap="round" fill="none" /></g>;
  return (
    <AbsoluteFill style={{background: '#5b4a8a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#3b3a86 #8a5aa8 #f08fa6 #ffd3a8" /><LG id="f" s="#6a6fc0 #3a3f86" /><RG id="e" s="#9a63d6 #5a2a9a:0.5 #2f1260" cx={0.34} cy={0.3} r={0.8} /><LG id="c" s="#fff #ffe1e6@0.9 #ffc9cf@0.2" /></defs>
<rect {...R(W, H)} fill="url(#s)" />{rnd(4, 90).map((s, i) => <circle key={i} cx={s[0] * W} cy={s[1] * 420} r={1 + s[2] * 2.2} fill="#fff" opacity={0.25 + 0.6 * pulse(t, s[3], 0.1)} />)}
<Gw x={960} y={560} r={700} c="#ffe3b0" o={0.65 + 0.1 * wave(t, 1)} /><circle cx={960} cy={470} r={230} fill="#fff1cf" opacity={0.75} />
<path d="M330 880C560 800 740 590 850 430C880 404 904 420 930 404C958 420 990 404 1016 414C1040 420 1060 420 1076 434C1190 600 1370 800 1590 880Z" fill="url(#f)" /><path d="M850 430C880 404 904 420 930 404C958 420 990 404 1016 414C1040 420 1060 420 1076 434L1160 556L1110 540L1080 600L1030 540L980 620L930 550L880 606L840 550L766 566Z" fill="#fff" />
{[[200, 800, 1.2, 0], [1700, 820, 1.3, 0.3], [960, 900, 1.9, 0.6], [520, 920, 1.5, 0.8], [1400, 940, 1.6, 0.15]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 46 * wave(t, 1, p)} ${y}) scale(${s})`}><path d="M-230 40C-250 0 -200 -40 -150 -26C-130 -80 -50 -90 -20 -50C20 -90 100 -70 110 -24C160 -44 220 -10 210 40C140 60 -160 60 -230 40Z" fill="url(#c)" /></g>)}
{egg(380, 520, 1, -18, 0.1)}{egg(1560, 560, 1.15, 22, 0.45)}{egg(1330, 250, 0.55, -30, 0.7)}
<g transform={`translate(${hx} ${hy}) scale(${dir >= 0 ? 1 : -1} 1) scale(${0.02 + 0.98 * Math.min(1, Math.abs(dir) * 4)} 1) rotate(${-6 + a * 0.3})`}><path d={`M10 -6C-60 ${-60 - fl * 70} -160 ${-90 - fl * 120} -270 ${-50 - fl * 150}C-210 ${-30 - fl * 60} -120 10 -30 24Z`} fill="#5b3a2c" /><path d="M-150 30L-60 -6C-20 -30 60 -34 104 -14C130 -4 130 12 108 18C40 40 -40 40 -150 30Z" fill="#8a5a3c" /><path d="M-60 24C0 34 60 30 104 16C60 46 -10 50 -60 24Z" fill="#f4e3c4" /><path d="M-146 30L-240 8L-226 34L-246 54Z" fill="#5b3a2c" /><path d={`M20 -4C-10 ${-70 - fl * 90} -80 ${-130 - fl * 150} -190 ${-130 - fl * 190}C-150 ${-80 - fl * 90} -110 -10 -10 26Z`} fill="#a06f4a" /><path d={`M-40 ${-50 - fl * 60}L-130 ${-90 - fl * 120}M-30 ${-30 - fl * 30}L-120 ${-50 - fl * 70}`} stroke="#5b3a2c" strokeWidth={6} /><path d="M118 -2L146 8L120 14Z" fill="#f2b632" /><circle cx={96} cy={-3} r={6} fill="#1c1210" /></g>
      </svg>
    </AbsoluteFill>
  );
};
