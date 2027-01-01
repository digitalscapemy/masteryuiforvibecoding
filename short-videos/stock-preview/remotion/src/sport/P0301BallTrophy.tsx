import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const Vig = ({c = '#000', o = 0.5}: A) => <><RG id="vig" s={[[0.45, c, 0], [1, c, 1]]} c={[0.5, 0.5, 0.75]} /><R f="url(#vig)" o={o} /></>;
const Sh = ({x, y, rx, ry = rx * 0.25, o = 0.5, c = '#000'}: A) => <><RG id={`sh${c.slice(1)}`} s={[[0.1, c, 1], [1, c, 0]]} /><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#sh${c.slice(1)})`} opacity={o} /></>;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
const Ball = ({x = 0, y = 0, r = 40, c = '#d9f03a', a = 0, b = 0, n = 40, hole, flat, line, o}: A) => { const id = 'bl' + c.slice(1), d = holesD(x, y, r, a, b, n); return (
  <g opacity={o}>{!flat && <RG id={id} s={[mix(c, '#ffffff', 0.75), mix(c, '#ffffff', 0.15), c, mix(c, '#1a1408', 0.45)]} c={[0.36, 0.3, 0.75]} />}
    <circle cx={x} cy={y} r={r} fill={flat ? c : `url(#${id})`} stroke={line} strokeWidth={line ? r * 0.07 : 0} />
    {!flat && <path d={d} fill={mix(c, '#ffffff', 0.55)} transform={`translate(${r * 0.014} ${r * 0.02})`} />}
    <path d={d} fill={hole ?? mix(c, '#1c1a08', 0.72)} /></g>); };
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

export const P0301BallTrophy = () => {
  const t = useT(), CX = 960, sw = (y: number, w: number) => { const k = fr(t * 2 + y * 0.0006); return lerp(-1.6, 1.6, k) * w; }, prof: A = [[300, 172], [330, 176], [400, 170], [470, 150], [530, 112], [570, 66], [596, 34], [640, 24], [690, 24], [712, 44], [732, 78], [750, 96]], body = pl([...prof.map(([y, w]: A) => [CX - w, y]), ...prof.slice().reverse().map(([y, w]: A) => [CX + w, y])], true);
  return <S bg="#0e3b2c"><defs><RG id="bg" s={['#2c8a63', '#14543d', '#082a1e']} c={[0.5, 0.42, 0.66]} /><LG id="gd" u={[CX - 176, 0, CX + 176, 0]} s={[[0, '#7a4a08'], [0.18, '#f6cf5a'], [0.32, '#fff6c8'], [0.48, '#e0a42c'], [0.7, '#a86a10'], [0.86, '#f2c244'], [1, '#6b3e06']]} /><LG id="sh" s={['#ffffff', '#ffffff', '#ffffff']} o={[0, 0.75, 0]} x={1} y={0} /><LG id="wd" s={['#5b3320', '#2b150c']} /><clipPath id="cp"><path d={body} /></clipPath><LG id="bm" s={['#eafff2', '#eafff2']} o={[0.3, 0]} /></defs><R f="url(#bg)" />
    {arr(5, (i: number) => <path key={i} d={`M${400 + i * 280} -20L${260 + i * 350 + wave(t, 1, i * 0.2) * 70} 900H${400 + i * 350 + wave(t, 1, i * 0.2) * 70}L${450 + i * 280} -20Z`} fill="url(#bm)" />)}<path d="M0 900H1920V1080H0Z" fill="#06200f" /><path d="M0 900H1920V908H0Z" fill="#3fae7e" opacity={0.6} />
    <Sh x={CX} y={925} rx={560} ry={46} o={0.8} /><path d={`M${CX - 220} 760H${CX + 220}L${CX + 250} 900H${CX - 250}Z`} fill="url(#wd)" /><path d={`M${CX - 232} 748H${CX + 232}V772H${CX - 232}Z`} fill="#7a4a2c" /><rect x={CX - 130} y={800} width={260} height={66} rx={6} fill="url(#gd)" /><rect x={CX - 118} y={812} width={236} height={42} rx={4} fill="none" stroke="#7a4a08" strokeWidth={3} />
    {[-1, 1].map((g) => <g key={g}><path d={`M${CX + g * 168} 340C${CX + g * 330} 300 ${CX + g * 330} 500 ${CX + g * 128} 510`} stroke="#8a560c" strokeWidth={34} fill="none" strokeLinecap="round" /><path d={`M${CX + g * 168} 336C${CX + g * 322} 300 ${CX + g * 322} 496 ${CX + g * 128} 506`} stroke="#f2c244" strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M${CX + g * 190} 330C${CX + g * 300} 320 ${CX + g * 300} 440 ${CX + g * 210} 478`} stroke="#fff3b8" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
    <ellipse cx={CX} cy={300} rx={172} ry={34} fill="#7a4a08" /><Ball x={CX} y={196} r={150} c="#f4ee4a" a={t * TAU} b={0.35} /><path d={`M${CX - 172} 300A172 34 0 0 0 ${CX + 172} 300V330H${CX - 172}Z`} fill="url(#gd)" /><path d={body} fill="url(#gd)" clipPath="url(#lw)" /><clipPath id="lw"><path d={`M${CX - 200} 300A172 34 0 0 0 ${CX - 172} 300A172 34 0 0 0 ${CX + 172} 300H${CX + 200}V800H${CX - 200}Z`} /></clipPath>
    <g clipPath="url(#cp)"><rect x={CX + sw(400, 176) - 46} y={320} width={92} height={440} fill="url(#sh)" transform={`skewX(-8) translate(60 0)`} /></g><path d={`M${CX - 172} 302A172 34 0 0 0 ${CX + 172} 302`} stroke="#fff3b8" strokeWidth={7} fill="none" /><path d={`M${CX - 168} 410Q${CX} 452 ${CX + 168} 410M${CX - 160} 440Q${CX} 482 ${CX + 160} 440`} stroke="#8a560c" strokeWidth={4} fill="none" opacity={0.7} /><ellipse cx={CX} cy={750} rx={100} ry={15} fill="url(#gd)" /><ellipse cx={CX} cy={640} rx={44} ry={15} fill="url(#gd)" />
    {arr(18, (i: number) => { const r = mulberry32(i + 4), a = r() * TAU, d = 220 + r() * 430, k = Math.max(0, wave(t, 2, r())) ** 2, x = CX + Math.cos(a) * d * 1.3, y = 420 + Math.sin(a) * d * 0.72; return <path key={i} d="M0 -30Q3 -3 30 0Q3 3 0 30Q-3 3 -30 0Q-3 -3 0 -30Z" fill="#fff6c8" transform={`translate(${x} ${y}) scale(${k * (0.5 + r())})`} />; })}<Vig c="#03140c" o={0.5} /></S>;
};
