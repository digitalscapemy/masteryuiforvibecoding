import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** buaian tinggi di sebelah yurt Kazakhstan: buaian berayun besar. */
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

export const N0890YurtSwing: React.FC = () => {
  const t = useT();
const a = 46 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: '#8fc8e0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#8cc9e6 #d9eef0 #f6e9c6" /></defs><rect {...R(W, H)} fill="url(#s)" />
{rep(24 * 13, (i) => <path key={i} d={`M${(i % 24) * 82 + ((i * 37) % 40)} ${Math.floor(i / 24) * 46 + ((i * 53) % 30)}q14 -9 28 2`} stroke="#fff" strokeWidth={3.5} fill="none" opacity={0.3} />)}
{[0, 1, 2].map((i) => <g key={i} transform={`translate(${md(i * 0.36 + t) * 2400 - 300} ${120 + i * 88}) scale(${1.5 - i * 0.2})`}><path d="M-100 20C-120 -10 -80 -34 -50 -24C-40 -64 30 -66 44 -30C80 -50 120 -20 104 20C60 40 -60 40 -100 20Z" fill="#fffdf6" stroke="#cfd9d6" strokeWidth={4} strokeDasharray="10 7" /></g>)}
<path d="M0 640L200 470L330 560L560 400L760 570L960 450L1180 590L1400 430L1620 560L1920 440V800H0Z" fill="#8f9fc4" stroke="#6b7aa6" strokeWidth={5} strokeDasharray="12 8" /><path d="M560 400L640 468L590 490L540 462L490 458ZM1400 430L1470 480L1410 496L1350 474ZM200 470L250 510L190 520L150 512Z" fill="#fffdf6" />
<path d="M0 700C300 620 600 700 900 660S1500 620 1920 690V1080H0Z" fill="#8fb85a" stroke="#6b9440" strokeWidth={5} strokeDasharray="12 8" /><path d="M0 820C400 760 800 850 1200 790S1700 770 1920 820V1080H0Z" fill="#6fa048" stroke="#527f34" strokeWidth={5} strokeDasharray="12 8" />
{rep(90, (i) => { const x = (i * 149) % 1920, y = 840 + (i * 67) % 230, s = 0.6 + ((y - 840) / 230) * 0.9; return <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${7 * wave(t, 2, x / 1900)})`}><path d="M0 30V0" stroke="#3f6b2a" strokeWidth={6} /><path d="M-15 -4C-15 -30 15 -30 15 -4C8 8 -8 8 -15 -4Z" fill={['#e23b3b', '#ffcf3f', '#e23b3b', '#ff8a5a'][i % 4]} /><path d="M-15 -8L-7 -22L0 -8L7 -22L15 -8" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2.5} /></g>; })}
<g transform="translate(470 850)"><Sh x={10} y={10} rx={330} ry={34} o={0.4} c="#2f4a1c" /><path d="M-270 0V-170H270V0Z" fill="#fff6e2" stroke="#cdb98f" strokeWidth={6} strokeDasharray="13 8" /><path d="M-290 -164C-240 -290 -110 -350 0 -354C110 -350 240 -290 290 -164Z" fill="#f2e4c6" stroke="#cdb98f" strokeWidth={6} strokeDasharray="13 8" /><path d="M-54 -346C-40 -372 40 -372 54 -346L44 -328H-44Z" fill="#c9302a" /><path d="M-278 -186H278V-146H-278Z" fill="#c9302a" />{rep(12, (i) => <g key={i} transform={`translate(${-253 + i * 46} -166)`}><path d="M-15 0C-15 -15 15 -15 15 0S-15 15 -15 0Z" fill="#ffd24a" /></g>)}{[-180, -90, 90, 180].map((x) => <g key={x} transform={`translate(${x} -74)`}><path d="M0 -50C34 -50 34 -10 0 -10C-34 -10 -34 30 0 30M0 -50C-20 -50 -24 -30 -10 -26M0 30C20 30 24 10 10 6" stroke="#1f6fb0" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}<path d="M-46 0V-136H46V0Z" fill="#c9302a" stroke="#7a1612" strokeWidth={5} /><path d="M0 -120L26 -68L0 -16L-26 -68Z" fill="#ffd24a" /><path d="M-200 -300L-60 -200M200 -300L60 -200" stroke="#c9302a" strokeWidth={9} /></g>
<g transform="translate(1290 880)"><Sh x={0} y={10} rx={420} ry={30} o={0.35} c="#2f4a1c" /><g stroke="#7a4f2a" strokeWidth={24} strokeLinecap="round"><path d="M-320 0L-190 -700M-120 0L-190 -700M320 0L190 -700M120 0L190 -700" /><path d="M-230 -700H230" strokeWidth={28} /></g>{[-190, 190].map((x) => <g key={x} transform={`translate(${x} -700)`}><path d="M0 -22L24 -74L0 -60L-24 -74Z" fill="#c9302a" /><circle r={22} fill="#ffd24a" /></g>)}{rep(9, (i) => <path key={i} d="M-16 0H16L0 32Z" transform={`translate(${-160 + i * 40} -684)`} fill={['#c9302a', '#ffd24a', '#1f6fb0'][i % 3]} />)}
<g transform={`translate(0 -690) rotate(${a})`}><path d="M-96 0L-96 520M96 0L96 520" stroke="#e9d3a2" strokeWidth={11} /><path d="M-96 0L-96 520M96 0L96 520" stroke="#a8763f" strokeWidth={11} strokeDasharray="6 12" /><path d="M-130 510H130V546H-130Z" fill="#c9302a" stroke="#7a1612" strokeWidth={5} />{rep(5, (i) => <path key={i} d="M0 -12L14 0L0 12L-14 0Z" transform={`translate(${-96 + i * 48} 528)`} fill="#ffd24a" />)}{rep(12, (i) => <path key={i} d={`M${-120 + i * 22} 546q${-a * 0.16} 14 ${-a * 0.3} 30`} stroke={i % 2 ? '#ffd24a' : '#1f6fb0'} strokeWidth={7} strokeLinecap="round" fill="none" />)}</g></g>
{[0, 1].map((i) => { const k = md(t + i * 0.5), x = 2050 - k * 2300, y = 250 + i * 120 + 40 * wave(t, 1, i * 0.4), f = wave(t, 8, i * 0.3); return <g key={i} transform={`translate(${x} ${y})`}><path d={`M0 0C-30 ${-20 - f * 34} -80 ${-26 - f * 40} -120 ${-10 - f * 46}C-80 4 -40 16 0 12C40 16 80 4 120 ${-10 - f * 46}C80 ${-26 - f * 40} 30 ${-20 - f * 34} 0 0Z`} fill="#5b3a2c" /><path d="M-26 -3C-44 -12 -62 -4 -66 4L-80 10L-58 12C-40 22 -6 20 22 10L58 20L50 6L60 -8L24 0Z" fill="#7a5238" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
