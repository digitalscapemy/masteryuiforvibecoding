import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** epal dibelah Czech menampakkan bintang: dua belahan buka tutup, biji berkilau. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const Gw: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 0.6}) => {
  const id = "g" + React.useId().replace(/\W/g, "");
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.4" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

export const N0896StarAppleHalf: React.FC = () => {
  const t = useT();
const o = env(t + 0.5, 0.06, 0.2, 0.76, 0.2), d = 308 * o + 6;
const RB = (r: number) => 'M' + rep(72, (i) => { const a = (i / 72) * TAU, q = r * (1 + 0.022 * Math.cos(a * 5)); return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q - 10).toFixed(1)}`; }).join('L') + 'Z';
const half = (s: number) => <g transform={`translate(${s * d} 0) rotate(${s * 12 * o}) scale(0.98)`}><path d={RB(300)} fill="#5b1420" opacity={0.4} transform="translate(14 22)" /><path d={RB(300)} fill="#c9242e" /><path d={RB(284)} fill="url(#f)" /><path d="M0 -190C90 -220 190 -130 180 -10C172 100 90 160 0 166C-90 160 -172 100 -180 -10C-190 -130 -90 -220 0 -190Z" fill="none" stroke="#e6d48a" strokeWidth={6} strokeDasharray="9 12" opacity={0.9} />{rep(10, (i) => <circle key={i} cx={Math.cos(i * 0.628 - 1.57) * 176} cy={Math.sin(i * 0.628 - 1.57) * 172 - 10} r={7} fill="#cbd98a" />)}
<g transform="translate(0 -10)"><path d={'M' + rep(10, (i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, r = i % 2 ? 54 : 146; return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('L') + 'Z'} fill="#f2e2a0" stroke="#cdb560" strokeWidth={5} strokeLinejoin="round" />{rep(5, (i) => <g key={i} transform={`rotate(${i * 72})`}><path d="M0 -24C-20 -50 -17 -96 0 -118C17 -96 20 -50 0 -24Z" fill="#e0c878" /><path d="M0 -36C-13 -56 -12 -84 0 -100C12 -84 13 -56 0 -36Z" fill="#5b2c14" /><path d="M-4 -52C-7 -66 -5 -78 0 -88" stroke="#c98a5a" strokeWidth={4} fill="none" strokeLinecap="round" /></g>)}<circle r={11} fill="#cdb560" /></g><Gw x={0} y={-10} r={200} c="#fff3b0" o={0.55 * o * (0.7 + 0.3 * wave(t, 3))} /></g>;
  return (
    <AbsoluteFill style={{background: '#6b4a2f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="f" s="#fffdf0 #fbf1cf:0.7 #f0dfa0" /></defs><rect {...R(W, H)} fill="#7f5836" />{rep(7, (i) => <g key={i}><rect y={i * 156} width={W} height={151} fill={i % 2 ? '#8a613c' : '#7a5332'} /><path d={`M0 ${i * 156 + 50}q480 ${26 - i * 8} 960 0t960 0M0 ${i * 156 + 104}q480 ${-18 + i * 6} 960 0t960 0`} stroke="#5b3b20" strokeWidth={4} fill="none" opacity={0.55} /></g>)}
<path d="M140 90H1560A60 60 0 0 1 1620 150V930A60 60 0 0 1 1560 990H140A60 60 0 0 1 80 930V150A60 60 0 0 1 140 90Z" fill="#3a2412" opacity={0.45} transform="translate(14 20)" /><path d="M140 90H1560A60 60 0 0 1 1620 150V930A60 60 0 0 1 1560 990H140A60 60 0 0 1 80 930V150A60 60 0 0 1 140 90Z" fill="#d9ab6c" />{rep(13, (i) => <path key={i} d={`M100 ${140 + i * 66}C500 ${120 + i * 66 + (i % 3) * 12} 1100 ${170 + i * 66 - (i % 4) * 9} 1600 ${140 + i * 66}`} stroke="#b9854a" strokeWidth={i % 2 ? 3 : 6} fill="none" opacity={0.5} />)}<circle cx={1548} cy={540} r={32} fill="#7f5836" />
<g transform="translate(1750 540) rotate(4)"><path d="M-34 -420C20 -440 60 -380 56 -250L46 90H-30Z" fill="#00000044" transform="translate(12 16)" /><path d="M-34 -420C20 -440 60 -380 56 -250L46 90H-30Z" fill="#dfe6ea" /><path d="M-34 -420L-30 90H-16L-18 -410Z" fill="#fff" /><path d="M-36 90H52L44 420A40 40 0 0 1 -28 420Z" fill="#3f2415" />{[160, 270, 380].map((y) => <circle key={y} cx={8} cy={y} r={10} fill="#c9a24a" />)}</g>
<g transform="translate(810 560) scale(1.08)">{half(-1)}{half(1)}<g opacity={1 - ss(0, 0.06, o)}><path d="M0 -330C60 -400 250 -390 320 -250C390 -100 330 150 200 270C130 330 60 320 0 290C-60 320 -130 330 -200 270C-330 150 -390 -100 -320 -250C-250 -390 -60 -400 0 -330Z" fill="#d32f38" /><path d="M-250 -230C-300 -120 -270 40 -210 150" stroke="#ff9a8a" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M0 -318C-8 -360 6 -390 24 -410" stroke="#5b3a22" strokeWidth={17} fill="none" strokeLinecap="round" /></g></g>
{rep(14, (i) => { const a = i * 2.4, k = pulse(t, (i % 5) * 0.05, 0.09); return <path key={i} d="M0 -26L6 -6L26 0L6 6L0 26L-6 6L-26 0L-6 -6Z" transform={`translate(${810 + Math.cos(a) * (430 + (i * 47) % 240)} ${550 + Math.sin(a) * (300 + (i * 31) % 130)}) scale(${k})`} fill="#fff6c8" />; })}
      </svg>
    </AbsoluteFill>
  );
};
