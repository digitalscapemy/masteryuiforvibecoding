import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** aiskrim Swiss jatuh ke lantai: skop jatuh, percik, dan naik semula. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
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

export const N0870DroppedScoop: React.FC = () => {
  const t = useT();
const u = md(t * 2 + 0.12), drop = cl(u / 0.3), y = 300 + 560 * drop * drop, sp = ss(0.3, 0.36, u), back = ss(0.62, 0.9, u), sq = u > 0.3 ? Math.exp(-(u - 0.3) * 9) * Math.sin((u - 0.3) * 44) * 0.2 : -0.14 * drop * (1 - ss(0.27, 0.3, u));
const up = u < 0.3 ? 0 : back, melt = sp * (1 - back);
  return (
    <AbsoluteFill style={{background: '#ffc3d2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#ff9fb8 #ffd0da" /><RG id="i" s="#fff6f8 #ff8fb0:0.5 #e85a86" cx={0.35} cy={0.28} r={0.8} /><LG id="c" s="#f2b45a #c97f2e" a={0} /></defs><rect {...R(W, H)} fill="url(#w)" />{rep(16, (i) => <rect key={i} x={i * 120} width={60} height={760} fill="#fff" opacity={0.22} />)}<path d="M0 740H1920V764H0Z" fill="#fff" />
<path d="M0 764H1920V1080H0Z" fill="#fff" />{rep(4, (r) => rep(22, (i) => { const y0 = 764 + [0, 52, 122, 212][r], y1 = 764 + [52, 122, 212, 316][r], k0 = 1 + (y0 - 764) * 0.0032, k1 = 1 + (y1 - 764) * 0.0032, X = (q: number, k: number) => 960 + (q - 11) * 130 * k; return (i + r) % 2 ? <path key={`${r}${i}`} d={`M${X(i, k0)} ${y0}H${X(i + 1, k0)}L${X(i + 1, k1)} ${y1}H${X(i, k1)}Z`} fill="#5cc9b4" /> : null; }))}
{rep(7, (i) => <path key={i} d="M0 0L90 46L0 92Z" transform={`translate(${i * 300 - 30} -10) rotate(${90 + 4 * wave(t, 1, i * 0.13)})`} fill={['#ff5f8a', '#ffd24a', '#5cc9b4'][i % 3]} />)}
<ellipse cx={720} cy={912} rx={120 + 190 * melt} ry={20 + 30 * melt} fill="#ff9dba" opacity={melt} /><ellipse cx={690} cy={906} rx={70 + 110 * melt} ry={9 + 12 * melt} fill="#fff" opacity={0.5 * melt} />
{u > 0.3 && rep(16, (i) => { const v = (u - 0.3) / 0.34, a = -Math.PI * (0.05 + 0.9 * (i / 15)), d = 260 + (i * 73) % 220, x = 720 + Math.cos(a) * d * v, yy = 890 + Math.sin(a) * d * 1.3 * v + 560 * v * v; return v < 1 && yy < 930 && <ellipse key={i} cx={x} cy={yy} rx={9 + (i % 4) * 5} ry={(9 + (i % 4) * 5) * 1.2} fill={i % 3 ? '#ff8fb0' : '#fff'} />; })}
<Sh x={720} y={914} rx={150} ry={24} o={0.3 * (0.3 + 0.7 * drop) * (1 - back * 0.6)} c="#7a2a44" />
<g transform={`translate(720 ${u < 0.3 ? y : 860 - 560 * (1 - (1 - up) * (1 - up))}) scale(${1 + Math.max(-0.3, sq + melt * 0.22)} ${1 - sq - melt * 0.25})`}><path d="M-128 20C-150 -90 -70 -150 0 -150S150 -90 128 20C140 44 116 62 96 46C84 70 54 70 42 48C26 72 -8 72 -20 48C-36 70 -64 68 -74 46C-96 62 -140 44 -128 20Z" fill="url(#i)" />{[[-50, -80], [30, -100], [70, -30], [-80, -10], [-6, -36], [40, 10]].map(([x, yy], i) => <ellipse key={i} cx={x} cy={yy} rx={9} ry={5} fill="#c9345f" transform={`rotate(${i * 50} ${x} ${yy})`} />)}<ellipse cx={-52} cy={-104} rx={30} ry={14} fill="#fff" opacity={0.75} transform="rotate(-34 -52 -104)" /></g>
<g transform={`translate(1290 560) rotate(${10 + 5 * wave(t, 2)})`}><path d="M-120 -20L0 330L120 -20Z" fill="url(#c)" stroke="#a8622a" strokeWidth={6} strokeLinejoin="round" /><path d="M-90 20L40 210M-50 -14L72 160M0 -14L96 60M90 20L-40 210M50 -14L-72 160M0 -14L-96 60" stroke="#a8622a" strokeWidth={6} /><path d="M-134 -40H134V-8Q100 16 70 -8Q36 18 0 -8Q-36 18 -70 -8Q-100 16 -134 -8Z" fill="#e39a42" stroke="#a8622a" strokeWidth={6} /><path d="M-116 -40C-130 -150 -60 -200 0 -200S130 -150 116 -40Z" fill="#fff3d6" /><path d="M-116 -40C-130 -150 -60 -200 0 -200C30 -200 64 -188 88 -160C40 -150 20 -90 -20 -96C-60 -100 -60 -50 -116 -40Z" fill="#fffdf6" /><circle cx={10} cy={-214} r={32} fill="#e23b4e" /><path d="M14 -240C20 -280 50 -296 74 -292" stroke="#4f8a42" strokeWidth={7} fill="none" /><ellipse cx={0} cy={-224} rx={9} ry={6} fill="#fff" opacity={0.8} /></g>
      </svg>
    </AbsoluteFill>
  );
};
