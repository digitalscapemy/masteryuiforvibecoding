import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** kerusi Denmark melompat ke tahun baru: kerusi melompat bergilir. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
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
const CS = [['#e8a530', '#b87a1a'], ['#e2603f', '#a8402a'], ['#f4ead2', '#c9b48a'], ['#2f8f8a', '#1c5f5c']];

export const N0871LeapingChairs: React.FC = () => {
  const t = useT();
const Chair = ({i}: {i: number}) => { const [a, b] = CS[i]; return <g strokeLinejoin="round" strokeLinecap="round">{i % 2 ? <><path d="M-84 -6L-104 170M84 -6L104 170M-52 -16L-60 140M52 -16L60 140" stroke="#8a5a34" strokeWidth={13} /><path d="M-100 -10C-130 -110 -110 -230 0 -236C110 -230 130 -110 100 -10C60 24 -60 24 -100 -10Z" fill={b} /><path d="M-86 -14C-112 -104 -96 -214 0 -220C96 -214 112 -104 86 -14C50 14 -50 14 -86 -14Z" fill={a} /><path d="M-92 -14C-60 -40 60 -40 92 -14C60 20 -60 20 -92 -14Z" fill={lit(a, 0.25)} /></> : <><path d="M-80 0L-92 170M80 0L92 170M-56 0L-62 146M56 0L62 146" stroke="#8a5a34" strokeWidth={13} /><path d="M-74 -30L-88 -226M74 -30L88 -226" stroke="#8a5a34" strokeWidth={13} /><path d="M-100 -236Q0 -268 100 -236L94 -160Q0 -186 -94 -160Z" fill={a} stroke={b} strokeWidth={6} /><path d="M-104 -36H104L96 6H-96Z" fill={a} stroke={b} strokeWidth={6} /><path d="M-96 -30H96" stroke={lit(a, 0.5)} strokeWidth={6} /></>}</g>; };
  return (
    <AbsoluteFill style={{background: '#1f6f74'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#24848a #175a60" /><LG id="f" s="#b8743e #8a5028" /></defs><rect {...R(W, H)} fill="url(#w)" />
{rep(11, (i) => <g key={i} transform={`translate(${i * 190} 0)`}><path d="M0 0V780" stroke="#164f55" strokeWidth={4} opacity={0.5} /></g>)}<path d="M0 780H1920V1080H0Z" fill="url(#f)" />{rep(7, (i) => <path key={i} d={`M0 ${780 + i * i * 7 + 8}H1920`} stroke="#6b3c1c" strokeWidth={3} opacity={0.7} />)}<path d="M0 770H1920V790H0Z" fill="#f4ead2" />
<g transform={`translate(1560 290) rotate(${t * 30})`}>{rep(12, (i) => <path key={i} d="M0 0L-7 -140H7Z" transform={`rotate(${i * 30})`} fill={i % 2 ? '#e8a530' : '#f4ead2'} />)}</g><circle cx={1560} cy={290} r={66} fill="#f4ead2" stroke="#8a5a34" strokeWidth={9} />{rep(12, (i) => <path key={i} d="M0 -56V-46" transform={`translate(1560 290) rotate(${i * 30})`} stroke="#3a2a20" strokeWidth={5} />)}<path d="M1560 290V252" stroke="#3a2a20" strokeWidth={8} strokeLinecap="round" /><path d="M1560 290V242" stroke="#e2603f" strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * 360} 1560 290)`} />
<g transform="translate(330 0)"><path d="M0 0V110" stroke="#3a2a20" strokeWidth={5} />{[0, 1, 2].map((i) => <path key={i} d={`M${-130 + i * 34} ${170 - i * 30}C${-90 + i * 24} ${110 - i * 14} ${90 - i * 24} ${110 - i * 14} ${130 - i * 34} ${170 - i * 30}Z`} fill={['#f4ead2', '#fff8e6', '#e9dcc0'][i]} transform={`translate(0 ${i * 4})`} />)}<Gw x={0} y={190} r={260} c="#ffe2a0" o={0.45} /></g>
<ellipse cx={960} cy={980} rx={860} ry={84} fill="#e2603f" opacity={0.9} /><ellipse cx={960} cy={980} rx={800} ry={70} fill="none" stroke="#f4ead2" strokeWidth={8} strokeDasharray="40 24" strokeDashoffset={-64 * md(t * 2)} />
{[0, 1, 2, 3].map((i) => { const u = md(t * 2 - i * 0.17), j = u < 0.52 ? Math.sin((u / 0.52) * Math.PI) : 0, pre = pulse(u, 0.98, 0.05) + pulse(u, 0.57, 0.04), x = 360 + i * 400; return <g key={i}><Sh x={x} y={962} rx={150 - 70 * j} ry={22 - 10 * j} o={0.55 - 0.3 * j} /><g transform={`translate(${x} ${962 - 170 - j * 330}) rotate(${j * 24 * (i % 2 ? -1 : 1) * Math.cos(u * 6)}) translate(0 170) scale(${1 + pre * 0.07} ${1 - pre * 0.1}) translate(0 -170)`}><Chair i={i} /></g>{rep(5, (q) => <path key={q} d={`M${x - 120 + q * 60} 950l${(q - 2) * 9} -20`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.9 * pulse(u, 0.56, 0.04)} />)}</g>; })}
{rnd(5, 70, 5).map((s, i) => { const k = md(s[0] + t * (1 + Math.floor(s[1] * 2))); return <rect key={i} x={-8} y={-4} width={17} height={8} fill={['#e8a530', '#e2603f', '#f4ead2', '#7fd0c4'][i % 4]} transform={`translate(${s[2] * W + 30 * wave(t, 1, s[3])} ${-20 + k * 980}) rotate(${s[4] * 360 + k * 720}) scale(1 ${0.3 + 0.7 * Math.abs(Math.cos(k * 20 + i))})`} opacity={1 - ss(0.94, 1, k)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
