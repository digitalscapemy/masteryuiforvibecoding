import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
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
/** Loceng Gauss: 1 di x = 0, lebar w. */
const gs = (x: number, w: number) => Math.exp(-((x / w) ** 2));

export const P0349SnailShell = () => {
  const t = useT(), sq = wave(t, 4), ln = 1 + 0.045 * sq, sc = t * 1920, X = 900, GY = 820, e1 = wave(t, 2) * 7, e2 = wave(t, 2, 0.3) * 7, bl = gs(fr(t * 2 + 0.2) - 0.5, 0.02) > 0.5;
  return <S bg="#c9f0e0"><defs><LG id="bg" s={['#e4faf0', '#b5e6d4']} /><LG id="fl" s={['#4fb896', '#2b8a70']} /><LG id="bd" s={['#ffe9c4', '#f4b98a', '#d98a62']} /><LG id="tr" s={['#ffffff', '#ffffff']} o={[0, 0.6]} x={1} y={0} /></defs><R f="url(#bg)" />{arr(6, (i: number) => { const x = fr(i / 6 - t) * 2320 - 200; return <g key={i} opacity={0.5}><ellipse cx={x} cy={760} rx={150} ry={90 + (i % 3) * 40} fill={i % 2 ? '#a0dcc6' : '#8fd3ba'} /></g>; })}{arr(5, (i: number) => <circle key={i} cx={fr(i * 0.23 - t) * 2200 - 140} cy={150 + (i * 83) % 260} r={26 + (i % 3) * 18} fill="#fff" opacity={0.45} />)}
    <rect y={770} width={W} height={310} fill="url(#fl)" /><path d="M0 770H1920V782H0Z" fill="#6fd0b0" />{arr(3, (i: number) => { const x = fr(i / 3 - t * 1 + 0.25) * 2880 - 480; return <path key={i} d={`M${x} 782H${x + 92}L${x + 210} 1080H${x + 60}Z`} fill="#ffffff" />; })}{arr(26, (i: number) => { const r = mulberry32(i), y = 800 + r() * 260, x = fr(r() - t) * 2000 - 40; return <ellipse key={i} cx={x} cy={y} rx={22 + r() * 26} ry={4} fill="#1f6f58" opacity={0.2} />; })}
    <path d={`M-20 ${GY + 30}` + arr(20, (i: number) => `Q${i * 32 - 4} ${GY + 30 + 5 * Math.sin(i + 0)} ${i * 32 + 12} ${GY + 30}`).join('') + `V${GY + 62}H-20Z`} fill="url(#tr)" /><ellipse cx={X + 20} cy={GY + 48} rx={440 * ln} ry={30} fill="#124a3c" opacity={0.35} />
    <g transform={`translate(${X} ${GY + 44}) scale(${ln} ${1 / ln}) translate(${-X} ${-GY - 44})`}><path d={`M${X - 420} ${GY + 44}C${X - 400} ${GY - 10} ${X - 240} ${GY - 40} ${X - 60} ${GY - 50}C${X + 120} ${GY - 60} ${X + 190} ${GY - 110} ${X + 230} ${GY - 210}C${X + 250} ${GY - 270} ${X + 380} ${GY - 270} ${X + 396} ${GY - 180}C${X + 410} ${GY - 70} ${X + 380} ${GY + 44} ${X + 250} ${GY + 44}Z`} fill="url(#bd)" /><path d={`M${X - 400} ${GY + 44}` + arr(17, (i: number) => `q20 ${-15 - 6 * wave(t, 8, -i * 0.12)} 40 0`).join('') + 'Z'} fill="#c9744f" opacity={0.75} /><path d={`M${X + 250} ${GY - 200}C${X + 256} ${GY - 244} ${X + 310} ${GY - 252} ${X + 340} ${GY - 236}`} stroke="#fff6e4" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.8} />
      {[[290, -236, 250, -380, e1], [350, -226, 400, -360, e2]].map(([a, b, c, d, w], i) => <g key={i}><path d={`M${X + a} ${GY + b}Q${X + a + (c - a) * 0.3} ${GY + d + 70} ${X + c + w} ${GY + d}`} stroke="#f0ae80" strokeWidth={24} strokeLinecap="round" fill="none" /><circle cx={X + c + w} cy={GY + d} r={36} fill="#ffffff" /><circle cx={X + c + w + 9} cy={GY + d + 3} r={19} fill="#2a2a3a" /><circle cx={X + c + w + 3} cy={GY + d - 5} r={7} fill="#fff" />{bl && <circle cx={X + c + w} cy={GY + d} r={37} fill="#f4b98a" />}</g>)}<path d={`M${X + 300} ${GY - 120}Q${X + 340} ${GY - 92} ${X + 378} ${GY - 126}`} stroke="#8a4a34" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={X + 292} cy={GY - 138} r={17} fill="#ff8a7a" opacity={0.5} /></g>
    <g transform={`translate(${X - 60 + 8 * sq} ${GY - 210 - 4 * sq}) rotate(${4 * sq})`}><Ball r={212} c="#f6e63a" a={t * TAU} b={0.3} /><path d="M-130 -116A176 176 0 0 1 20 -174" stroke="#fff" strokeWidth={19} strokeLinecap="round" fill="none" opacity={0.6} /></g>
    {arr(3, (i: number) => { const q = fr(t * 2 + i / 3); return <path key={i} d="M0 0C-26 -26 -8 -50 0 -30C8 -50 26 -26 0 0Z" fill="#ff8aa0" transform={`translate(${X + 440 + 30 * Math.sin(q * 6)} ${GY - 300 - q * 240}) scale(${0.7 + q * 0.7})`} opacity={Math.sin(Math.PI * q)} />; })}</S>;
};
