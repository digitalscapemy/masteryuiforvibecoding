import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** epal Wales berkaki tiga batang dengan dahan hijau: epal berpusing perlahan, lilin. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const Gw: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 0.6}) => {
  const id = "g" + React.useId().replace(/\W/g, "");
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.4" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };

export const N0883CalennigApple: React.FC = () => {
  const t = useT();
const a = 8 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#efe6d2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><RG id="a" s="#ff8a6a #d8322c:0.42 #8a1220:0.85 #5e0a16" cx={0.35} cy={0.28} r={0.85} /><LG id="w" s="#f4ecd9 #dccfb2" /><LG id="s" s="#b9cbd0 #e8ecdf" /></defs><rect {...R(W, H)} fill="url(#w)" />{rnd(4, 60).map((s, i) => <ellipse key={i} cx={s[0] * W} cy={s[1] * H} rx={30 + s[2] * 90} ry={14 + s[3] * 30} fill="#c9b98f" opacity={0.14} />)}
<path d="M1130 830V280A260 250 0 0 1 1650 280V830Z" fill="#a79f8c" /><path d="M1170 830V286A220 214 0 0 1 1610 286V830Z" fill="url(#s)" /><path d="M1170 610C1260 540 1330 600 1420 560S1560 540 1610 580V830H1170Z" fill="#8fa98a" /><path d="M1170 700C1280 650 1400 720 1610 660V830H1170Z" fill="#6f8f6a" /><path d="M1390 72V830M1170 430H1610" stroke="#8b8370" strokeWidth={15} /><path d={rep(6, (i) => `M${1170 + i * 88} 830L${1170 + i * 88 + 88} 740M${1170 + i * 88 + 88} 830L${1170 + i * 88} 740`).join('')} stroke="#8b8370" strokeWidth={4} opacity={0.5} /><path d="M0 830H1920V1080H0Z" fill="#a79f8c" /><path d="M0 830H1920V858H0Z" fill="#cfc7b2" />{rep(26, (i) => <path key={i} d={`M${(i * 173) % 1900} ${880 + (i * 61) % 180}q40 -10 90 4`} stroke="#8b8370" strokeWidth={4} fill="none" opacity={0.5} />)}
<Sh x={720} y={916} rx={330} ry={36} o={0.5} /><g stroke="#3b2a1a" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" transform={`rotate(${0.8 * wave(t, 1)} 720 900)`}>
<path d="M600 640L486 912L506 920L640 660ZM840 640L954 912L934 920L800 660ZM708 680L704 926L728 926L734 680Z" fill="#a06a3a" />
<g fill="none" stroke="#3b2a1a">{rep(9, (i) => <path key={i} d={`M${490 + i * 9} ${902 - i * 22}l14 5`} strokeWidth={3} />)}</g>
{[[-72, -1.1], [-38, -0.6], [-8, 0], [24, 0.6], [56, 1.1]].map(([r, d], i) => <g key={i} transform={`translate(720 300) rotate(${r * 0.75 + a * 0.35 * (1 + d * 0.2)})`}>{rep(8, (q) => <g key={q} transform={`translate(0 ${-34 - q * 30})`}>{[-1, 1].map((s) => <path key={s} d="M0 0C14 -20 46 -24 62 -10C50 8 20 14 0 0Z" transform={`scale(${s} 1) rotate(-34)`} fill={(i + q) % 2 ? '#3f7a4a' : '#2f6338'} strokeWidth={3} />)}</g>)}<path d="M0 0V-290" stroke="#4a3a22" strokeWidth={9} /></g>)}
<path d="M720 330C790 270 960 300 966 500C970 660 870 780 790 786C760 790 744 776 720 776C696 776 680 790 650 786C570 780 470 660 474 500C480 300 650 270 720 330Z" fill="url(#a)" /><path d="M650 336Q720 372 790 336" fill="none" strokeWidth={5} />
<g fill="none" stroke="#ffb59a" strokeWidth={3} opacity={0.55}>{rep(9, (i) => <path key={i} d={`M${520 + i * 24} ${400 - i * 6}C${490 + i * 24} 500 ${510 + i * 22} 620 ${560 + i * 18} 700`} />)}</g><path d="M540 400C510 460 514 540 536 600" stroke="#fff" strokeWidth={22} opacity={0.5} fill="none" />
{rep(22, (i) => { const u = i / 21, x = 500 + u * 440, y = 560 + Math.sin(u * Math.PI) * 50; return <g key={i} transform={`translate(${x} ${y}) rotate(${(u - 0.5) * 30})`}><path d="M0 14V-6" stroke="#3b2210" strokeWidth={7} /><path d="M-9 -8L0 -20L9 -8L0 2Z" fill="#6b4020" strokeWidth={2.5} /></g>; })}{rep(17, (i) => { const u = i / 16, x = 516 + u * 408, y = 464 + Math.sin(u * Math.PI) * 42; return <g key={i} transform={`translate(${x} ${y}) rotate(${(u - 0.5) * 30})`}><path d="M-9 -2C-6 -14 6 -14 9 -2C6 10 -6 10 -9 -2Z" fill="#e6bd80" strokeWidth={2.5} /></g>; })}
</g>
<g transform="translate(1080 850)"><ellipse cy={28} rx={84} ry={18} fill="#8b8370" /><path d="M-60 26A60 15 0 0 0 60 26L48 12H-48Z" fill="#c9a24a" stroke="#3b2a1a" strokeWidth={4} /><path d="M-26 16V-170H26V16Z" fill="#fbf4e0" stroke="#3b2a1a" strokeWidth={4} /><path d="M-26 -140q8 40 16 0M10 -170q6 60 16 0" stroke="#3b2a1a" strokeWidth={3} fill="none" /><Gw x={0} y={-214} r={220} c="#ffd98a" o={0.55 + 0.06 * wave(t, 5)} /><path d="M0 -170C-26 -196 -14 -226 0 -262C14 -226 26 -196 0 -170Z" fill="#ffae2f" transform={`translate(${2.5 * wave(t, 6)} 0) scale(1 ${1 + 0.05 * wave(t, 7)})`} /><path d="M0 -172C-11 -186 -7 -202 0 -222C7 -202 11 -186 0 -172Z" fill="#fff6c8" /></g>
      </svg>
    </AbsoluteFill>
  );
};
