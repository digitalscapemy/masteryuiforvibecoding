import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** jalur cahaya dari tingkap bumbung merentas bilik kosong: cahaya bergerak di lantai, habuk. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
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
const MO = rnd(71, 120, 6);

export const N0820SkylightBeam: React.FC = () => {
  const t = useT();
const k = 0.5 - 0.5 * Math.cos(TAU * t), sx = -380 * (1 - k) + 420 * k, warm = Math.sin(Math.PI * k);
/* Lubang cahaya siling: (760..1160, 0). Jatuh ke lantai/dinding ikut sx. */
const fx = (x: number, z: number) => 960 + (x + sx) * (1 + z * 0.55);
  return (
    <AbsoluteFill style={{background: '#e9e4d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#e6e3d4 #d3d4c2" /><LG id="l" s="#c9ccb8 #dcdccb" a={0} /><LG id="r" s="#dcdccb #c3c7b2" a={0} /><LG id="f" s="#c9a67c #a8835a" /><LG id="b" s="#fff6d6@0.62 #fff0c4@0.2:0.7 #fff0c4@0.05" /><LG id="y" s="#8fc4e6 #d9eef6" /></defs>
<rect {...R(W, H)} fill="url(#w)" /><path d="M0 0L420 210V760L0 1080Z" fill="url(#l)" /><path d="M1920 0L1500 210V760L1920 1080Z" fill="url(#r)" /><path d="M0 0H1920L1500 210H420Z" fill="#f0eee2" /><path d="M0 1080L420 760H1500L1920 1080Z" fill="url(#f)" />{rep(15, (i) => <path key={i} d={`M${420 + i * 77} 760L${i * 137} 1080`} stroke="#8a6844" strokeWidth={4} opacity={0.5} />)}{rep(13, (i) => { const y = 780 + (i % 4) * 78, q = (y - 760) / 320, x0 = 420 - 420 * q + ((i * 5 + 2) % 14) * (77 + 60 * q); return <path key={i} d={`M${x0} ${y}h${77 + 60 * q}`} stroke="#8a6844" strokeWidth={4} opacity={0.5} />; })}
<path d="M420 736H1500V760H420Z" fill="#f7f5ec" /><path d="M0 1046L420 736V760L0 1080ZM1920 1046L1500 736V760L1920 1080Z" fill="#f2f0e4" />
<path d="M740 46L1180 46L1126 168H794Z" fill="#fff" /><path d="M762 58L1158 58L1110 156H810Z" fill="url(#y)" /><path d="M960 58V156M786 104H1134" stroke="#fff" strokeWidth={10} /><path d={`M${md(t) * 500 + 690} 110q20 -30 54 -16q26 -24 54 2q30 2 26 22h-130z`} fill="#fff" opacity={0.7} clipPath="url(#sk)" /><clipPath id="sk"><path d="M762 58L1158 58L1110 156H810Z" /></clipPath>
<path d={`M810 156L1110 156L${fx(170, 1)} 950L${fx(-170, 1)} 950Z`} fill="url(#b)" opacity={0.6 + 0.4 * warm} /><g opacity={0.8 + 0.2 * warm}><path d={`M${fx(-150, 0.5)} 800L${fx(-8, 0.5)} 800L${fx(-8, 1)} 872L${fx(-162, 1)} 872ZM${fx(8, 0.5)} 800L${fx(150, 0.5)} 800L${fx(162, 1)} 872L${fx(8, 1)} 872ZM${fx(-166, 1)} 884L${fx(-8, 1)} 884L${fx(-8, 1.5)} 968L${fx(-182, 1.5)} 968ZM${fx(8, 1)} 884L${fx(166, 1)} 884L${fx(182, 1.5)} 968L${fx(8, 1.5)} 968Z`} fill="#fff3c8" opacity={0.85} /></g>
{MO.map((m, i) => { const q = md(m[0] + t * (1 + Math.floor(m[1] * 2))), y = 170 + q * 740, c = 960 + sx * ((y - 156) / 794) * 1.55, hw = 150 + 110 * ((y - 156) / 794), x = c + (m[2] * 2 - 1) * hw + 22 * wave(t, 1, m[3]); return <circle key={i} cx={x} cy={y} r={1.6 + m[4] * 3.2} fill="#fffbe6" opacity={0.9 * Math.sin(Math.PI * q) * (0.5 + 0.5 * wave(t, 3, m[5]))} />; })}
<g transform="translate(560 800)"><Sh x={10} y={6} rx={110} ry={17} o={0.35} /><path d="M-62 -130H62L44 0H-44Z" fill="#c9785a" /><path d="M-70 -146H70V-118H-70Z" fill="#d98f70" />{rep(9, (i) => <path key={i} d={`M0 -140C${(i - 4) * 14} -240 ${(i - 4) * 32} -300 ${(i - 4) * 42 + 7 * wave(t, 1, i * 0.1)} ${-330 + Math.abs(i - 4) * 34}C${(i - 4) * 30 + 22} -280 ${(i - 4) * 12 + 17} -220 8 -140Z`} fill={i % 2 ? '#6f8f5f' : '#87a873'} />)}</g>
<g transform="translate(1390 420)"><rect x={-60} y={-90} width={150} height={190} fill="#fbf9f0" stroke="#b9a67c" strokeWidth={8} /><circle cx={15} cy={-14} r={34} fill="#d99a6a" opacity={0.8} /><path d="M-40 70q26 -40 56 -14t56 0v24h-112z" fill="#8fa47c" /></g>
      </svg>
    </AbsoluteFill>
  );
};
