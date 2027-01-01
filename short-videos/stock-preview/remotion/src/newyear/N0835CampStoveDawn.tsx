import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** periuk mendidih di dapur kem tebing: nyala biru, wap naik. */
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

export const N0835CampStoveDawn: React.FC = () => {
  const t = useT();
const fl = (i: number) => 0.8 + 0.2 * wave(t, 7 + (i % 3) * 2, i * 0.23), lid = Math.max(0, wave(t, 10)) * 9 + Math.max(0, wave(t, 7, 0.3)) * 6, day = 0.5 + 0.5 * wave(t, 1);
const fog = (y: number, k: number, o: number, c: string) => { const s = (a: number) => md(a) * 1920; return <g key={y} opacity={o}>{[0, 1].map((q) => <path key={q} transform={`translate(${s(t * k) - q * 1920} 0)`} d={`M0 ${y}C240 ${y - 50} 480 ${y + 40} 720 ${y - 6}S1200 ${y - 60} 1440 ${y - 4}S1760 ${y + 30} 1920 ${y}V${y + 190}H0Z`} fill={c} />)}</g>; };
  return (
    <AbsoluteFill style={{background: '#1f3a34'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#24463f #5a7d68:0.45 #e8b06a:0.82 #ffdc9a" u={[0, 0, 0, 640]} /><LG id="p" s="#c9d1cd #6b7873:0.3 #e8eeea:0.5 #7d8a85:0.75 #3f4a46" a={0} /><RG id="f" s="#ffb44a@0.7 #ff8a2a@0.2:0.5 #ff8a2a@0" /></defs>
<rect {...R(W, H)} fill="url(#s)" /><circle cx={1400} cy={520} r={110} fill="#fff0c4" /><circle cx={1400} cy={520} r={190 + 20 * day} fill="#ffe6a6" opacity={0.28} />{rnd(12, 30).map((s, i) => <circle key={i} cx={s[0] * W} cy={s[1] * 260} r={1.4 + s[2] * 1.8} fill="#ffeccf" opacity={0.15 + 0.5 * pulse(t, s[3], 0.12)} />)}
<path d="M0 560L220 430L380 500L620 350L860 520L1060 440L1290 540L1560 400L1920 560V1080H0Z" fill="#7f9a7a" />{fog(590, 1, 0.75, '#f2cf96')}<path d="M0 690L200 580L420 650L700 540L980 680L1240 590L1480 680L1740 560L1920 640V1080H0Z" fill="#4f7464" />{fog(710, -1, 0.7, '#d6c08f')}
<path d="M0 770L260 720L520 760L800 700L1100 770L1400 720L1920 780V1080H0Z" fill="#33584c" />{rep(44, (i) => { const x = i * 45 - 10, h = 60 + (i * 41) % 70; return <path key={i} d={`M${x} ${790 - h}l${h * 0.22} ${h}h${-h * 0.44}z`} fill="#2b4c42" />; })}{fog(810, 2, 0.6, '#b9ba8f')}
<path d="M0 880C300 850 500 866 760 856H1290L1330 880L1310 930L1350 980L1310 1030L1340 1080H0Z" fill="#1a2f2a" /><path d="M0 880C300 850 500 866 760 856H1290L1330 880H1250C900 868 500 900 0 900Z" fill="#4a5f4a" />{[[1230, 920], [1180, 1000], [900, 960], [500, 980], [260, 940]].map(([x, y], i) => <path key={i} d={`M${x} ${y}l60 -16l46 26l-30 40`} stroke="#2f4a40" strokeWidth={7} fill="none" />)}
<circle cx={640} cy={800} r={330} fill="url(#f)" opacity={0.7 + 0.14 * fl(1)} />
<g transform="translate(640 860)"><Sh x={0} y={8} rx={230} ry={20} o={0.8} /><path d="M-76 0L-50 -60H50L76 0Z" fill="#b83a26" /><path d="M-50 -60H50L56 -46H-56Z" fill="#e8603f" /><rect x={-64} y={-82} width={128} height={26} rx={9} fill="#3f4a46" />{rep(9, (i) => <g key={i} transform={`translate(${-52 + i * 13} -82) scale(1 ${fl(i)})`}><path d="M-8 0C-11 -18 -4 -26 0 -40C4 -26 11 -18 8 0Z" fill="#4fb0f2" /><path d="M-4 0C-5 -10 -2 -15 0 -22C2 -15 5 -10 4 0Z" fill="#ffd86a" /></g>)}<path d="M-120 -112H120M-96 -112L-60 -62M96 -112L60 -62" stroke="#2a3330" strokeWidth={11} strokeLinecap="round" />
<g transform={`rotate(${0.6 * wave(t, 9)})`}><path d="M-130 -300H130V-140A24 24 0 0 1 106 -116H-106A24 24 0 0 1 -130 -140Z" fill="url(#p)" /><path d="M-130 -270H130M-130 -262H130" stroke="#3f4a46" strokeWidth={3} opacity={0.5} /><path d="M130 -262C210 -270 214 -170 130 -176" stroke="#3f4a46" strokeWidth={15} fill="none" /><path d="M-106 -122H106" stroke="#ffb44a" strokeWidth={8} opacity={0.75} strokeLinecap="round" />{[-60, 20, 70].map((x, i) => { const k = md(t * 3 + i * 0.33); return <ellipse key={i} cx={x} cy={-302 + k * 60} rx={6} ry={10 * (1 - k)} fill="#fff" opacity={0.8 * (1 - k)} />; })}<g transform={`translate(0 ${-300 - lid}) rotate(${1.5 * wave(t, 7)})`}><path d="M-142 0C-130 -44 130 -44 142 0Z" fill="#aab4b0" /><path d="M-142 0H142V11H-142Z" fill="#5b6763" /><path d="M-70 -26C-30 -35 30 -35 60 -29" stroke="#fff" strokeWidth={7} fill="none" opacity={0.8} strokeLinecap="round" /><rect x={-19} y={-62} width={38} height={30} rx={11} fill="#2a3330" /></g></g></g>
{rep(9, (i) => { const k = md(t * 1 + i / 9), x = 640 + (i % 2 ? 1 : -1) * (40 + k * 50) + 44 * Math.sin(TAU * (k * 1.4 + i * 0.3)), y = 520 - k * 430; return <circle key={i} cx={x + k * 120} cy={y} r={26 + k * 84} fill="#fff3dc" opacity={0.26 * Math.sin(Math.PI * k) ** 1.1} />; })}
<g transform="translate(300 872)"><path d="M-62 -110H62V-14A20 20 0 0 1 42 4H-42A20 20 0 0 1 -62 -14Z" fill="#e8a13a" /><path d="M62 -88C112 -90 112 -30 62 -32" stroke="#e8a13a" strokeWidth={15} fill="none" /><ellipse cy={-110} rx={62} ry={14} fill="#fff0c9" /><ellipse cy={-108} rx={50} ry={9} fill="#5b3a24" /><path d="M-46 -84V-24" stroke="#ffd88a" strokeWidth={9} strokeLinecap="round" />{rep(7, (i) => <circle key={i} cx={-20 + (i * 23) % 70} cy={-80 + (i * 31) % 66} r={4} fill="#fff6e0" />)}</g>
<g transform="translate(980 866)"><path d="M-130 0L-60 -150L150 -150L90 0Z" fill="#3a6b5c" /><path d="M-60 -150L150 -150L120 -76L-95 -76Z" fill="#4f8a76" /><path d="M-130 0H90" stroke="#1a2f2a" strokeWidth={9} /><path d="M-20 -150C-10 -190 80 -190 90 -150" stroke="#c98a4a" strokeWidth={13} fill="none" /><rect x={-20} y={-76} width={64} height={44} rx={9} fill="#c98a4a" /></g>
      </svg>
    </AbsoluteFill>
  );
};
