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
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const FL = (() => { const r = mulberry32(12); return arr(230, () => [r() * W, r(), 2 + r() * 5, 1 + Math.floor(r() * 3), r()]); })();
const pine = (x: number, y: number, s: number, c: string, c2: string, k: number) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-7} y={-20} width={14} height={30} fill="#4b3a35" />{[0, 1, 2, 3].map((i) => <g key={i}><path d={`M0 ${-210 + i * 34}L${34 + i * 15} ${-120 + i * 34}H${-34 - i * 15}Z`} fill={c} /><path d={`M0 ${-210 + i * 34}L${24 + i * 9} ${-146 + i * 34}Q0 ${-160 + i * 34} ${-24 - i * 9} ${-146 + i * 34}Z`} fill={c2} /></g>)}</g>;
export const P0207SnowBubble = () => {
  const t = useT(), b = wave(t, 2) * 7, [s, u] = rally(t, 4), bx = 960 + s * 330, by = 846 - flight(u, 2.6, 5.6) * 34, dm = (q: number) => `M${330 + q} 866C${330 + q} ${560 - b + q} ${560 + q * 0.6} ${352 - b + q} 960 ${352 - b + q}C${1360 - q * 0.6} ${352 - b + q} ${1590 - q} ${560 - b + q} ${1590 - q} 866Z`;
  return <S bg="#a9c6dd"><defs><LG id="sk" s={['#6f93b8', '#b9d2e4', '#eaf3f8']} /><LG id="in" s={['#ffb15e', '#ffd59a', '#fff0cf']} /><RG id="lp" s={['#fffdf0', '#fff0c0']} o={[1, 0]} /></defs><R f="url(#sk)" />
    <path d="M0 640L260 470L430 600L720 400L980 590L1260 430L1500 590L1740 450L1920 600V900H0Z" fill="#dfeaf3" /><path d="M260 470L300 540L240 590L180 524ZM720 400L790 500L700 540L640 458ZM1260 430L1320 510L1250 550L1190 474ZM1740 450L1790 530L1720 560L1680 496Z" fill="#9db8d0" />
    {arr(16, (i: number) => pine(60 + i * 122 + (i % 3) * 20, 800 + (i % 2) * 20, 0.8 + (i % 4) * 0.12, i % 2 ? '#3f6b72' : '#4d7c80', '#f4f9fc', i))}
    <path d="M0 800Q500 770 960 800T1920 790V1080H0Z" fill="#f6fafd" />
    <path d={dm(0)} fill="#f7fbff" /><path d={dm(0)} fill="none" stroke="#c5d6e4" strokeWidth={6} /><path d={dm(26)} fill="url(#in)" />
    <path d={arr(7, (i: number) => { const q = (i - 3) / 3.3; return `M${960 + q * 590} 866C${960 + q * 590} ${580 - b} ${960 + q * 380} ${400 - b} ${960 + q * 90} ${374 - b}`; }).join('')} stroke="#fff6e2" strokeWidth={5} fill="none" opacity={0.75} />
    {[-300, 0, 300].map((x, i) => <g key={i}><path d={`M${960 + x} ${i === 1 ? 376 - b : 440 - b}V490`} stroke="#8b6a4a" strokeWidth={3} /><path d={`M${918 + x} 512L${934 + x} 488H${986 + x}L${1002 + x} 512Z`} fill="#7a5638" /><circle cx={960 + x} cy={520} r={130} fill="url(#lp)" opacity={0.75} /></g>)}
    <rect x={352} y={846} width={1216} height={20} fill="#2c7fa3" /><rect x={500} y={846} width={920} height={20} fill="#1f5d92" /><rect x={814} y={846} width={292} height={20} fill="#e2673b" /><path d="M500 842h10v10h-10ZM1410 842h10v10h-10ZM809 842h8v10h-8ZM1103 842h8v10h-8Z" fill="#fff" />
    <rect x={954} y={744} width={12} height={102} rx={3} fill="#2b3540" /><rect x={951} y={738} width={18} height={12} rx={3} fill="#fff" />
    <ellipse cx={bx} cy={848} rx={20} ry={4} fill="#10384e" opacity={0.5} /><Ball x={bx} y={by} r={17} c="#e9f24a" a={t * TAU * 4} b={t * TAU * 2} n={26} hr={0.15} />
    <path d="M0 866H1920V1080H0Z" fill="#8a6a58" /><path d="M0 866H1920V890H0Z" fill="#5d4a45" /><path d={arr(60, (i: number) => ell((i * 173) % 1920, 920 + ((i * 97) % 150), 8 + (i % 5) * 5, 5 + (i % 4) * 3)).join('')} fill="#765847" /><path d="M0 858Q170 830 330 866V872H0ZM1590 866Q1760 830 1920 858V872H1590Z" fill="#fff" />
    <g transform="translate(1636 866)"><rect x={0} y={-84} width={120} height={84} rx={8} fill="#e2673b" /><rect x={-50} y={-44} width={54} height={28} fill="#f2a06e" /><circle cx={60} cy={-42} r={31} fill="#5b2d1e" />{arr(6, (k: number) => <path key={k} d="M0 0C8 -14 20 -18 26 -10C18 -6 10 2 0 0Z" fill="#ffd9b8" transform={`translate(60 -42) rotate(${k * 60 + t * 1440})`} />)}</g>
    {FL.map((q: A, i: number) => { const y = fr(q[1] + q[3] * t) * 1000 - 40, x = q[0] + wave(t, q[3], q[4]) * 34, n = (x - 960) / 640, e = 866 - 514 * Math.sqrt(Math.max(0, 1 - Math.abs(n) ** 2.3)); return y < Math.min(e - 6, 858) ? <circle key={i} cx={x} cy={y} r={q[2]} fill="#ffffff" /> : null; })}</S>;
};
