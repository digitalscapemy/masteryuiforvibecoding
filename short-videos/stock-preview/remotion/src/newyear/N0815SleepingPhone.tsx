import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** telefon tidur dalam kotak berselimut: selimut naik turun, bintang. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };

export const N0815SleepingPhone: React.FC = () => {
  const t = useT();
const br = 0.5 - 0.5 * Math.cos(TAU * t * 2), z = (i: number) => md(t + i / 4);
  return (
    <AbsoluteFill style={{background: '#141d42'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#182450 #101839" /><LG id="p" s="#3a4166 #1f2443" a={20} /><LG id="q" s="#ffb8a0 #f08a80" /><RG id="l" s="#ffe2a6@0.55 #ffe2a6@0.12:0.5 #ffe2a6@0" /></defs><rect {...R(W, H)} fill="url(#w)" />
<path d="M1230 90H1750V620H1230Z" fill="#0b1230" stroke="#2c3a72" strokeWidth={17} /><path d="M1246 106H1734V604H1246Z" fill="#1f2f6b" />{rnd(7, 46).map((s, i) => <circle key={i} cx={1260 + s[0] * 460} cy={120 + s[1] * 470} r={1.6 + s[2] * 2.6} fill="#fff" opacity={0.3 + 0.7 * pulse(t * 2, s[3], 0.12)} />)}<path d="M1560 200A78 78 0 1 0 1640 320A66 66 0 0 1 1560 200Z" fill="#ffe9b0" /><path d="M1490 106V604M1246 350H1734" stroke="#2c3a72" strokeWidth={13} /><path d="M1200 60C1240 260 1220 470 1190 660H1290C1330 460 1320 250 1290 60ZM1780 60C1740 260 1760 470 1790 660H1690C1650 460 1660 250 1690 60Z" fill="#3a2f6b" /><path d="M1180 50H1800V76H1180Z" fill="#6b5aa8" />
<circle cx={300} cy={520} r={640} fill="url(#l)" opacity={0.9 + 0.1 * wave(t, 1)} /><g transform="translate(250 820)"><path d="M-90 0H90L70 -30H-70Z" fill="#8a5a3c" /><path d="M-13 -30V-240H13V-30Z" fill="#c98a5a" /><path d="M-150 -230L-96 -430H96L150 -230Z" fill="#ffe2a6" /><path d="M-150 -230H150L146 -214H-146Z" fill="#e0a86a" /></g>
<path d="M0 820H1920V1080H0Z" fill="#4a3050" /><path d="M0 820H1920V846H0Z" fill="#6b4668" /><path d="M0 846H1920V862H0Z" fill="#35203c" />
<g transform="translate(830 790)"><Sh x={10} y={46} rx={470} ry={36} o={0.6} /><path d="M-430 -250H430V30A20 20 0 0 1 410 50H-410A20 20 0 0 1 -430 30Z" fill="#a8683a" /><path d="M-400 -230H400V-60H-400Z" fill="#5b3318" /><ellipse cx={-210} cy={-176} rx={170} ry={76} fill="#fff3e6" /><path d="M-370 -190C-300 -240 -120 -240 -60 -190" stroke="#e6cfc0" strokeWidth={6} fill="none" />
<g transform={`translate(-60 ${-182 - br * 5}) rotate(-2)`}><rect x={-300} y={-96} width={560} height={196} rx={34} fill="url(#p)" stroke="#0c1028" strokeWidth={7} /><rect x={-274} y={-76} width={510} height={156} rx={20} fill="#26305f" /><g stroke="#ffd9c9" strokeWidth={9} fill="none" strokeLinecap="round"><path d="M-206 -16q20 20 40 0M-112 -16q20 20 40 0" /><path d={`M-154 ${18 + br * 2}q15 ${12 + br * 6} 30 0`} /></g><circle cx={-224} cy={16} r={14} fill="#ff9a90" opacity={0.6} /><circle cx={-54} cy={16} r={14} fill="#ff9a90" opacity={0.6} /><path d="M-250 -76L-176 -150C-130 -176 -96 -130 -70 -92L-80 -76Z" fill="#7a8ff0" transform="translate(-26 -10) rotate(-8 -170 -90)" /><circle cx={-252} cy={-170} r={20} fill="#fff" /></g>
<path d={`M-40 ${-262 - br * 22}C80 ${-300 - br * 26} 330 ${-290 - br * 16} 430 ${-240 - br * 8}V-60H-76C-20 -120 -70 -190 -40 ${-262 - br * 22}Z`} fill="url(#q)" /><path d={`M-40 ${-262 - br * 22}C-70 -190 -20 -120 -76 -60H-10C40 -120 -6 -196 30 ${-276 - br * 23}C0 ${-274 - br * 22} -20 ${-270 - br * 22} -40 ${-262 - br * 22}Z`} fill="#fff3e6" />{[[110, -220], [230, -200], [340, -190], [90, -120], [200, -110], [320, -110]].map(([x, y], i) => <path key={i} d="M0 -17L5 -5L17 -5L7 3L11 15L0 8L-11 15L-7 3L-17 -5L-5 -5Z" transform={`translate(${x} ${y - br * 15 * (y < -150 ? 1 : 0.4)})`} fill="#ffe2a6" />)}
<path d="M-430 -70H430V30A20 20 0 0 1 410 50H-410A20 20 0 0 1 -430 30Z" fill="#c98549" /><path d="M-430 -70H430V-54H-430Z" fill="#e6a868" /><path d="M0 22C-30 -6 -52 -30 -28 -42C-12 -48 0 -32 0 -24C0 -32 12 -48 28 -42C52 -30 30 -6 0 22Z" fill="#a8683a" /></g>
{[0, 1, 2, 3].map((i) => { const k = z(i), x = 700 - k * 60 + 54 * Math.sin(TAU * (k + 0.1)), y = 500 - k * 400; return <path key={i} d="M-20 -40A48 48 0 1 0 40 20A46 46 0 0 1 -20 -40Z" transform={`translate(${x} ${y}) rotate(${-20 + 20 * wave(t, 1, i * 0.25)}) scale(${0.35 + k * 0.62})`} fill="#a9b8ff" opacity={Math.sin(Math.PI * k) * 0.9} />; })}
      </svg>
    </AbsoluteFill>
  );
};
